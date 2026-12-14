// Geometric print artwork for the 668 × 888 right-hand panel.
// Run with node scripts/patterns.mjs. SVGs are self-contained; all motifs are paths.
import {mkdirSync,writeFileSync} from "node:fs";
const folder="public/patterns/";
mkdirSync(folder,{recursive:true});
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
const at=(x,y,r,s,body)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')">'+body+'</g>';
const path=(d,c,l,w=1)=>'<path d="'+d+'" fill="'+(c||"none")+'"'+(l?' stroke="'+l+'" stroke-width="'+w+'"':'')+'/>';
const line=(d,c,w)=>path(d,null,c,w);
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const rect=(x,y,w,h,c,rx=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+c+'"/>';
const use=(id,x=0,y=0,r=0,s=1)=>at(x,y,r,s,'<use href="#'+id+'"/>');
const def=(id,body)=>'<g id="'+id+'">'+body+'</g>';
const cream="#fff8e6",milk="#fffcf2",sun="#ffb528",ruby="#f14732",navy="#153957",mint="#3dbda2";
const flare=(x,y,size,c)=>at(x,y,0,size/10,path('M0-12 Q2-2 10 0 Q2 2 0 12 Q-2 2-10 0 Q-2-2 0-12',c));
const rosette=(x,y,n,r,rx,ry,c,k)=>at(x,y,0,1,repeat(n,i=>'<ellipse cy="-'+r+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" transform="rotate('+(i*360/n)+')"/>')+circle(0,0,r*.54,k));
const grid=(nx,ny,fn)=>repeat(ny,j=>repeat(nx,i=>fn(i,j)));
const sharedEdge='M32 -5 Q-11 60 26 146 T25 296 T25 446 T25 596 T25 746 T25 896 H680 V-5Z';
function save(name,bg,defs,body,edge=sharedEdge){
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="668" height="888" viewBox="0 0 668 888" stroke-linecap="round" stroke-linejoin="round"><defs><clipPath id="frame"><path d="'+edge+'"/></clipPath>'+defs+'</defs><g clip-path="url(#frame)">'+rect(0,0,668,888,bg)+body+'</g></svg>';
  writeFileSync(folder+name+'.svg',svg);
}
// Travel stamps, printed in six inks and laid in diagonal rows.
const birds=line('M23 27q6-3 10 4 2-9 10-10 M50 36q5-2 8 3 2-7 8-7',navy,2.4);
const pieces=[
 rect(0,0,120,152,'#91d5ee')+circle(80,44,23,'#ffe05c')+path('M0 94 44 31 78 79 105 53 120 77V152H0Z','#3c63ab')+path('M19 67 44 31 69 67 50 55 42 61 39 52',milk)+path('M0 98Q39 104 78 84L120 70V152H0Z','#087864')+path('M0 126Q42 132 120 94V152H0Z','#fab033')+path('M0 149 77 115Q109 99 120 107V116Q103 115 89 125L42 152H0Z',milk),
 rect(0,0,120,152,'#ffb075')+circle(56,76,45,'#ffda67')+rect(0,96,120,56,'#147e8c')+path('M46 96V27L6 96ZM51 95V46L89 95Z',milk)+path('M4 100H102L89 113H16Z',ruby)+line('M16 122H53M55 132H109M22 140H43',cream,3)+at(52,-1,0,.8,birds),
 rect(0,0,120,152,'#075b64')+circle(48,55,35,'#f77b48')+path('M0 105Q60 65 120 100V152H0Z','#4ab59d')+path('M0 130Q67 96 120 129V152H0Z',cream)+line('M63 139Q85 81 70 50',navy,9)+repeat(7,i=>at(70,50,i*46-80,.87,path('M0 0Q-4-48 54-45Q19-29 0 0',i%2?'#b4d15d':'#d7e995')))+flare(16,26,6,cream),
 rect(0,0,120,152,'#93cadc')+circle(81,30,17,milk)+path('M0 117Q37 78 63 108T120 88V152H0Z',mint)+path('M0 129Q71 146 120 104V152H0',navy)+line('M48 82 54 100H66L72 82',navy,2)+rect(51,97,18,11,'#aa4a28',2)+path('M45 86C-36-14 156-14 75 86Z',ruby)+path('M53 86C17-13 104-13 67 86Z',cream)+path('M58 86C42-13 78-13 62 86Z',ruby)+line('M12 64H26M88 76H109',milk,5),
 rect(0,0,120,152,'#f9c455')+circle(44,40,25,'#fe7140')+birds+rect(0,90,120,62,'#2976a7')+path('M63 102 73 38H92L103 113Z',milk)+path('M70 55H95L97 67H68ZM66 79H98L100 91H65Z',ruby)+rect(69,29,25,14,navy)+rect(74,31,15,9,cream)+path('M65 28 81 14 98 28Z',ruby)+path('M0 132 33 115 53 118 63 102 120 99V152H0Z','#155654')+path('M0 147Q59 108 120 124V152H0Z','#43b89c'),
 rect(0,0,120,152,'#e96543')+circle(48,76,42,'#ffa560')+repeat(4,i=>line('M0 '+(107+10*i)+'h120',cream,2))+at(54,58,43,.9,path('M0-54Q6-53 6-37L7-14 50 14V22L7 9 5 35 20 47V52L0 47 -20 52V47L-5 35 -7 9 -50 22V14L-7-14 -6-37Q-6-53 0-54',cream))+flare(91,16,6,milk)+flare(17,89,6,milk)
];
const perforations='<rect x="-7" y="-7" width="134" height="166" fill="'+cream+'" stroke="'+cream+'" stroke-width="8" stroke-dasharray=".1 10"/>';
const stamps=pieces.map((body,i)=>def("s"+i,perforations+body+line("M3 3H117V149H3Z",cream,1.35))).join('');
const postmark=def("post",'<g opacity=".55" fill="none" stroke="#284e66" stroke-width="2.4"><circle r="33"/><circle r="27"/><path d="M-21 -10H21 M-21 10H21 M-19 0H19"/>'+repeat(4,i=>'<path d="M32 '+(i*9-14)+'q14 6 30 0t30 0"/>')+'</g>');
save('atlas','#f5d2ac',stamps+postmark,at(304,430,-11,1,grid(8,8,(i,j)=>use("s"+[0,4,1,3,2,5][(i+j*2+(j%2))%6],(i-4)*165+(j%2)*68,(j-3)*199-54,((i*3+j*4)%7)-3)))+use("post",222,170,22,.95)+use("post",494,380,-14)+use("post",165,689,-24,1.15));
// Seigaiha. Each fan is partially occluded by both lower neighbours.
const blues=['#19536a','#208788','#379e98','#135264','#036d78','#2e9f9e'];
const scallop=blues.map((c,i)=>def('w'+i,circle(0,0,102,c)+repeat(7,k=>{const r=101-k*13;return line('M-'+r+' 0a'+r+' '+r+' 0 0 1 '+(r*2)+' 0',k===0?'#fee0a1':'#c3eee0',k===0?4:2.4)})+circle(0,-8,8,'#fec867'))).join('');
save('sea',blues[0],scallop,grid(7,22,(i,j)=>use('w'+((i+2*j+j%2)%6),(i-1)*204+(j%2)*102,(j-1)*51)));
// Dark blue and gold fan tessellation.
const gold='<linearGradient id="gold" x2="95%" y2="35%"><stop stop-color="#bf8743"/><stop offset=".45" stop-color="#fff0b0"/><stop offset="1" stop-color="#cb9551"/></linearGradient>';
const fan=def('fan',path('M-91 0A91 91 0 0 1 91 0V80H-91Z','#162b46','url(#gold)',2)+repeat(17,i=>{let a=(i+1)*Math.PI/18;return line('M0 82L'+(87*Math.cos(a)).toFixed(2)+' '+(-87*Math.sin(a)).toFixed(2),'url(#gold)',1.55)})+line('M-83 0A83 83 0 0 1 83 0','url(#gold)',2)+path('M-16-2 0-46 16-2 0 23Z','#233c53','url(#gold)',2)+flare(0,-14,8,'#f7d888'));
save('deco','#162b46',gold+fan,grid(6,15,(i,j)=>use('fan',-80+i*182+(j%2)*91,-35+j*82)));

// Italian fruit and hand-drawn foliage.
const leaf=def('leaf',path('M0 0Q-4-48 59-63Q61-15 0 0','#187b64')+line('M0 0Q21-33 48-52','#a6ca73',2));
const citrus=def('fruit',use('leaf',0,-43,26)+use('leaf',0,-43,-85,.83)+line('M-3-39 6-84','#205f3c',4)+path('M-9-56C-53-48-51 37-11 55L0 67 11 55C54 44 53-45 10-56Q4-69-9-56','#ffbb00')+path('M-9-56C-53-48-51 37-11 55Q17 51 24 11Q28-38 10-56Q4-69-9-56','#ffdc2f')+line('M-25 10Q-35-24-14-39',milk,4.5)+repeat(9,i=>circle((i*17)%30-6,(i*7)%27+4,1.8,"#eda51f")));
const flower=def("flower",rosette(0,0,5,12,8.5,12,milk,sun));
save('lemon','#b9dee9',leaf+citrus+flower,at(330,430,-15,1,grid(7,7,(i,j)=>{let x=(i-3)*195+(j%2)*83,y=(j-3)*207;return use("fruit",x,y,(i+j)%2?27:-36)+use("flower",x+87,y+26,32,.8)+use("flower",x+45,y+78,53,.54)+flare(x-80,y-21,6,'#267891')})));
// Scandinavian flowers in a dancing repeat.
const pink=['#e74341','#fd6e59','#ff9d55','#a065aa'];
const garden=pink.map((c,i)=>def("f"+i,line("M0 9Q-14 40 7 110","#127767",5)+path('M0 85Q-58 85-54 34Q-10 37 0 85M-3 64Q49 59 51 15Q1 24-3 64','#10796b')+rosette(0,0,8,33,23,29,c,cream)+circle(0,0,15, i%2?ruby:sun)+repeat(7,n=>at(0,0,n*360/7,1,circle(0,-10,2,navy))))).join('');
save("bloom","#ffd9db",garden,at(340,442,8,1,grid(8,9,(i,j)=>{let x=(i-4)*167+82*(j%2),y=(j-4)*173;return use('f'+(i+j)%4,x,y,(i+j)%2?18:-23)+flare(x+78,y+37,9,'#fe6a52')+rosette(x+80,y-10,6,9,5,8,cream,ruby)})));
// Confetti and cut-paper shapes.
const shapes=[path("M-61 0A61 61 0 0 1 61 0H29A29 29 0 0 0 -29 0Z",ruby),
 line('M-54 0Q-43-44-21-9T13-14T48-21','#5956cc',22),
 rosette(0,0,10,27,9,29,'#fd86ab',sun),path('M-36 37 1-43 50 32Z','#ef652e'),
 line('M-40 29 39-30M-25 47 54-12M-55 11 24-48',mint,11),
 circle(0,0,42,'#4e4bc3')+circle(0,0,23,'#fce5c5'),
 flare(0,0,42,'#f65041'),path('M0-51Q-13-25-47-10L-27 17-28 48 10 36 42 39 33 0 46-31 13-27Z',sun)];
save('pop','#fce5c5',shapes.map((m,i)=>def('c'+i,m)).join(''),at(330,444,-8,1,grid(9,11,(i,j)=>{let x=(i-4)*134+(j%2)*57,y=(j-5)*119;return use('c'+(i+3*j)%8,x,y,41*i+33*j,.94)+circle(x+69,y+12,7,navy)+flare(x+24,y+61,9,j%2?'#fd86ab':'#8654b7')})));
// Two azulejo tile motifs, sharing a continuous border.
const cobalt="#135699",blue="#3e94be";
const tile=(c1,c2)=>rect(-83,-83,166,166,cream)+line('M-79-79H79V79H-79Z',c1,4)+repeat(4,i=>at(0,0,i*90,1,path("M0-73Q-59-52 0-5Q59-52 0-73",c1)+path("M0-63Q-31-45 0-19Q31-45 0-63",cream)+flare(0,-41,12,c2)+path('M78-78H29Q46-72 49-49Q72-46 78-29Z',c2)+path("M13-13Q19-52 41-41Q55-17 13-13",c2)+circle(31,-31,5,cream)+circle(65,-65,7,cream)))+circle(0,0,16,c1)+circle(0,0,10,sun);
save('tile',cream,def("t0",tile(cobalt,blue))+def("t1",tile(blue,cobalt)),grid(6,7,(i,j)=>use('t'+(i+j)%2,(-.5+i)*166,-42+j*166)));
// Nested contour lines warped by a common smooth displacement field.
const contour=repeat(67,i=>{
 const r=12+i*14.5;
 const pts=repeat(164,j=>{
  const a=j*Math.PI/82;
  let x=350+r*1.1*Math.cos(a),y=404+r*Math.sin(a);
  x+=42*Math.sin(y/75)+22*Math.cos(y/42)+22*Math.cos(x/88);
  y+=35*Math.cos(x/60)+9*Math.sin(x/22)+12*Math.cos(y/43);
  return (j?'L':'M')+Math.round(x)+' '+Math.round(y);
 });return line(pts+'Z',i%5?'#579080':'#dbbe80',i%5?1.4:2.7)
});
const trail='M-10 723 Q105 758 132 661T281 584 C411 598 556 405 435 361S123 353 209 229S543 251 534 72L545-30';
const stop=(x,y)=>circle(x,y,13,'#0d4c47')+circle(x,y,9,cream)+circle(x,y,5,ruby);
save('topo','#0d4c47','',contour+'<path d="'+trail+'" fill="none" stroke="#fff4c8" stroke-width="4" stroke-dasharray="6 10"/>'+stop(132,661)+stop(435,361)+stop(209,229)+stop(534,72));
