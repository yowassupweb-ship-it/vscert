// The «Вокруг света» collection. Run with node scripts/brand-patterns.mjs.
import {repeat,at,path,line,circle,rect,use,def,flare,save} from "./pattern-art.mjs";

// VS Travel's orange scale, gradient and white. All artwork is embedded for the A5 print file.
const white="#ffffff", paper="#fff2e7", tint="#ffe8d8", peach="#ffd5c0", melon="#ffab81";
const light="#ff9457", orange="#ff732d", mid="#ff5b2f", red="#f32f2f";
const sunset="url(#sunset)";
const gradient=(id,colors,x=0,y=100)=>'<linearGradient id="'+id+'" x2="'+x+'%" y2="'+y+'%">'+
  colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join("")+'</linearGradient>';
// The A5 panel has 441 visible units plus 24 for the wavy edge.
function panel(name,bg,defs,body,top=128) {
  if(bg===sunset || (defs+body).includes(sunset))defs=gradient("sunset",[orange,mid,red],100,18)+defs;
  save("brand/"+name,bg,defs,at(0,top,0,465/668,body),465);
}

const ring=(r,c,w)=>'<circle r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
const dashed=(d,c,w,dash,cap="round")=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linecap="'+cap+'" fill="none"/>';
const radial=(n,body)=>repeat(n,i=>at(0,0,i*360/n,1,body));
const birds=(x,y,s,c)=>at(x,y,-7,s,line("M-23 0Q-10-4 0 10Q8-5 23 0M22-15Q30-19 37-10Q42-19 52-17",c,3));
const band=(d,c)=>path(d+"V1300H-10Z",c);
const mirror=body=>'<g transform="scale(-1 1)">'+body+'</g>';
const arch=(x,y,s,c)=>at(x,y,0,s,path("M-9 0V-18A9 9 0 0 1 9-18V0Z",c));

// The Golden Ring. Rounded zakomaras repeat the outline of each little dome.
{
  const dome=def("dome",rect(-22,-18,44,106,white)+arch(0,29,.94,light)+
    path("M-21-18C-58-55-6-67 0-98C6-67 58-55 21-18Z",sunset)+
    path("M-10-18Q-25-48 0-79Q-9-44-3-18Z",peach)+line("M0-94V-119M-9-111H9",orange,3));
  const church=def("church",use("dome",0,-142,0,1.34)+
    use("dome",-77,-99,0,.91)+use("dome",77,-99,0,.91)+
    rect(-107,-38,214,177,white)+rect(-43,-74,86,80,white)+
    repeat(3,i=>at((i-1)*71,-41,0,1,circle(0,0,35,white)+
      line("M-32 19V0A32 32 0 0 1 32 0V19",orange,5)+arch(0,40,1.31,light)))+
    rect(-107,17,214,7,peach)+arch(0,134,3.3,mid)+arch(-70,98,1.26,light)+arch(70,98,1.26,light));
  const birch=def("birch",path("M0-210Q-102-11 0-27Q102-11 0-210",orange)+
    line("M0-140V4M0-73 16-92M0-50-19-74",paper,5));
  panel("voyage",tint,dome+church+birch,
    circle(346,282,207,peach)+birds(505,73,1.2,mid)+
    band("M-10 431Q191 334 415 409T680 346",melon)+use("church",309,374,0,1.23)+
    use("birch",125,510,0,.82)+use("birch",496,510)+use("birch",558,495,0,.68)+
    band("M-10 487Q179 453 360 508T680 462",light)+
    band("M-10 610Q405 651 680 493",orange)+
    path("M300 491C622 541 500 583 348 606S146 650 289 682C507 742 504 880-8 1139V1008C283 883 410 800 238 710S273 609 401 574Q498 557 300 491Z",paper));
}

// The Curonian Spit. A wind-bent trunk with forked limbs and broken clusters of needles.
{
  const needles=def("needles",path(
    "M-57 4-45-4-50-5-38-11-40-14-23-15-27-19-9-24-11-27 4-33 11-27 25-26 20-21 39-17 33-14 54-5 47-3 63 5 41 4 43 9 23 7 11 13-6 10-17 14-34 7-41 10Z",red));
  const pine=def("pine",
    path("M-18 17C15-71-25-103 6-192C25-249 14-284 50-334Q66-368 70-394Q74-349 49-315C30-279 29-219 20-187C-4-108 32-64 8 17Z",red)+
    path("M13-168Q-4-220-72-225Q-21-232 10-195L-29-253Q19-215 13-168M19-211Q46-263 125-257Q52-249 16-189Z",red)+
    line("M17-231Q5-290-31-295M27-263 8-319M31-288Q74-323 122-311M44-319 85-350M42-313 17-350M82-247 100-279M-35-220-54-248",red,6)+
    use("needles",75,-389,7,.65)+use("needles",38,-354,-11,.86)+use("needles",107,-352,11,.95)+
    use("needles",-2,-316,-10,.84)+use("needles",-43,-294,-8,.66)+
    use("needles",100,-314,6,.72)+use("needles",150,-303,9,.68)+
    use("needles",-37,-252,7,.66)+use("needles",-74,-229,-6,.62)+
    use("needles",107,-267,-3,.72)+use("needles",146,-251,8,.55));
  const grass=def("grass",path("M0 0Q-6-35-32-53Q-9-45-1-25Q-5-57 8-72Q2-48 5-18Q12-51 35-60Q12-34 11 0Z",orange));
  panel("dunes","url(#sky)",gradient("sky",[peach,paper])+needles+pine+grass,
    circle(465,303,125,white)+birds(442,112,1.08,mid)+rect(0,380,668,510,melon)+
    path("M680 396Q94 416 250 457T74 559L-10 615V383Z",paper)+
    line("M680 411Q259 430 318 458T330 502",tint,5)+
    band("M-10 531C290 563 444 705 680 461",peach)+
    use("pine",164,495)+use("grass",226,508,9,.8)+use("grass",83,473,-26,.66)+use("grass",267,534,14,.43)+
    band("M-10 462Q114 433 342 555T680 573",light)+
    band("M-10 748C321 716 383 437 680 498",orange)+
    band("M-10 642C236 530 390 857 680 695",mid)+
    line("M-10 660C236 548 390 875 680 713",melon,3));
}

// The raised bridge and spire on the Neva frame the scarlet sails.
{
  const truss=def("truss",path("M0 0H178L215 18H0Z",white)+line("M0 0H178L215 18H0Z",orange,6)+
    repeat(5,i=>at(i*35,0,0,1,line("M0 0 17 18 35 0",orange,4))));
  const yacht=def("yacht",
    path("M-6-143-36-135-7-125Z",mid)+line("M-6-144V-8M46-124V-9",red,2)+
    path("M-11-119Q-22-56-87-24H-11Z",sunset)+
    path("M-1-121Q-8-98 0-82H43Q33-104 41-121Z",red)+
    path("M0-78Q-9-44 2-23H44Q33-43 43-78Z",mid)+
    path("M50-103Q57-55 82-30H50Z",red)+
    path("M-98-17H80L91-22 75 5H-68Z",mid)+line("M-65-9H75",white,2.4));
  const wave="M-50 0Q35-29 120 0T290 0T460 0T630 0T800 0";
  panel("regatta",paper,truss+yacht,
    circle(330,340,187,peach)+birds(183,141,1.3,mid)+
    path("M527 449V346L539 331V297H548L557 141 567 297H575V331L588 346V449Z",melon)+
    circle(557,150,6,orange)+line("M557 151V127L575 120",orange,3)+
    rect(0,421,668,467,melon)+
    use("truss",43,421,-56,.85)+at(639,421,0,1,mirror(use("truss",0,0,-56,.85)))+
    rect(0,414,79,49,orange)+rect(606,414,62,49,orange)+
    at(-38,469,0,1,band(wave,tint))+use("yacht",323,571,0,2.33)+
    at(0,567,0,1,band(wave,light))+
    at(-54,650,0,1,band(wave,orange))+
    at(0,733,0,1,band(wave,mid))+
    at(-54,816,0,1,band(wave,red)));
}

// The round lighthouse and timber-framed façades on the Pregolya.
{
  const timber=def("house",
    rect(-77,-140,155,140,white)+path("M-77-140 0-244 77-140Z",white)+
    line("M-82-136 0-246 82-136M-77-140V-4M77-140V-4M0-235V-144",red,8)+
    line("M-77-140H77M-77-67H77M-25-140V-68M25-140V-68M-75-138-25-69M75-138 25-69M-42-185H42",mid,6)+
    rect(-13,-126,26,43,orange,3)+rect(-19,-179,38,27,light,2)+
    arch(-49,-6,1.53,orange)+arch(0,-6,1.53,orange)+arch(49,-6,1.53,orange));
  const beacon=def("beacon",
    path("M-61 0-49-284H49L61 0Z",white,mid,3)+
    path("M31-284H49L61 0H24Z",tint)+rect(-69,-283,138,10,orange)+
    rect(-41,-352,82,69,paper)+rect(-35,-341,70,42,light)+
    line("M-37-282V-350M37-282V-350M0-343V-299",red,6)+
    line("M-68-307H68V-282H-68Z",red,4)+
    repeat(11,i=>line("M"+(i*12-60)+"-306v21",red,2))+
    path("M-58-347Q0-417 58-347Z",red)+line("M0-378V-405",red,4)+circle(0,-405,7,mid)+
    arch(0,-208,1.3,orange)+arch(0,-131,1.3,orange)+arch(0,0,2.19,red));
  const roof=def("roof",rect(0,-167,245,167,peach)+path("M-7-164 34-254H195L245-164Z",mid)+
    repeat(4,i=>at(i*48+33,-137,0,1,arch(0,30,1.12,white)+arch(0,79,1.12,white))));
  panel("town",tint,timber+beacon+roof,
    circle(279,300,163,white)+birds(443,146,1.13,orange)+
    use("roof",-56,558)+use("roof",427,558)+
    use("house",140,558,0,1.11)+use("house",440,558,0,.92)+use("house",590,558,0,1.08)+
    use("beacon",294,558)+rect(0,558,668,760,peach)+rect(0,550,668,16,red)+rect(0,566,668,24,orange)+
    path("M237 593H357L342 634 374 653 333 672 344 712 270 753 285 694 235 675 269 646Z",paper)+
    line("M-10 621H159M31 723H165M109 814H296M386 620H483M470 745H680",paper,6)+
    line("M282 647H388M185 686H321M270 727H349",peach,9));
}

// Khokhloma. A single continuous sprig, with alternating berry clusters.
{
  const berry=def("berry",circle(0,0,29,red)+circle(-8,-10,5.5,paper)+
    at(5,7,0,1,radial(5,path("M0 0-3-7 0-11 3-7Z",peach))));
  const rowan=def("rowan",
    line("M-24-93Q-64-60-65 0M-24-93Q30-82 65 0M-24-93 0-11",orange,4)+
    use("berry",-32,-53)+use("berry",32,-53)+use("berry",-65,6)+use("berry",0,6)+
    use("berry",65,6)+use("berry",-32,65)+use("berry",32,65));
  const leaf=def("blade",path("M0 0C-8-64-87-81-33-182C-34-125 61-95 0 0Z",orange)+
    path("M0-5Q9-66-25-143Q19-75 0-5Z",paper));
  const sprig=def("sprig",
    line("M0 0C0 97-108 148-108 269S0 445 0 542",orange,9)+
    line("M-72 158C-3 82 92 97 105 186",orange,7)+
    use("rowan",135,277,-4)+use("blade",-67,148,-14,.95)+
    use("blade",-106,251,-46,.89)+use("blade",-65,399,43,.81)+
    path("M-100 315Q-92 192 28 154Q-48 202-45 236Q-46 283-100 315Z",red)+
    path("M-95 329C-178 290-191 355-251 282C-219 368-188 310-95 329Z",red)+
    line("M-61 395C-175 295-255 420-194 446Q-144 463-159 415",orange,5)+circle(-160,413,8,red)+
    path("M-8 485Q-14 399 123 403Q80 401 60 433Q45 453-8 485Z",orange));
  panel("folk",paper,berry+rowan+leaf+sprig,
    line("M350-10V92M350 1176Q350 1260 284 1300",orange,9)+
    use("sprig",350,92)+at(350,634,0,1,mirror(use("sprig"))),0);
}

// Murmansk. Warm aurora curtains, a stepped icebreaker and angular pieces of ice.
{
  const sky=gradient("sky",[red,mid,orange,melon,tint]);
  const curtain='<linearGradient id="curtain" x2="0" y2="100%"><stop stop-color="'+paper+'" stop-opacity="0"/><stop offset=".68" stop-color="'+paper+'" stop-opacity=".13"/><stop offset="1" stop-color="'+white+'" stop-opacity=".79"/></linearGradient>';
  const windows=(x,y,n,step)=>at(x,y,0,1,repeat(n,i=>rect(i*step,0,step*.59,8,mid,1)));
  const ship=def("icebreaker",
    line("M103 32V-41M90-21H116M94-8H112M329 30V-57M317-29H343M312-15H348",red,4)+
    line("M17 100 103-36 192 32M262 11 329-43 447 80",paper,2)+
    path("M178 37 170-22H215L227 37Z",orange)+path("M170-22H215L217-12H171Z",red)+
    rect(123,27,267,69,white,5)+rect(80,61,301,43,white)+
    path("M272 32V17L264 3H383L374 17V32Z",white)+
    windows(138,37,15,16)+windows(98,66,8,16)+windows(276,8,7,14)+
    rect(127,52,257,4,peach)+line("M335 76H484L497 63M15 102V89H79",paper,4)+
    path("M0 94H229L302 76H499Q458 130 417 152H45Q12 139 0 94Z",red)+
    path("M19 133H446L421 159H53Z",mid)+repeat(11,i=>circle(i*18+51,109,3.8,white)));
  panel("murmansk","url(#sky)",sky+curtain+ship,
    path("M-10-218H680V301C425 131 315 464-10 230Z","url(#curtain)")+
    path("M-10-218H680V76C352 56 210 310-10 166Z","url(#curtain)")+
    flare(155,99,10,white)+flare(315,227,7,white)+flare(494,77,8,paper)+flare(551,303,10,white)+
    band("M-10 436 90 365 162 380 234 428 336 422 435 379 496 390 563 334 680 309",tint)+
    band("M-10 414 49 391 123 413 211 455 316 449 436 481 545 406 680 366",melon)+
    rect(0,506,668,382,light)+use("icebreaker",98,382)+
    band("M-10 539 179 527 307 544 465 529 680 539",orange)+
    path("M-5 516 110 528 156 548 28 564H-5ZM483 568 588 531 680 543V569L551 581Z",white)+
    path("M-10 716 216 647 370 669 327 702 62 752ZM214 594 296 572 444 590 318 618Z",tint)+
    path("M-10 841 180 768 335 785 204 827 297 846 48 963H-10ZM500 636 680 602V680L604 688Z",peach));
}

// A Gzhel rose. Each petal fades across the stroke, like a flat brush loaded on one edge.
{
  const paint=gradient("wash",[red,mid,light,peach,white],12,98)+gradient("leaf",[red,orange,peach],100,30);
  const petal=def("petal",path("M-63-31C-118-94-48-142-12-123C9-158 95-134 74-73Q63-43 33-27Q51-91 1-84Q-50-89-63-31Z","url(#wash)"));
  const rose=def("rose",
    use("petal",-6,-10,-14,1.04)+use("petal",4,-11,48,1.09)+
    use("petal",-12,-3,-79,1.14)+use("petal",20,10,101,1.04)+
    use("petal",-23,21,-140,1.07)+use("petal",3,24,164,1.01)+
    circle(0,0,84,white)+use("petal",0,8,24,.77)+use("petal",7,-7,112,.77)+
    use("petal",-5,10,-55,.73)+use("petal",-12,-1,-114,.65)+use("petal",0,1,173,.76)+
    circle(0,0,48,white)+path("M-46 6C-67-47 20-67 41-26Q-11-55-46 6Z",red)+
    path("M-20 1C-11-44 66-26 36 25Q43-8 9-9Q29 19 3 19Q-20 19-20 1Z","url(#leaf)")+
    path("M-53-4Q-25 46 41 22Q-27 90-53-4Z","url(#wash)"));
  const brush=def("spray",path("M0 0C-51-59-22-137 42-146Q81-123 33-84Q1-61 0 0","url(#leaf)")+
    path("M6-9Q33-95 87-76Q106-44 65-42T6-9M-14-35C-12-96-67-130-80-93Q-82-78-58-73Q-30-63-14-35","url(#wash)")+
    line("M-6 7Q-24-63 35-126M12-10Q39-58 72-61",white,3));
  const curl=def("curl",line("M0 0C-95-55-101-161-22-164C44-168 38-79-7-91C-42-99-22-134-12-119",mid,4)+
    circle(-12,-119,6,red)+repeat(6,i=>circle(-43+i*18,-188-Math.sin(i*.65)*12,6-i*.65,orange)));
  panel("gzhel",white,paint+petal+rose+brush+curl,
    path("M70 1300C-27 1030 303 964 381 849C515 653 344 640 297 498S175 99 550-60C194 116 260 271 312 491S531 673 397 860C310 995-4 1039 89 1300Z",mid)+
    use("curl",266,392,-38,1.07)+use("spray",285,328,46,1.28)+
    use("spray",349,144,63,.68)+use("rose",206,111,19,.54)+
    use("spray",251,620,-106,.93)+use("spray",445,531,63,1.01)+
    use("curl",429,651,118,1.19)+use("rose",333,527,-12,1.04)+
    use("spray",354,884,-39,1.18)+use("spray",282,940,116,.98)+
    use("rose",185,978,22,.64)+use("spray",97,1125,66,.89)+use("curl",232,1142,146,.8),0);
}

// Torzhok goldwork. The bird, wing, petals and curling stems follow the supplied embroidery.
{
  const dark="#e85f1c";
  const thread=gradient("thread",[dark,orange,light,orange,dark],100,30);
  const silk=(id,angle)=>'<pattern id="'+id+'" patternUnits="userSpaceOnUse" width="4" height="4" patternTransform="rotate('+angle+')">'+
    rect(0,0,4,4,orange)+line("M0 .6H4",peach,1.1)+line("M0 3.6H4",dark,.7)+'</pattern>';
  const satin=(d,fill="url(#stitch)")=>path(d,fill,"url(#thread)",2.5);
  const stem=d=>line(d,orange,4.2);
  const leaf=def("leaf",satin("M0 0Q-11-18 0-35Q14-23 0 0Z")+line("M0-2V-24",paper,1.5));
  const bell=def("bell",satin("M-18-22Q-42-34-27-43Q-16-48-14-35Q2-60 13-38Q36-53 34-33L16-22Q12-32 0-26Q-11-32-18-22Z")+
    line("M-27-31 0-1 28-33M-8-28 0-9 10-28",orange,2)+circle(0,-19,3,orange)+
    use("leaf",0,0,-64,1.52)+use("leaf",0,0,64,1.52)+use("leaf",0,0,-30,1.39)+use("leaf",0,0,30,1.39));
  const bud=def("bud",use("leaf",0,0,-43,1.22)+use("leaf",0,0,43,1.22)+
    path("M0-3Q-14-39 0-39Q14-39 0-3Z",null,orange,2)+circle(0,-29,2.5,orange));
  const blossom=def("blossom",repeat(5,i=>at(0,-20,i*32-64,1,circle(0,-30,13,orange)+
    at(0,-30,0,1,ring(12,paper,2))))+path("M-37-15A37 37 0 0 1 37-15H21A21 21 0 0 0-21-15Z","url(#stitch)",paper,2)+
    line("M-21-17H21M-12-30V-6M0-31V-7M12-30V-6M-6-34V-8M6-34V-7M-18-25H18",orange,1.5)+
    use("leaf",0,0,-63,1.98)+use("leaf",0,0,53,1.98));
  // Lay out the sprays above and below the bird so the square motif fills a vertical field.
  const wreath=def("wreath",
    stem("M207 205C177 373 98 567 341 660M342 417C224 264 435 361 476 197M315 336C254 293 315 226 353 262Q375 289 353 302")+
    stem("M177 357Q195 245 137 277Q90 309 127 323M353 311Q523 232 572 389M259 618C114 517 72 621 135 659Q169 667 176 636Q179 605 151 613")+
    use("blossom",207,205,-14,2.02)+use("bell",478,198,33,2.08)+
    use("leaf",188,305,34,2.12)+use("leaf",174,421,-46,2.53)+
    use("leaf",174,448,40,2.21)+use("leaf",200,536,-59,2.06)+
    use("leaf",420,290,29,1.93)+use("leaf",508,303,85,2.07)+use("leaf",556,361,144,2.22)+
    use("bud",272,615,-11,1.83)+
    stem("M285 807C232 977 478 991 558 851Q600 776 538 770Q486 779 511 819M188 882Q245 879 299 920")+
    stem("M403 948C303 966 248 1103 145 1040M307 1000Q283 1124 420 1104Q509 1086 514 1016M408 948Q542 964 592 889")+
    use("leaf",226,1060,-37,2.34)+use("leaf",279,1020,-69,2.06)+
    use("bell",164,1046,-152,1.86)+use("bud",518,1016,57,1.94)+
    use("bell",424,1104,153,2.08)+use("leaf",321,1084,-142,2.34)+
    use("leaf",497,950,66,2.16)+use("leaf",264,903,-48,2.03)+
    use("bud",190,883,-50,1.92));

  const bird=def("bird",
    satin("M395 390Q386 415 405 436L404 457H409L407 428 416 397M426 388Q417 416 433 430L436 448H441L439 424 445 373")+
    satin("M381 307Q439 273 449 270C495 257 478 334 458 368Q437 416 373 397Z","url(#crosswork)")+
    satin("M392 318Q308 368 261 362Q279 393 369 353Q322 386 276 389Q307 417 380 379L310 413Q370 417 403 372Z")+
    line("M280 367Q326 376 367 346M301 391Q336 389 374 359M327 409Q363 395 390 371",paper,2.7)+
    satin("M338 280Q346 271 357 274Q389 277 395 310L450 284Q432 255 387 232Q363 222 345 243Q333 251 341 266Z","url(#thread)")+
    satin("M366 231Q405 195 429 192Q418 220 383 235Z")+line("M374 230 414 203",paper,2)+
    path("M353 255Q360 240 374 249Q367 265 353 255Z",white)+circle(363,252,3,dark)+
    line("M388 239Q384 264 371 276M397 242Q391 267 378 279",white,3)+
    path("M390 295Q403 297 408 282Q431 285 432 263L441 272Q437 291 421 292Q417 308 395 310Z",paper,melon,2)+
    at(377,344,0,1,circle(0,0,36,"url(#stitch)")+ring(36,white,3)+ring(30,dark,1.8)+
      dashed("M1-23C35-24 34 19 8 25C-26 30-29-12-9-13S12 4 2 5",white,3,"2 3")));
  panel("torzhok",white,thread+silk("stitch",31)+silk("crosswork",-38)+leaf+bud+bell+blossom+wreath+bird,
    use("wreath")+at(-507,-136,0,2.34,use("bird")),0);
}



// Vologda lace. A continuous woven tape outlines the lobes of the central flower.
{
  const braid=d=>line(d,orange,21)+line(d,white,15)+dashed(d,orange,16,"2 4","butt")+line(d,orange,2);
  const petal=def("loop",braid("M-16-47C-94-291 94-291 16-47")+
    line("M0-67V-208M-22-149 0-125 22-149 0-173Z",orange,2.4)+
    path("M0-72Q-25-103 0-123Q25-103 0-72ZM0-177Q-14-193 0-210Q14-193 0-177Z",orange)+
    at(0,-250,0,1,ring(10,orange,3))+circle(0,-270,4,orange));
  const bloom=def("lace",radial(8,use("loop")+
    at(0,0,22.5,1,braid("M-12-69C-53-189 53-189 12-69")+circle(0,-114,7,orange)+
      line("M0-164V-207M-26-170Q0-149 26-170",orange,3)+circle(0,-208,5,orange)))+
    circle(0,0,62,white)+ring(53,orange,8)+radial(8,line("M0 0V-50",orange,2)+circle(0,-34,5,orange))+
    ring(21,orange,3)+circle(0,0,8,orange));
  const trim=def("trim",repeat(6,i=>at(i*132,-40,0,1,braid("M-66 0Q0 198 66 0")+
    path("M0 61Q-41 4 0-15Q41 4 0 61Z",orange)+circle(0,129,6,orange))));
  panel("lace",white,petal+bloom+trim,use("trim",25,30)+
    use("lace",352,618,0,1.04)+use("trim",632,1246,180)+
    use("lace",352,230,0,.26)+use("lace",352,1032,0,.26),0);
}

// Lake Baikal. The two peaks of Cape Burkhan reflected in still water.
{
  const crag=def("crag",
    path("M-10 349 81 396 119 451 174 469 222 410 235 348 256 329 278 285 297 282 321 228 349 221 374 263 383 347 402 375 423 358 447 289 473 307 487 356 523 399 530 446 570 485 563 502H-10Z",orange)+
    path("M-10 349 81 396 119 451 174 469 98 459 57 431-10 399ZM174 469 222 410 235 348 256 329 278 285 297 282 321 228 349 221 319 279 321 313 266 383 258 437ZM402 375 423 358 447 289 444 373 429 411 387 422Z",peach)+
    path("M349 221 374 263 383 347 402 375 356 460 331 407 358 359ZM447 289 473 307 487 356 523 399 530 446 570 485 492 453 480 388ZM245 497 297 438 313 401 319 458 378 471 435 427 502 503Z",mid)+
    path("M-10 429Q90 436 170 470L311 502H-10Z",red));
  const shine=def("shine",line("M57 524H308M397 555H586M-10 612H229M146 665H446M277 715H547M87 779H337M330 839H609M179 915H330",light,8));
  panel("baikal","url(#evening)",gradient("evening",[orange,light,melon,peach,tint])+crag+shine,
    circle(479,216,94,paper)+birds(217,116,1.08,paper)+
    band("M-10 370 81 308 132 338 201 326 296 383 463 404 524 366 595 383 680 309",tint)+
    band("M-10 333 176 361 302 404 508 425 613 381 680 389",melon)+
    rect(0,464,668,860,light)+use("crag")+
    '<g transform="translate(0 1004) scale(1 -1)" opacity=".55">'+use("crag")+'</g>'+
    use("shine")+line("M197 503H621M320 579H419M507 624H680M134 743H244M42 900H123",tint,4)+
    path("M-10 592 37 566 98 594 128 615H-10ZM84 681 120 658 152 664 177 681Z",red));
}
