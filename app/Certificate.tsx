import {useLayoutEffect,useRef} from "react";
import {type Gift} from "./data";
import Artwork,{type Layout} from "./Artwork";

const over = (el:HTMLElement) => el.scrollWidth>el.clientWidth+1 || el.scrollHeight>el.clientHeight+1;
const font = (el:HTMLElement) => Math.round(parseFloat(getComputedStyle(el).fontSize));
function fit(el:HTMLElement,min:number) {
  el.style.removeProperty("font-size");
  let size=font(el);
  while (size>min && over(el)) el.style.fontSize=--size+"px";
  return !over(el);
}
function arrange(paper: HTMLElement) {
  const get=(s:string)=>paper.querySelector<HTMLElement>(s)!;
  const block=get(".personal"), names=[get(".recipient"),get(".giver")];
  const wish=get(".wish"),amountOK=fit(get(".value"),60),serialOK=fit(get(".serial"),16);

  function setLayout(mode:Layout["mode"]) {
    block.dataset.layout=mode;
    names.forEach(el=>el.style.removeProperty("font-size"));
  }
  const lines=(el:HTMLElement)=>Math.round(el.scrollHeight/parseFloat(getComputedStyle(el).lineHeight));
  const tooWide=()=>names.some(el=>over(el)||lines(el)>1);
  function fitTogether(min:number,single:boolean) {
    let size=font(names[0]);
    while(size>min && (single?tooWide():names.some(over))) {
      size--;
      for (const el of names) el.style.fontSize=size+"px";
    }
  }
  setLayout("pair");
  if(tooWide()) {
    setLayout("rows");
    fitTogether(28,true);
    if(tooWide()) {
      setLayout("rows");
      fitTogether(23,false);
    }
  }
  let textOK=fit(wish,20);
  if (!textOK || names.some(over) || (font(wish)<23 && block.dataset.layout==="rows")) {
    setLayout("compact");
    fitTogether(20,false);
    textOK=fit(wish,20);
  }
  if (!amountOK) return "Проверьте номинал.";
  if (!serialOK) return "Сократите номер сертификата.";
  if (names.some(over)) return "Сократите имя или подпись дарителя.";
  if (!textOK) return "Сократите пожелание, чтобы оно целиком поместилось на листе.";
  return "";
}

export function printLayout():Layout {
  const get=(s:string)=>document.querySelector<HTMLElement>(".paper "+s)!;
  return {mode:get(".personal").dataset.layout as Layout["mode"], nameSize:font(get(".recipient")),
    amountSize:font(get(".value")),wishSize:font(get(".wish")),numberSize:font(get(".serial"))};
}

export default function Certificate({gift,onOverflow}:{gift:Gift;onOverflow:(error:string)=>void}) {
  const box=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    const paper=box.current!;
    const scale=()=>paper.style.setProperty("--scale",String(paper.getBoundingClientRect().width/1260));
    const observer=new ResizeObserver(scale);
    observer.observe(paper);
    scale();
    return ()=>observer.disconnect();
  },[]);
  useLayoutEffect(()=>{
    const paper=box.current!;
    let active=true;
    const measure=()=>{if(active) onOverflow(arrange(paper))};
    measure();
    document.fonts.ready.then(measure);
    document.fonts.addEventListener("loadingdone", measure);
    return ()=>{active=false;document.fonts.removeEventListener("loadingdone",measure)};
  },[gift,onOverflow]);
  return <div className="paper" ref={box}><Artwork gift={gift}/></div>;
}
