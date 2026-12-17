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
 it('applies caching only to repeated input tokens, not output tokens',()=>{const a=optimizeLine({...base,repeatedPrefix:0});const b=optimizeLine({...base,repeatedPrefix:.5});expect(b.levers.find(x=>x.name==='Prompt caching')!.amount).toBeGreaterThan(a.levers.find(x=>x.name==='Prompt caching')!.amount);});
 it('does not double count batch and routing: route share excludes batch-eligible traffic',()=>{const r=optimizeLine({...base,quality:'good enough is fine',batchShare:.8});const route=r.levers.find(x=>x.name==='Smart routing')!.amount;const noBatch=optimizeLine({...base,quality:'good enough is fine',batchShare:0}).levers.find(x=>x.name==='Smart routing')!.amount;expect(route).toBeLessThanOrEqual(noBatch);expect(route).toBeGreaterThanOrEqual(0);});
 it('proves sequential lever contributions sum to total savings without double counting',()=>{const r=optimizeLine({...base,quality:'good enough is fine',batchShare:.4});const contributions=r.levers.reduce((sum,lever)=>sum+lever.amount,0);expect(contributions).toBeCloseTo(r.savings,8);});
 it('applies Meterline discount after other levers on residual spend',()=>{const r=optimizeLine(base);const meter=r.levers.find(x=>x.name==='Meterline capacity')!.amount;expect(meter).toBeCloseTo(r.afterRouting*.2);});
 it('aggregates line results and annualizes monthly savings',()=>{const r=optimizeWorkloads([base,{...base,id:'two'}]);expect(r.lines).toHaveLength(2);expect(r.annualSavings).toBeCloseTo(r.monthlySavings*12);});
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
 it('includes published Mistral cached-input prices where listed',()=>{expect(models.find(model=>model.id==='mistral-small-4')?.cachedInput).toBe(.015);expect(models.find(model=>model.id==='ministral-3-3b')?.cachedInput).toBe(.01);});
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
});
