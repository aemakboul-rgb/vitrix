export const commercial={base:25, minimum:null, heightFactor:null, extras:null};
export const methods=[
 ["Surface connue","Surface (m²)"],
 ["Dimensions de façade","Largeur (m)","Hauteur (m)"],
 ["Comptage des vitres","Colonnes","Rangées","Largeur par vitre (m)","Hauteur par vitre (m)"]
];
export type Zone={method:number, values:string[]};
export function measure({method,values}:Zone){
 const numbers=values.map(v=>Number(v.replace(",",".")));
 if(numbers.length!==methods[method].length-1||numbers.some((v,i)=>!Number.isFinite(v)||v<=0||(method===2&&i<2&&!Number.isInteger(v))))return null;
 const area=numbers.reduce((a,b)=>a*b,1);
 return Number.isSafeInteger(Math.round(area*10000))&&area>=0.0001?area:null;
}
export const example={method:2,values:["12","15","1","0.80"]};
export const format=(value:number)=>value.toLocaleString("fr-MA",{maximumFractionDigits:4});
