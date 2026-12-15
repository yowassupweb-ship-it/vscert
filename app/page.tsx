"use client";

import {useEffect, useState, useRef, type FormEvent} from "react";
import {type Gift, sample, letters, WISH_LIMIT, surprise, checkGift, printDate, plusYear, assets, themes, type Wrapping} from "./data";
import ArcPicker, {Glyph} from "./ArcPicker";
import Certificate, {printLayout} from "./Certificate";
import {saveHTML} from "./standalone";

const icons = {
  edit: <path d="M12 20h9M4 16 16.8 3.2a2.83 2.83 0 0 1 4 4L8 20l-5 1zM14 6l4 4"/>,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>,
  print: <><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6zM17.5 11.6h.01"/></>,
  done: <path d="m4 12 5 5L20 6"/>,
  close: <path d="m6 6 12 12M6 18 18 6"/>,
};
function Icon({name}:{name:keyof typeof icons}) {
  return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}

const preview=assets?.mode==="customer" || (!assets && process.env.NEXT_PUBLIC_REQUESTS_ENABLED!=="1");
const standaloneEditor=!!assets && !preview;

export default function Page() {
  const [offlineEditor,setOfflineEditor]=useState(standaloneEditor);
  const [gift, setGift] = useState<Gift>(sample);
  const [cropped,setCropped]=useState(false);
  const wishLength=letters(gift.wish).length;
  const [editing, setEditing] = useState(!standaloneEditor);
  useEffect(()=>{
    const params=new URLSearchParams(location.search);
    const design=params.get("design");
    if(design && Object.hasOwn(themes,design))setGift(item=>({...item,design:design as Gift["design"]}));
    if(!assets && params.get("editor")==="1"){
      setOfflineEditor(true);
      setEditing(false);
    }
  },[]);
  const [contacts,setContacts] = useState(false);
  const [submitted,setSubmitted] = useState("");
  const request = useRef("");
  const pending = useRef(false);
  const panel = useRef<HTMLElement>(null);
  function atCheckout(open:boolean) {
    setContacts(open);
    setEditing(true);
    requestAnimationFrame(()=>{
      if (!panel.current) return;
      panel.current.scrollTop=0;
      if (window.innerWidth<=900) panel.current.scrollIntoView({block:"start"});
    });
  }
  const [overflow, setOverflow] = useState("");
  const [exportError,setExportError] = useState("");
  const [busy, setBusy] = useState(false);
  const [sending,setSending] = useState(false);
  const [message,setMessage] = useState("");
  const error = checkGift(gift) || overflow;

  useEffect(() => {
    const escape = (e:KeyboardEvent) => {if (e.key==="Escape" && !pending.current) setEditing(false)};
    window.addEventListener("keydown",escape);
    return () => window.removeEventListener("keydown",escape);
  },[]);

  const [past,setPast]=useState<Wrapping[]>([]);
  const [future,setFuture]=useState<Wrapping[]>([]);
  const wrapping:Wrapping={design:gift.design,decor:gift.decor,ribbon:gift.ribbon,corner:gift.corner};
  const locked=sending || !!submitted || busy;
  const showPicker=!contacts && (offlineEditor || editing);
  function wrapGift(next:Wrapping, direction:"undo"|"redo"|"change"="change") {
    if (pending.current || submitted || busy) return;
    if(direction==="undo") {
      setPast(items=>items.slice(0,-1));
      setFuture(items=>[...items,wrapping]);
    } else {
      setPast(items=>[...items.slice(-29),wrapping]);
      setFuture(items=>direction==="redo"?items.slice(0,-1):[]);
    }
    request.current="";
    setExportError("");
    setMessage("");
    setGift(item=>({...item,...next}));
  }

  function update<K extends keyof Gift>(key:K, value: Gift[K]) {
    if (pending.current || submitted) return;
    request.current="";
    setGift(g => ({...g, [key]:value}));
    setExportError("");
    setMessage("");
  }

  async function exportFile(print: boolean) {
    setBusy(true);
    setExportError("");
    try {
      await document.fonts.ready;
      await Promise.all(Array.from(document.querySelectorAll<HTMLImageElement>(".sheet img"), img => img.decode()));
      if (document.querySelector(".invalid")) return;
      if (print) window.print();
      else await saveHTML(gift.number);
    } catch {
      setExportError("Не удалось подготовить лист. Проверьте соединение с локальным сервером.");
    } finally {setBusy(false)}
  }

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (preview || pending.current || submitted || error) return;
    const contacts=Object.fromEntries(new FormData(event.currentTarget));
    if (String(contacts.senderPhone).replace(/\D/g,"").length<10) {
      setMessage("Укажите телефон с кодом города или оператора.");return;
    }
    pending.current=true;
    setMessage("");
    setSending(true);
    try {
      await document.fonts.ready;
      if(document.querySelector(".invalid")) return;
      request.current ||= crypto.randomUUID();
      const result = await fetch("/api/requests", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({...gift,amount:Number(gift.amount),...contacts,requestId:request.current,layout:printLayout()}),
      });
      const data = await result.json();
      if(result.ok && data.ok) setSubmitted(data.id);
      else setMessage(data.error || "Не удалось отправить заявку.");
    } catch {setMessage("Не удалось связаться с сервером. Проверьте соединение.")}
    finally {pending.current=false;setSending(false)}
  }

  return (
    <main className={`studio${showPicker?" styling":""}${offlineEditor?"":" customer"}${editing ? " editing" : ""}${error ? " invalid" : ""}`}>
      <div className="viewer">
        <header className="tools">
          {showPicker ? <div className="mix">
            <button type="button" disabled={locked || !past.length} className="history" aria-label="Отменить оформление" title="Отменить" onClick={()=>wrapGift(past[past.length-1],"undo")}><Glyph name="back"/></button>
            <button type="button" disabled={locked || !future.length} className="history" aria-label="Повторить оформление" title="Повторить" onClick={()=>wrapGift(future[future.length-1],"redo")}><Glyph name="next"/></button>
            <button type="button" className="shuffle" disabled={locked} onClick={()=>wrapGift(surprise(wrapping))} title="Случайное сочетание" aria-label="Случайное сочетание"><Glyph name="random"/><span>Случайно</span></button>
          </div> : <span className="shape">А5 · 210 × 148 мм</span>}
          <div className="commands">
            {!offlineEditor && !editing && <button className="primary" type="button" onClick={()=>setEditing(true)}>{submitted?"Заявка":contacts?"Оформление":"Изменить"}</button>}
            {!offlineEditor && editing && <button className="quiet" type="button" onClick={()=>setEditing(false)} disabled={sending}><Glyph name="eye"/>Предпросмотр</button>}
            {offlineEditor && <>
            <button type="button" aria-expanded={editing} aria-controls="editor" className="quiet" onClick={()=>setEditing(v=>!v)}>
              <Icon name={editing?"done":"edit"}/>{editing?"Готово":"Изменить"}
            </button>
            <button type="button" disabled={!!error || busy} className="quiet download" onClick={()=>exportFile(false)} aria-label="Скачать HTML" title="Скачать автономный HTML">
              <Icon name="download"/><span>HTML</span>
            </button>
            <button type="button" className="primary" disabled={!!error || busy} onClick={()=>exportFile(true)} aria-label="Печать или сохранение в PDF">
              <Icon name="print"/><span>Печать / PDF</span>
            </button>
            </>}
          </div>
        </header>
        <Certificate gift={gift} onOverflow={setOverflow}/>
        {(error || exportError) && <div className="caption"><span className="problem" role="alert">{error || exportError}</span></div>}
        {showPicker && <ArcPicker value={wrapping} change={wrapGift} disabled={locked}/>}
      </div>
      <aside ref={panel} className="editor" hidden={!editing} id="editor" aria-label="Редактор">
        <div className="editor-title"><h2>{submitted?"Заявка принята":contacts?"Ваши контакты":"Данные сертификата"}</h2>
          <button type="button" disabled={sending} aria-label="Закрыть редактор" onClick={()=>setEditing(false)}><Icon name="close"/></button>
        </div>
        <div className="fields" hidden={contacts}>
          <div className={offlineEditor?"pair":""}>
            <label>Номинал, ₽<input type="text" inputMode="numeric" id="amount" value={gift.amount} maxLength={10} onChange={e=>update("amount",e.target.value.replace(/\s/g,""))}/></label>
            {offlineEditor && <label>Номер<input id="number" maxLength={18} value={gift.number} onChange={e=>update("number",e.target.value)}/></label>}
          </div>
          <label>Кому<input id="recipient" maxLength={60} value={gift.recipient} onChange={e=>update("recipient",e.target.value)}/></label>
          <label>От кого<input id="giver" maxLength={60} value={gift.giver} onChange={e=>update("giver",e.target.value)}/></label>
          <div className="wish-field">
            <div className="wish-title"><label htmlFor="wish">Пожелание</label>
              <span id="wish-count" className={wishLength===WISH_LIMIT?"at-limit":""}>{wishLength} / {WISH_LIMIT}</span>
            </div>
            <textarea id="wish" rows={3} value={gift.wish} aria-describedby="wish-count wish-hint"
              onChange={e=>{
                const field=e.currentTarget, chars=letters(field.value);
                const excess=chars.length-WISH_LIMIT;
                setCropped(excess>0);
                if(excess<=0){ update("wish",field.value);return }
                // Trim the inserted part, preserving any text after the caret.
                const end=letters(field.value.slice(0,field.selectionStart)).length;
                chars.splice(Math.max(0,end-excess),excess);
                const next=chars.join("");
                const at=chars.slice(0,Math.max(0,end-excess)).join("").length;
                update("wish",next);
                requestAnimationFrame(()=>{if(field.value===next)field.setSelectionRange(at,at)});
              }}/>
            <small id="wish-hint" role="status">{cropped?"Достигнут лимит. Часть текста не вошла в пожелание.":""}</small>
          </div>
          {offlineEditor && <div className="pair">
            <label>Дата выдачи<input type="date" id="issued" min="0001-01-01" max="9998-12-31" value={gift.issued} onChange={e=>update("issued",e.target.value)}/></label>
            <label>Действителен до<input id="expires" readOnly value={printDate(plusYear(gift.issued))}/></label>
          </div>}
          <small>Срок действия — один год с даты выдачи.</small>
          {error && <span className="problem">{error}</span>}
          <button type="button" className="primary" onClick={()=>offlineEditor?setEditing(false):atCheckout(true)} disabled={!!error}>{offlineEditor?"Готово":"Перейти к оформлению"}</button>
        </div>
        {!offlineEditor && <form onSubmit={submit} hidden={!contacts || !!submitted} className="fields" onChange={()=>{request.current="";setMessage("")}}>
          <small>{preview?"Предпросмотр клиентской формы. Отправка заявок пока отключена.":"Менеджер получит готовый сертификат и свяжется с вами. Контакты на сертификате не печатаются."}</small>
          <label>Ваше имя<input name="senderName" disabled={sending} autoComplete="name" required maxLength={100}/></label>
          <label>Телефон<input type="tel" name="senderPhone" disabled={sending} autoComplete="tel" required maxLength={30} minLength={10}/></label>
          <label>Эл. почта<input type="email" name="senderEmail" disabled={sending} autoComplete="email" required maxLength={120}/></label>
          {message && <small className="problem" role="alert">{message}</small>}
          <button className="primary" type="submit" disabled={preview || !!error || sending}>{sending?"Отправляем…":"Создать и отправить"}</button>
          <button type="button" disabled={sending} onClick={()=>atCheckout(false)}>Вернуться к макету</button>
        </form>}
        {submitted && <div className="fields" role="status"><p>Заявка принята. Менеджер свяжется с вами.</p>
         <button className="quiet" type="button" onClick={()=>window.location.reload()}>Создать ещё один</button>
        </div>}
      </aside>
    </main>
  );
}
