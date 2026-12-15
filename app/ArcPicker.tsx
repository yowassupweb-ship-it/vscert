import {useLayoutEffect,useRef,useState,type CSSProperties,type PointerEvent,type KeyboardEvent} from "react";
import {patterns,brandPatterns,landscapes,collectionOf,decorations,ribbons,silk,previewSrc,type Wrapping,type Ribbon} from "./data";

const tabs={decor:"Декор",ribbon:"Ленты",design:"Пейзажи",pattern:"Паттерны",brand:"Фирменные"};
type Tab=keyof typeof tabs;
const sets={decor:decorations,ribbon:ribbons,design:landscapes,pattern:patterns,brand:brandPatterns};
const isBackground=(tab:Tab)=>tab!=="decor" && tab!=="ribbon";
const icons={
  back:<path d="m9 5-6 6 6 6M3 11h10a7 7 0 0 1 7 7"/>,
  next:<path d="m15 5 6 6-6 6m6-6H11a7 7 0 0 0-7 7"/>,
  random:<><path d="M3 6h2c5.8 0 7.3 12 13 12h3m-3-3 3 3-3 3M3 18h2c2.4 0 3.8-2 5-3.5M14 9c1.2-2 2.4-3 4-3h3m-3-3 3 3-3 3"/></>,
  eye:<><path d="M2 12s3.7-7 10-7 10 7 10 7-3.7 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3.1"/></>,
  flip:<><path d="M4 12h16M8 3h8v5H8zM8 16h8v5H8z"/></>,
  remove:<><circle cx="12" cy="12" r="9"/><path d="m5.7 18.3 12.6-12.6"/></>,
  left:<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>,right:<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>,
  decor:<><path d="M10 10C7 3 2 3 2 8c0 3.5 3.5 4 8 4m4-2c3-7 8-7 8-2 0 3.5-3.5 4-8 4M10 13l-6 6 4-.3 1 2.3 3-7 3 7 1-2.3 4 .3-6-6"/><rect x="10" y="9" width="4" height="5" rx="1.5"/></>,
  ribbon:<><path d="M8 3h8v18l-4-3-4 3V3ZM8 7h8"/></>,
  pattern:<path d="m12 2 4 4-4 4-4-4zM6 8l4 4-4 4-4-4zm12 0 4 4-4 4-4-4zm-6 6 4 4-4 4-4-4z"/>,
  brand:<><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.5 12h19M4.6 6.1Q12 10 19.4 6.1M4.6 17.9Q12 14 19.4 17.9"/></>,
  design:<><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m3.5 17 4.5-4 4 3 4.5-6 4.5 5"/></>,
};
export function Glyph({name}:{name:keyof typeof icons}) {
  return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}

const wrap=(n:number,total:number)=>((n%total)+total)%total;
const nearest=(distance:number,n:number)=>wrap(distance+n/2,n)-n/2;
type Props={value:Wrapping; change:(value:Wrapping)=>void; disabled:boolean};
type Drag={x:number;step:number;index:number;id:number;distance:number};

function Track({tab,value,change,disabled}:Props & {tab:Tab}) {
  const options=Object.entries(sets[tab]) as [string,{title:string;src:string}|{title:string;swatch:string}][];
  const count=options.length;
  const background=isBackground(tab);
  const field=background?"design":tab;
  const selected=options.findIndex(([id])=>id===value[field]);
  const [pose,setPose]=useState(selected);
  const position=useRef(selected), target=useRef(selected), frame=useRef(0);
  const gesture=useRef<Drag|null>(null);
  const [dragging,setDragging]=useState(false);
  const suppressClick=useRef(false);
  const wheel=useRef(0), lastWheel=useRef(0), lastTurn=useRef(0);
  const stage=useRef<HTMLDivElement>(null);

  // The entire track moves by one continuous angle. A tile wraps only after
  // fading beyond the edge. Its DOM node is stable, including across zero.
  function moveTo(end:number) {
    cancelAnimationFrame(frame.current);
    const start=position.current;
    target.current=end;
    function put(v:number){position.current=v;setPose(v)}
    if(Math.abs(end-start)<.001 || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      put(end);return;
    }
    const duration=Math.min(610,325+Math.abs(end-start)*105);
    const since=performance.now();
    function tick(now:number) {
      const t=Math.max(0,Math.min(1,(now-since)/duration));
      put(t===1?end:start+(end-start)*(1-(1-t)**3));
      if(t<1)frame.current=requestAnimationFrame(tick);
    }
    frame.current=requestAnimationFrame(tick);
  }
  useLayoutEffect(()=>()=>cancelAnimationFrame(frame.current),[]);
  useLayoutEffect(()=>{
    // Undo, redo and random selection can originate outside the track.
    if(wrap(target.current,count)!==selected)
      moveTo(position.current+nearest(selected-position.current,count));
  },[selected,count]);

  function select(index:number) {
    if(disabled)return;
    const goal=Math.round(index);
    const i=wrap(goal,count);
    moveTo(goal);
    if(i!==selected)change({...value,[field]:options[i][0]});
  }
  function step(n:number){select(target.current+n)}
  function down(e:PointerEvent<HTMLDivElement>) {
    if(disabled || !e.isPrimary || e.button!==0)return;
    const width=e.currentTarget.clientWidth;
    suppressClick.current=false;
    gesture.current={x:e.clientX,step:width*(width<=550 ? .18 : background ? .175 : .125),index:position.current,id:e.pointerId,distance:0};
  }
  function move(e:PointerEvent<HTMLDivElement>) {
    const g=gesture.current;
    if(!g || g.id!==e.pointerId || !e.buttons)return;
    const dx=e.clientX-g.x;
    if(!suppressClick.current) {
      if(Math.abs(dx)<5)return;
      e.currentTarget.setPointerCapture(e.pointerId);
      cancelAnimationFrame(frame.current);
      g.index=position.current;
      suppressClick.current=true;
      setDragging(true);
    }
    g.distance=-dx/g.step;
    position.current=g.index+g.distance;
    setPose(position.current);
  }
  function release(e:PointerEvent<HTMLDivElement>) {
    const g=gesture.current;
    if(!g || g.id!==e.pointerId || (e.type==="lostpointercapture" && e.target!==e.currentTarget))return;
    gesture.current=null;
    if(!suppressClick.current)return;
    setDragging(false);
    if(e.type==="pointerup") {
      const bias=Math.abs(g.distance)>.26 ? .22*Math.sign(g.distance):0;
      select(position.current+bias);
    }else moveTo(target.current);
  }
  function onKey(e:KeyboardEvent<HTMLDivElement>) {
    const keys:Record<string,number>={ArrowRight:1,ArrowLeft:-1,Home:nearest(-selected,count),End:nearest(count-1-selected,count)};
    if(Object.prototype.hasOwnProperty.call(keys,e.key)){e.preventDefault();step(keys[e.key]);}
  }
  useLayoutEffect(()=>{
    const node=stage.current!;
    function turn(e:WheelEvent) {
      const axis=e.deltaX || (e.shiftKey?e.deltaY:0);
      if(!axis || (!e.shiftKey && Math.abs(axis)<Math.abs(e.deltaY)))return;
      if(e.cancelable)e.preventDefault();
      const now=Date.now();
      if(now-lastWheel.current>165 || wheel.current*axis<0)wheel.current=0;
      lastWheel.current=now;
      if(now-lastTurn.current<210)return;
      wheel.current+=axis*(e.deltaMode===1?16:e.deltaMode===2?300:1);
      if(Math.abs(wheel.current)>28){step(Math.sign(wheel.current));lastTurn.current=now;wheel.current=0}
    }
    node.addEventListener("wheel",turn,{passive:false});
    return ()=>node.removeEventListener("wheel",turn);
  },[selected,value,disabled]);
  const highlighted=wrap(Math.round(pose),count);
  return (
    <div className={`arc-frame ${background?"places":""}`}>
      <button className="arc-control prev" type="button" disabled={disabled} aria-label="Предыдущий вариант" onClick={()=>step(-1)}><Glyph name="left"/></button>
      <div ref={stage} className={`arc-stage${dragging?" dragging":""}`} role="listbox" aria-label={tabs[tab]} aria-orientation="horizontal"
        aria-activedescendant={`choice-${tab}-${selected}`} tabIndex={disabled?-1:0}
        onKeyDown={onKey} onPointerDown={down} onPointerMove={move}
        onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}>
        <div className="arc-surface" aria-hidden="true" style={{
          "--spin":(-pose*(background?13.5:9.6))+"deg","--touch-spin":(-pose*14)+"deg",
        } as CSSProperties}/>
        {options.map(([id,choice],index)=>{
          const d=nearest(index-pose,count), abs=Math.abs(d);
          const a=d*(background?13.5:9.6)*Math.PI/180;
          const mobile=d*14*Math.PI/180;
          const fade=(extent:number)=>Math.max(0,Math.min(1,(extent+.88-abs)/.8));
          const style={
            "--x":75*Math.sin(a)+"cqw","--y":75*(1-Math.cos(a))+"cqw",
            "--mx":74*Math.sin(mobile)+"cqw","--my":74*(1-Math.cos(mobile))+"cqw",
            "--t":(d*5.5)+"deg","--size":1-.17*Math.min(1,abs)-.035*Math.max(0,abs-1),
            "--alpha":fade(background?2:3),"--ma":fade(2),
            "--visible":abs<(background?2.88:3.88)?"visible":"hidden",
            "--mv":abs<2.88?"visible":"hidden",
          } as CSSProperties;
          return <button type="button" role="option" key={id}
            tabIndex={-1} aria-selected={index===selected} title={choice.title} aria-label={choice.title}
            id={`choice-${tab}-${index}`} aria-posinset={index+1} aria-setsize={count}
            className="arc-item" style={style} disabled={disabled}
            onClick={e=>{if(e.detail && suppressClick.current)return;select(pose+d)}}>
            {id==="none"?<Glyph name="remove"/>:"src" in choice?
              <img src={previewSrc(choice.src)} alt="" draggable={false}/>:
              <span className="swatch" style={{backgroundImage:silk(id as Ribbon)}}/>}
          </button>
        })}
      </div>
      <div className="arc-name" aria-live="polite" aria-atomic="true">{options[highlighted][1].title}</div>
      <button className="arc-control next" type="button" disabled={disabled} aria-label="Следующий вариант" onClick={()=>step(1)}><Glyph name="right"/></button>
    </div>
  );
}

export default function ArcPicker(props:Props) {
  const [category,setTab]=useState<Tab>("pattern");
  const {value,change,disabled}=props;
  const background=collectionOf(value.design);
  const tab=isBackground(category)?background:category;
  const last=useRef<Record<ReturnType<typeof collectionOf>,Wrapping["design"]>>({pattern:"atlas",design:"canyon",brand:"voyage"});
  useLayoutEffect(()=>{last.current[background]=value.design},[background,value.design]);
  function open(id:Tab) {
    if(isBackground(id) && background!==id)
      change({...value,design:last.current[id]});
    setTab(id);
  }
  const bare=value.decor==="none" && value.ribbon==="none";
  const label=value.corner==="bottom"?"Перенести наверх":"Перенести вниз";
  return <section className="arc-picker" aria-label="Оформление сертификата">
    <div className="arc-actions">
      <button type="button" className="arc-action clear" aria-label="Убрать декор и ленту" title="Убрать декор и ленту"
        disabled={disabled || bare} onClick={()=>change({...value,decor:"none",ribbon:"none"})}>
        <Glyph name="remove"/><span>Без украшений</span>
      </button>
      <div className="arc-tabs" role="group" aria-label="Что изменить">
        {(Object.keys(tabs) as Tab[]).map(id=><button type="button" key={id} disabled={disabled}
          aria-pressed={tab===id} aria-label={tabs[id]} title={tabs[id]} onClick={()=>open(id)}><Glyph name={id}/><span>{tabs[id]}</span></button>)}
      </div>
      <button className="arc-action corner" type="button" aria-label={label} title={label} disabled={disabled || bare}
        onClick={()=>change({...value,corner:value.corner==="bottom"?"top":"bottom"})}>
        <Glyph name="flip"/><span>Сменить угол</span>
      </button>
    </div>
    <Track key={tab} tab={tab} {...props}/>
  </section>;
}
