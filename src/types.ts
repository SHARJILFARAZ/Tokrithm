export type TaskType='chat'|'classification/extraction'|'summarisation'|'code generation'|'RAG/Q&A'|'agentic/multi-step';
export type Quality='must stay frontier'|'good enough is fine'|'cheapest that works';
export interface Model {id:string;provider:string;name:string;input:number;output:number;cachedInput?:number;batchDiscount?:number;tier:'frontier'|'balanced'|'economy';tasks:TaskType[];qualityNote:string;source:string;}
export interface Workload {id:string;name:string;provider:string;modelId:string;requests:number;inputTokens:number;outputTokens:number;task:TaskType;quality:Quality;repeatedPrefix:number;batchShare:number;inferredFields?:string[];inferred?:boolean;inferenceConfirmed?:boolean;}
export interface Lever {name:string;amount:number;description:string;}
export interface LineResult {workload:Workload;currentCost:number;optimizedModel:Model;optimizedModelCost:number;afterCache:number;afterBatch:number;afterRouting:number;finalCost:number;savings:number;options:Model[];reason:string;levers:Lever[];}
export interface OptimizationReport {id:string;createdAt:string;currentMonthly:number;optimizedMonthly:number;monthlySavings:number;annualSavings:number;savingsPercent:number;lines:LineResult[];levers:Lever[];assumptions:string[];}
