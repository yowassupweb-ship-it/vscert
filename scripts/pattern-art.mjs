// Shared SVG primitives and the A5 panel cut line.
import {dirname} from "node:path";
import {mkdirSync,writeFileSync} from "node:fs";
const folder="public/patterns/";
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
const at=(x,y,r,s,body)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')">'+body+'</g>';
const path=(d,c,l,w=1)=>'<path d="'+d+'" fill="'+(c||"none")+'"'+(l?' stroke="'+l+'" stroke-width="'+w+'"':'')+'/>';
const line=(d,c,w)=>path(d,null,c,w);
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const rect=(x,y,w,h,c,rx=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+c+'"/>';
const use=(id,x=0,y=0,r=0,s=1)=>at(x,y,r,s,'<use href="#'+id+'"/>');
const def=(id,body)=>'<g id="'+id+'">'+body+'</g>';
const flare=(x,y,size,c)=>at(x,y,0,size/10,path('M0-12 Q2-2 10 0 Q2 2 0 12 Q-2 2-10 0 Q-2-2 0-12',c));
const rosette=(x,y,n,r,rx,ry,c,k)=>at(x,y,0,1,repeat(n,i=>'<ellipse cy="-'+r+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" transform="rotate('+(i*360/n)+')"/>')+circle(0,0,r*.54,k));
const grid=(nx,ny,fn)=>repeat(ny,j=>repeat(nx,i=>fn(i,j)));
const sharedEdge='M32 -5 Q-11 60 26 146 T25 296 T25 446 T25 596 T25 746 T25 896 H680 V-5Z';
function save(name,bg,defs,body,width=668){
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="888" viewBox="0 0 '+width+' 888" stroke-linecap="round" stroke-linejoin="round"><defs><clipPath id="frame"><path d="'+sharedEdge+'"/></clipPath>'+defs+'</defs><g clip-path="url(#frame)">'+rect(0,0,width,888,bg)+body+'</g></svg>';
  const file=folder+name+'.svg';
  mkdirSync(dirname(file),{recursive:true});
  writeFileSync(file,svg);
}
export {repeat,at,path,line,circle,rect,use,def,flare,rosette,grid,save};
