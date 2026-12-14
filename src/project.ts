export const specs = {rate:[1,500,1],life:[.2,5,.1],speed:[0,300,1],spread:[0,180,1],gravity:[-200,200,1],size:[1,20,1]} as const;
export type Key = keyof typeof specs;
export type Emitter = Record<Key,number> & {color:string};
export const defaults: Emitter = {rate:120,life:2,speed:100,spread:65,gravity:-25,size:5,color:'#ff9840'};
export const presets: Record<string,Emitter> = {fire:defaults,magic:{...defaults,color:'#798bff',spread:180,gravity:0,speed:75},snow:{...defaults,color:'#d7ecff',gravity:35,speed:20,life:5,spread:180,rate:60}};
export function decode(text:string):Emitter { const data=JSON.parse(text); if(data?.schemaVersion!==1||!data.emitter)throw Error('Unsupported project'); const next={...defaults}; for(const k of Object.keys(specs) as Key[]){const [min,max]=specs[k],v=data.emitter[k];if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)throw Error('Invalid '+k);next[k]=v;}if(typeof data.emitter.color!=='string'||!/^#[0-9a-f]{6}$/i.test(data.emitter.color))throw Error('Invalid color');next.color=data.emitter.color;return next;}
export const encode=(emitter:Emitter)=>JSON.stringify({schemaVersion:1,emitter},null,2);