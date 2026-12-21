import type {LineResult,OptimizationReport,Workload,Model,Lever} from '../types';
import {getModel,models} from './models';
const M=1_000_000;
export function estimateCost(model:Model,requests:number,inputTokens:number,outputTokens:number){return requests*(inputTokens*model.input+outputTokens*model.output)/M;}
export function calculateBatchSavings(postCacheSpend:number,batchShare:number,batchDiscount:number){return Math.max(0,postCacheSpend)*Math.min(1,Math.max(0,batchShare))*Math.min(1,Math.max(0,batchDiscount));}
export function optimizeLine(w:Workload):LineResult{
 const current=getModel(w.modelId,w.provider); if(current.id!==w.modelId||current.provider!==w.provider)throw new Error(`Unknown model/provider combination: ${w.provider} / ${w.modelId}`); const baseline=estimateCost(current,w.requests,w.inputTokens,w.outputTokens);
 const requiredTier=w.quality==='must stay frontier'?3:w.quality==='good enough is fine'?2:1;
 const eligible= models.filter(m=>m.tasks.includes(w.task)&&({economy:1,balanced:2,frontier:3}[m.tier])>=requiredTier);
 const effectiveCandidateCost=(m:Model)=>{const base=estimateCost(m,w.requests,w.inputTokens,w.outputTokens);const cache=m.cachedInput===undefined?0:w.requests*w.inputTokens*w.repeatedPrefix*(m.input-m.cachedInput)/M*(1-w.batchShare);const batch=base*w.batchShare*(m.batchDiscount??0);return Math.max(0,base-cache-batch);};
 const ranked=eligible.sort((a,b)=>effectiveCandidateCost(a)-effectiveCandidateCost(b));
 const optimizedModel=ranked[0]??current;
 const modelCost=estimateCost(optimizedModel,w.requests,w.inputTokens,w.outputTokens);
 const downgradeSave=baseline-modelCost; // Negative values are real quality-upgrade costs, not savings.
 // Cache savings apply only to the selected model and only to the repeated input prefix.
 const cacheable=optimizedModel.cachedInput!==undefined;
 const cacheSave=cacheable? w.requests*w.inputTokens*w.repeatedPrefix*(optimizedModel.input-optimizedModel.cachedInput!)/M*(1-w.batchShare):0; // Batch traffic is billed at its batch rate; Groq explicitly does not stack cache discounts.
 const afterCache=Math.max(0,modelCost-cacheSave);
 // Batch discount is applied only to the explicitly batch-eligible share of the remaining bill.
 const batchDiscount=optimizedModel.batchDiscount??0;
 const batchSave=calculateBatchSavings(modelCost,w.batchShare,batchDiscount);
 const afterBatch=Math.max(0,afterCache-batchSave);
 // Route 25% of eligible easy, non-batch traffic. It is disjoint from the batch share.
 const routeEligible=['classification/extraction','summarisation'].includes(w.task);
 const routeShare=routeEligible&&w.quality==='good enough is fine' ? 0.25 : 0;
 const economy=models.filter(m=>({economy:1,balanced:2,frontier:3}[m.tier])>=requiredTier&&m.tasks.includes(w.task)).sort((a,b)=>estimateCost(a,1,w.inputTokens,w.outputTokens)-estimateCost(b,1,w.inputTokens,w.outputTokens))[0];
 let routingSave=0;
 if(routeShare>0&&economy&&economy.id!==optimizedModel.id){
   const cachedRate=(m:Model)=>m.cachedInput===undefined?m.input:w.repeatedPrefix*m.cachedInput+(1-w.repeatedPrefix)*m.input;
   const premiumPerReq=(w.inputTokens*cachedRate(optimizedModel)+w.outputTokens*optimizedModel.output)/M;
   const economyPerReq=(w.inputTokens*cachedRate(economy)+w.outputTokens*economy.output)/M;
   routingSave=Math.min(afterBatch,Math.max(0,premiumPerReq-economyPerReq)*w.requests*routeShare*(1-w.batchShare));
 }
 const afterRouting=Math.max(0,afterBatch-routingSave);
 const finalCost=afterRouting*.8; // Meterline committed-capacity assumption: flat 20% off residual eligible spend.
 const meterlineSave=afterRouting-finalCost;
 const levers:Lever[]=[{name:'Model right-sizing',amount:downgradeSave,description:optimizedModel.id===current.id?'No downgrade applied; quality guardrail retained.':`Replace ${current.name} with ${optimizedModel.name}.`},{name:'Prompt caching',amount:cacheSave,description:cacheable?`${Math.round(w.repeatedPrefix*100)}% repeated input prefix priced at the published cache-read rate; cache writes/eligibility need validation.`:'No published cache-read price in this snapshot.'},{name:'Batch processing',amount:batchSave,description:`${Math.round(w.batchShare*100)}% of requests are eligible; ${Math.round(batchDiscount*100)}% provider discount applied.`},{name:'Smart routing',amount:routingSave,description:routeShare?`Assume ${Math.round(routeShare*100)}% of non-batch routine traffic is easy enough for ${economy?.name??'an economy model'}; validate quality before routing.`:'Not applied: only routine tasks with a balanced quality floor are eligible.'},{name:'Meterline capacity',amount:meterlineSave,description:'Assumed additional 20% discount on remaining eligible spend.'}];
 const options=eligible.sort((a,b)=>effectiveCandidateCost(a)-effectiveCandidateCost(b)).slice(0,3);
 const reason=optimizedModel.id===current.id?'Your current model is already the lowest-cost candidate in the selected quality tier; savings come from operational levers.':`${optimizedModel.name} is the lowest-cost candidate in the selected quality tier for ${w.task}; validate it against your own eval set before switching.`;
 return {workload:w,currentCost:baseline,optimizedModel,optimizedModelCost:modelCost,afterCache,afterBatch,afterRouting,finalCost,savings:baseline-finalCost,options,reason,levers};
}
export function optimizeWorkloads(workloads:Workload[],id='local-preview'):OptimizationReport{
 const lines=workloads.map(optimizeLine); const currentMonthly=lines.reduce((s,l)=>s+l.currentCost,0); const optimizedMonthly=lines.reduce((s,l)=>s+l.finalCost,0); const monthlySavings=currentMonthly-optimizedMonthly;
 const names=['Model right-sizing','Prompt caching','Batch processing','Smart routing','Meterline capacity'];
 const leverDescriptions:Record<string,string>={
  'Model right-sizing':'Difference between the selected current model and the least-cost catalog candidate that meets the chosen quality floor. A negative value means the quality floor raises spend.',
  'Prompt caching':'Savings on the stated repeated input prefix only, where a published cache-read rate exists; batch-eligible traffic is excluded where discounts cannot stack.',
  'Batch processing':'Discount on the explicitly batch-eligible request share only, and only for models with a documented batch rate.',
  'Smart routing':'Additional savings only where eligible routine traffic can move to a lower-cost model without violating the selected quality floor; otherwise $0.',
  'Meterline capacity':'Illustrative flat 20% reduction on residual eligible spend, shown separately from provider discounts; actual contract eligibility must be confirmed.'
};
 const levers=names.map(name=>({name,amount:lines.reduce((s,l)=>s+(l.levers.find(x=>x.name===name)?.amount??0),0),description:leverDescriptions[name]}));
 const roundMoney=(value:number)=>Math.round((value+Number.EPSILON)*100)/100;
 const roundedMonthlySavings=roundMoney(monthlySavings);
 return {id,createdAt:new Date().toISOString(),currentMonthly,optimizedMonthly,monthlySavings,annualSavings:roundMoney(roundedMonthlySavings*12),savingsPercent:currentMonthly?monthlySavings/currentMonthly*100:0,lines,levers,assumptions:['USD public list-price snapshot dated 2026-12-21, per 1M tokens; taxes, negotiated discounts, tool calls, region/peak premiums and provider-specific surcharges may be excluded.','Model quality tiers are screening heuristics, not guarantees. Run representative evaluations before switching.','Cache math assumes the stated repeated prefix qualifies for caching and uses a published cache-read price where available; cache-write charges, TTL expiry, minimum prefix sizes and storage charges may reduce savings. No cache saving is applied where no published cache-read price is listed.','Batch discounts apply only to the declared batch-eligible request share and only where the provider documents batch pricing for the model. Where batch and cache discounts do not stack, batch-eligible traffic receives batch pricing only.','Smart routing assumes 25% of non-batch classification/extraction or summarisation traffic can tolerate an economy model when the overall quality floor is balanced; validate this with task-specific evaluations.','Meterline committed capacity is modeled as an additional flat 20% discount on residual eligible spend, per assignment assumption. This is illustrative, not a public provider discount, until eligibility and contract terms are confirmed.']};
}
