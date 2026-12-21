import {describe,it,expect} from 'vitest';
import {calculateBatchSavings,estimateCost,optimizeLine,optimizeWorkloads} from '../src/lib/engine';
import {models} from '../src/lib/models';
import {intakeSchema,leadSchema} from '../src/lib/validation';
import {resolveCatalogModel} from '../src/lib/model-matching';
import {normalizeIntakePayload} from '../src/lib/intake-normalization';
import type {Workload} from '../src/types';
const base:Workload={id:'test',name:'Ticket tagging',provider:'OpenAI',modelId:'gpt-6.2-sol',requests:100000,inputTokens:1000,outputTokens:100,task:'classification/extraction',quality:'cheapest that works',repeatedPrefix:.5,batchShare:.5};
describe('deterministic cost engine',()=>{
 it('calculates per-token monthly cost correctly',()=>{expect(estimateCost(models[0],1000,1000,1000)).toBeCloseTo(48)});
 it('keeps frontier models when quality requirement says must stay frontier',()=>{const r=optimizeLine({...base,quality:'must stay frontier'});expect(r.optimizedModel.tier).toBe('frontier');});
 it('does not recommend a model outside the task support list',()=>{const r=optimizeLine({...base,task:'agentic/multi-step',quality:'cheapest that works'});expect(r.optimizedModel.tasks).toContain('agentic/multi-step');});
 it('never increases final spend under non-negative savings levers',()=>{const r=optimizeLine(base);expect(r.finalCost).toBeLessThanOrEqual(r.currentCost);});
 it('applies batch savings only to the batch-eligible share',()=>{expect(calculateBatchSavings(100,.5,.5)).toBe(25);expect(calculateBatchSavings(100,0,.5)).toBe(0);expect(calculateBatchSavings(100,.5,0)).toBe(0);});
 it('does not stack cache savings on batch-eligible traffic',()=>{const r=optimizeLine({...base,modelId:'claude-fable-5-2',provider:'Anthropic',quality:'must stay frontier',repeatedPrefix:1,batchShare:1});expect(r.levers.find(x=>x.name==='Prompt caching')!.amount).toBe(0);expect(r.levers.find(x=>x.name==='Batch processing')!.amount).toBeCloseTo(r.optimizedModelCost*.5);});
 it('does not route below the selected quality tier',()=>{const r=optimizeLine({...base,quality:'good enough is fine',task:'classification/extraction',batchShare:0});expect(r.levers.find(x=>x.name==='Smart routing')!.amount).toBe(0);});
 it('reports a quality-upgrade cost instead of inventing savings',()=>{const r=optimizeLine({...base,modelId:'gpt-6-luna',quality:'must stay frontier',batchShare:0,repeatedPrefix:0});expect(r.levers.find(x=>x.name==='Model right-sizing')!.amount).toBeLessThan(0);});
 it('applies caching only to repeated input tokens, not output tokens when the selected model publishes a cache rate',()=>{const scenario={...base,quality:'must stay frontier' as const,batchShare:0};const a=optimizeLine({...scenario,repeatedPrefix:0});const b=optimizeLine({...scenario,repeatedPrefix:.5});expect(b.optimizedModel.cachedInput).toBeDefined();expect(a.levers.find(x=>x.name==='Prompt caching')!.amount).toBe(0);expect(b.levers.find(x=>x.name==='Prompt caching')!.amount).toBeGreaterThan(0);});
 it('does not double count batch and routing: route share excludes batch-eligible traffic',()=>{const r=optimizeLine({...base,quality:'good enough is fine',batchShare:.8});const route=r.levers.find(x=>x.name==='Smart routing')!.amount;const noBatch=optimizeLine({...base,quality:'good enough is fine',batchShare:0}).levers.find(x=>x.name==='Smart routing')!.amount;expect(route).toBeLessThanOrEqual(noBatch);expect(route).toBeGreaterThanOrEqual(0);});
 it('proves sequential lever contributions sum to total savings without double counting',()=>{const r=optimizeLine({...base,quality:'good enough is fine',batchShare:.4});const contributions=r.levers.reduce((sum,lever)=>sum+lever.amount,0);expect(contributions).toBeCloseTo(r.savings,8);});
 it('applies Meterline discount after other levers on residual spend',()=>{const r=optimizeLine(base);const meter=r.levers.find(x=>x.name==='Meterline capacity')!.amount;expect(meter).toBeCloseTo(r.afterRouting*.2);});
 it('aggregates line results and annualizes the displayed monthly amount consistently',()=>{const r=optimizeWorkloads([base,{...base,id:'two'}]);expect(r.lines).toHaveLength(2);expect(r.annualSavings).toBe(Math.round(Math.round(r.monthlySavings*100)/100*12*100)/100);});
 it('uses the current published GPT-4o standard API rates for legacy baselines',()=>{const legacy=models.find(model=>model.id==='gpt-4o')!;expect(legacy.input).toBe(2.5);expect(legacy.output).toBe(10);});
 it('reconciles a published-price support workload end-to-end without optimistic DeepSeek off-peak assumptions',()=>{const workload:Workload={id:'support',name:'Real-time Customer Support',provider:'OpenAI',modelId:'gpt-4o',requests:180000,inputTokens:2400,outputTokens:420,task:'chat',quality:'must stay frontier',repeatedPrefix:.35,batchShare:0};const result=optimizeLine(workload);expect(result.currentCost).toBeCloseTo(1836,8);expect(result.optimizedModel.id).toBe('mistral-large-4');expect(result.optimizedModelCost).toBeCloseTo(461.16,8);expect(result.levers.find(x=>x.name==='Prompt caching')!.amount).toBeCloseTo(95.256,8);expect(result.finalCost).toBeCloseTo(292.7232,8);});
 it('uses conservative published DeepSeek peak rates when schedule is unknown',()=>{const pro=models.find(model=>model.id==='deepseek-v4-pro')!;const flash=models.find(model=>model.id==='deepseek-flash')!;expect(pro.input).toBe(1.32);expect(pro.output).toBe(3.96);expect(pro.cachedInput).toBe(.044);expect(flash.input).toBe(.3);expect(flash.output).toBe(1.2);expect(flash.cachedInput).toBe(.006);});
 it('does not invent Groq cached-input prices absent from the official model price table',()=>{expect(models.find(model=>model.id==='openai/gpt-oss-120b')!.cachedInput).toBeUndefined();expect(models.find(model=>model.id==='openai/gpt-oss-20b')!.cachedInput).toBeUndefined();});
 it('includes Groq Qwen 3.8 27B at the published standard text-token rates',()=>{const qwen=models.find(model=>model.id==='qwen/qwen3.8-27b')!;expect(qwen.input).toBe(.8);expect(qwen.output).toBe(4);expect(qwen.tier).toBe('balanced');});
 it('uses the current OpenAI Astra catalog model identifier',()=>{expect(models.some(model=>model.id==='gpt-6.3-astra')).toBe(true);expect(models.some(model=>model.id==='gpt-6.2-astra')).toBe(false);});

});
describe('LLM and lead schema validation',()=>{
 const valid={inferredFields:[],workloads:[{name:'Support',provider:'OpenAI',modelId:'gpt-6.2-sol',requests:1000,inputTokens:100,outputTokens:50,task:'chat',quality:'good enough is fine',repeatedPrefix:.2,batchShare:.3}]};
 it('accepts valid structured intake output',()=>{expect(intakeSchema.safeParse(valid).success).toBe(true);});
 it('rejects malformed LLM workload output',()=>{expect(intakeSchema.safeParse({workloads:[{name:'bad'}]}).success).toBe(false);});
 it('rejects unsupported task names from LLM output',()=>{expect(intakeSchema.safeParse({...valid,workloads:[{...valid.workloads[0],task:'whatever'}]}).success).toBe(false);});
 it('resolves an exact model display name within its provider',()=>{expect(resolveCatalogModel('OpenAI','GPT-4o (legacy)',models)?.id).toBe('gpt-4o');});
 it('does not resolve a model name against the wrong provider',()=>{expect(resolveCatalogModel('Anthropic','GPT-4o (legacy)',models)).toBeUndefined();});
 it('normalizes punctuation and case in catalog IDs',()=>{expect(resolveCatalogModel('DeepSeek','deepseek flash',models)?.id).toBe('deepseek-flash');});
 it('does not assume an unpublished DeepSeek batch discount',()=>{expect(models.find(model=>model.id==='deepseek-flash')?.batchDiscount).toBeUndefined();});
 it('does not invent a separate cheaper DeepSeek Flash SKU',()=>{expect(models.filter(model=>model.id.includes('deepseek-flash'))).toHaveLength(1);});
 it('applies documented batch pricing to supported Mistral and Groq models',()=>{expect(models.find(model=>model.id==='mistral-small-4')?.batchDiscount).toBe(.5);expect(models.find(model=>model.id==='openai/gpt-oss-120b')?.batchDiscount).toBe(.5);});
 it('does not classify hosted GPT-OSS 120B as frontier without independent evaluation',()=>{expect(models.find(model=>model.id==='openai/gpt-oss-120b')?.tier).toBe('balanced');});
 it('does not invent Mistral cached-input prices when the public table lists none',()=>{expect(models.find(model=>model.id==='mistral-small-4')?.cachedInput).toBeUndefined();expect(models.find(model=>model.id==='ministral-3-3b')?.cachedInput).toBeUndefined();});
 it('validates lead email and report id',()=>{expect(leadSchema.safeParse({email:'founder@example.com',reportId:'report-123'}).success).toBe(true);expect(leadSchema.safeParse({email:'not-an-email',reportId:'x'}).success).toBe(false);});
});

describe('AI intake output normalization',()=>{
 const catalog=[{id:'gpt-4o',provider:'OpenAI',name:'GPT-4o (legacy)'},{id:'openai/gpt-oss-120b',provider:'Groq',name:'GPT OSS 120B on Groq'}];
 it('recovers a placeholder provider only from an exact catalog model match',()=>{
  const result=normalizeIntakePayload({workloads:[{provider:'PLACEHOLDER',modelId:'gpt-4o',requests:100,inputTokens:100,outputTokens:20,repeatedPrefix:0,batchShare:0}],inferredFields:[]},catalog) as any;
  expect(result.workloads[0].provider).toBe('OpenAI');
  expect(result.inferredFields).toHaveLength(1);
 });
 it('converts numeric strings to numbers without changing their values',()=>{
  const result=normalizeIntakePayload({workloads:[{provider:'OpenAI',modelId:'gpt-4o',requests:'100',inputTokens:'2400',outputTokens:'420',repeatedPrefix:'0.35',batchShare:'0'}],inferredFields:[]},catalog) as any;
  expect(result.workloads[0]).toMatchObject({requests:100,inputTokens:2400,outputTokens:420,repeatedPrefix:.35,batchShare:0});
 });
 it('does not invent a provider when model identity is not in the catalog',()=>{
  const result=normalizeIntakePayload({workloads:[{provider:'PLACEHOLDER',modelId:'unknown-model'}],inferredFields:[]},catalog) as any;
  expect(result.workloads[0].provider).toBe('PLACEHOLDER');
 });
 it('leaves non-numeric placeholder strings invalid instead of guessing',()=>{
  const result=normalizeIntakePayload({workloads:[{provider:'OpenAI',modelId:'gpt-4o',requests:'PLACEHOLDER'}],inferredFields:[]},catalog) as any;
  expect(typeof result.workloads[0].requests).toBe('string');
 });
 it('collapses exact duplicate workload rows without collapsing distinct workloads',()=>{
  const row={name:'Support',provider:'OpenAI',modelId:'gpt-4o',requests:100,inputTokens:100,outputTokens:20,task:'chat',quality:'good enough is fine',repeatedPrefix:0,batchShare:0};
  const result=normalizeIntakePayload({workloads:[row,{...row},{...row,name:'Nightly support'}],inferredFields:[{lineIndex:1,field:'requests',reason:'Estimated'}]},catalog) as any;
  expect(result.workloads).toHaveLength(2);
  expect(result.inferredFields[0].lineIndex).toBe(0);
 });
});
