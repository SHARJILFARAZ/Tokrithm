import type {Workload} from '../types';
const KEY='tokenpilot-workloads-v1';
export function loadWorkloads():Workload[]{try{const value=localStorage.getItem(KEY);return value?JSON.parse(value) as Workload[]:[];}catch{return [];}}
export function saveWorkloads(items:Workload[]){try{localStorage.setItem(KEY,JSON.stringify(items));}catch{/* private browsing / quota: form remains usable for this session */}}
