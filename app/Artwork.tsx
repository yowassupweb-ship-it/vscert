import {type Gift, isPattern, themes, decorations, silk, plusYear, printDate, asset, previewSrc} from "./data";

export type Layout = {
  mode:"pair"|"rows"|"compact";
  nameSize:number;
  amountSize:number;
  wishSize:number;
  numberSize:number;
};

export default function Artwork({gift,layout,image,logo,ornament}:{
  gift:Gift; layout?:Layout; image?:string; logo?:string;ornament?:string;
}) {
  const theme=themes[gift.design];
  const expires=plusYear(gift.issued);
  return (
    <article className={`sheet ${gift.design}${isPattern(gift.design)?" patterned":""}`} aria-label="Подарочный сертификат «Вокруг света»">
      <img className="landscape" src={image || previewSrc(theme.src)} alt={theme.alt} />
      <div className={`wrapping ${gift.corner}`} aria-hidden="true">
        {gift.ribbon!=="none" && <span className="silk" style={{backgroundImage:silk(gift.ribbon)}}/>}
        {gift.decor!=="none" && <img className={`ornament ${gift.decor}`} src={ornament || decorations[gift.decor].src} alt="" key={gift.decor}/>}
      </div>
      <img className="brand" src={logo || asset("/logo.svg")} alt="Вокруг света" />
      <h1>Подарочный сертификат</h1>
      <div className="value" style={{fontSize:layout?.amountSize}}>
        <span>{new Intl.NumberFormat("ru-RU").format(Number(gift.amount)||0)}</span>
        <span className="currency">₽</span>
      </div>
      <div className="journey" aria-hidden="true">
        <svg viewBox="0 0 533 36" xmlns="http://www.w3.org/2000/svg" fill="none">
          <defs><linearGradient id="pin"><stop stopColor="#ff732d"/><stop offset="1" stopColor="#ff532f"/></linearGradient></defs>
          <path d="M13 18H513" stroke="#ff732d" strokeWidth="1.6"/>
          <circle cx="7" cy="18" r="6" stroke="#ff732d" strokeWidth="1.6"/>
          <path d="M522 7a11 11 0 0 0-11 11c0 6 7.7 14.2 10.1 16.4a1.3 1.3 0 0 0 1.8 0C525.3 32.2 533 24 533 18a11 11 0 0 0-11-11Zm0 6.7a4.3 4.3 0 1 1 0 8.6 4.3 4.3 0 0 1 0-8.6Z" fillRule="evenodd" fill="url(#pin)"/>
        </svg>
      </div>
      <div className="personal" data-layout={layout?.mode || "pair"}>
        <section><span>Кому</span><strong className="recipient" style={{fontSize:layout?.nameSize}}>{gift.recipient.trim() || "—"}</strong></section>
        <section><span>От кого</span><strong className="giver" style={{fontSize:layout?.nameSize}}>{gift.giver.trim() || "—"}</strong></section>
      </div>
      <p className="wish" style={{fontSize:layout?.wishSize}}>{gift.wish.trim()}</p>
      <footer className="details">
        <span className="serial" style={{fontSize:layout?.numberSize}}>№ {gift.number.trim() || "—"}</span>
        <a href="https://vs-travel.ru/" target="_blank" rel="noopener noreferrer">vs-travel.ru</a>
        <span className="valid">Действителен до <time dateTime={expires}>{printDate(expires)}</time></span>
      </footer>
    </article>
  );
}
