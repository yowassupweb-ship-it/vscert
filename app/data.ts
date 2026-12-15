// Filled only in the optional single-file offline editor.
export const assets = (globalThis as typeof globalThis & {certificateAssets?: Record<string,string>}).certificateAssets;
export const asset = (path: string) => assets?.[path] || path;
// In dev, let Next watch the SVGs and update the URL in an already open editor.
// The server attachment and self-contained HTML still use the original public paths.
export function previewSrc(src:string):string {
  if(process.env.NODE_ENV==="development" && src.startsWith("/patterns/")) {
    const name=src.slice("/patterns/".length,-4);
    return require(`../public/patterns/${name}.svg`).default.src;
  }
  return src;
}
export const landscapes = {
  canyon: {title:"Каньон",alt:"Бирюзовая река в горах на закате",src:asset("/background/canyon.png")},
  coast: {title:"Морской бриз",alt:"Яхта у солнечного побережья",src:asset("/background/coast.webp")},
  spring: {title:"Весенний рассвет",alt:"Весенний сад и белая церковь у реки",src:asset("/background/spring.webp")},
  elbrus: {title:"Эльбрус",alt:"Снежные вершины Эльбруса",src:asset("/background/orig.jpg")},
  autumn: {title:"Золотая осень",alt:"Осенний лес и лодка у горного озера",src:asset("/background/autumn.webp")},
  aurora: {title:"Северное сияние",alt:"Северное сияние над заснеженным озером",src:asset("/background/aurora.webp")},
};
export const patterns = {
  atlas:{title:"Почтовые марки",alt:"Пёстрый узор с марками о путешествиях",src:asset("/patterns/atlas.svg")},
  sea:{title:"Морская волна",alt:"Чешуйчатый орнамент в оттенках бирюзы",src:asset("/patterns/sea.svg")},
  lemon:{title:"Лимончелло",alt:"Лимоны, цветы и листья на голубом фоне",src:asset("/patterns/lemon.svg")},
  pop:{title:"Конфетти",alt:"Разноцветная абстрактная графика",src:asset("/patterns/pop.svg")},
  bloom:{title:"Ботаника",alt:"Садовые цветы на розовом фоне",src:asset("/patterns/bloom.svg")},
  deco:{title:"Ар-деко",alt:"Тонкие золотые веера на тёмно-синем фоне",src:asset("/patterns/deco.svg")},
  tile:{title:"Азулежу",alt:"Лазурные и синие изразцы",src:asset("/patterns/tile.svg")},
  topo:{title:"Горные тропы",alt:"Золотые линии рельефа и маршрут на зелёном фоне",src:asset("/patterns/topo.svg")},
};
export const brandPatterns = {
  voyage:{title:"Золотое кольцо",alt:"Белокаменный собор с тремя куполами на холме и извилистая тропа",src:asset("/patterns/brand/voyage.svg")},
  dunes:{title:"Куршская коса",alt:"Сосна на песчаной дюне и узкая полоска берега у Балтийского моря",src:asset("/patterns/brand/dunes.svg")},
  regatta:{title:"Алые паруса",alt:"Парусник на Неве между пролётами разведённого моста",src:asset("/patterns/brand/regatta.svg")},
  town:{title:"Калининград",alt:"Белый маяк Рыбной деревни и фахверковые дома на берегу Преголи",src:asset("/patterns/brand/town.svg")},
  murmansk:{title:"Мурманск",alt:"Ледокол среди льдин под северным сиянием",src:asset("/patterns/brand/murmansk.svg")},
  baikal:{title:"Байкал",alt:"Два выступа скалы Шаманки на острове Ольхон и их отражение в озере",src:asset("/patterns/brand/baikal.svg")},
  gzhel:{title:"Гжель",alt:"Розы и плавные мазки гжельской росписи в оранжево-красных тонах на белом",src:asset("/patterns/brand/gzhel.svg")},
  folk:{title:"Хохлома",alt:"Кисти красной рябины и изогнутые листья хохломской росписи",src:asset("/patterns/brand/folk.svg")},
  lace:{title:"Вологодское кружево",alt:"Ажурный цветок из оранжевой кружевной ленты на белом фоне",src:asset("/patterns/brand/lace.svg")},
  torzhok:{title:"Золотошвеи",alt:"Оранжевая птица и цветы на белом фоне по мотивам золотного шитья Торжка",src:asset("/patterns/brand/torzhok.svg")},
};
export const themes = {...landscapes,...patterns,...brandPatterns};
export function collectionOf(d:Design) {
  if(Object.hasOwn(brandPatterns,d))return "brand";
  if(Object.hasOwn(patterns,d))return "pattern";
  return "design";
}
export const isPattern=(d:Design)=>collectionOf(d)!=="design";
export const imageMime=(d:Design)=>isPattern(d)?"image/svg+xml":d==="canyon"?"image/png":d==="elbrus"?"image/jpeg":"image/webp";
export const decorations = {
  none:{title:"Без декора",src:""},
  flowers:{title:"Букет",src:asset("/decor/flowers.webp")},
  gold:{title:"Золотой бант",src:asset("/decor/gold.webp")},
  hearts:{title:"Сердца",src:asset("/decor/hearts.webp")},
  red:{title:"Алый бант",src:asset("/decor/red.webp")},
  emerald:{title:"Изумрудный бант",src:asset("/decor/emerald.webp")},
  pink:{title:"Нежный бант",src:asset("/decor/pink.webp")},
  stars:{title:"Звёзды",src:asset("/decor/stars.webp")},
  orange:{title:"Апельсин",src:asset("/decor/orange.webp")},
  winter:{title:"Новый год",src:asset("/decor/winter.webp")},
};
export const ribbons = {
  none:{title:"Без ленты",swatch:""},
  ice:{title:"Серебро",swatch:"#777f91 #f6f7ff #c0cbdf"},
  blue:{title:"Сапфир",swatch:"#092459 #5c90ed #2255bb"},
  pine:{title:"Изумруд",swatch:"#003538 #4da69d #04616b"},
  red:{title:"Алый шёлк",swatch:"#810021 #ff4150 #d70b26"},
  gold:{title:"Шампань",swatch:"#8f541a #ffeeb1 #d9a451"},
  rose:{title:"Пудровая роза",swatch:"#b36b70 #ffebe9 #f1b3b0"},
  coral:{title:"Мандарин",swatch:"#b6380d #ffb057 #ff732d"},
  violet:{title:"Сирень",swatch:"#563472 #d9beff #9a6fca"},
};
export type Design=keyof typeof themes;
export type Decor=keyof typeof decorations;
export type Ribbon=keyof typeof ribbons;
export type Wrapping={design:Design;decor:Decor;ribbon:Ribbon;corner:"top"|"bottom"};
export const clean:Wrapping={design:"canyon",decor:"none",ribbon:"none",corner:"bottom"};
export const initial:Wrapping={...clean,design:"atlas",decor:"red",ribbon:"red"};
export function silk(key:Ribbon) {
  if(key==="none")return "none";
  const [low,high,mid]=ribbons[key].swatch.split(" ");
  return "linear-gradient(180deg,"+low+" 0%,"+high+" 3%,"+mid+" 6%,transparent 14%,transparent 83%,"+low+" 93%,"+high+" 97%,"+low+" 100%),linear-gradient(105deg,"+low+" 7%,"+mid+" 25%,"+high+" 36%,"+mid+" 43%,"+low+" 51%,"+mid+" 62%,"+high+" 74%,"+mid+" 83%,"+low+" 96%)";
}
export const accents:Record<Design,Decor[]>={
 voyage:["red","orange","gold"],
 dunes:["gold","orange","red"],
 regatta:["orange","gold","red"],
 town:["red","gold","flowers"],
 murmansk:["winter","gold","red"],
 baikal:["orange","gold","red"],
 gzhel:["flowers","orange","red"],
 folk:["flowers","red","gold"],
 lace:["gold","red","winter"],
 torzhok:["gold","red","orange"],
 atlas:["red","gold","orange","emerald"],
 sea:["gold","orange","stars","emerald"],
 lemon:["flowers","gold","orange","emerald"],
 pop:["hearts","pink","stars","red"],
 bloom:["hearts","flowers","pink","red"],
 deco:["gold","stars","red","winter"],
 tile:["gold","orange","flowers","stars"],
 topo:["gold","emerald","stars","orange"],
 canyon:["red","gold","orange","emerald","stars"],
 elbrus:["red","emerald","winter","stars","gold"],
 coast:["orange","gold","red","flowers","hearts"],
 spring:["flowers","pink","hearts","gold","red"],
 autumn:["gold","orange","emerald","flowers","red"],
 aurora:["winter","gold","stars","emerald","pink"],
};
const matches:Record<Decor,Ribbon[]>={
 red:["red","gold"], emerald:["pine","gold"], pink:["rose","ice"], gold:["gold","red","blue"],
 orange:["coral","gold"], winter:["red","pine","gold"], stars:["blue","gold","none"],
 flowers:["rose","gold","none"], hearts:["red","none","rose"], none:["none"],
};
export function surprise(current:Wrapping):Wrapping {
  const pick=<T,>(xs:T[])=>xs[Math.floor(Math.random()*xs.length)];
  const design=pick((Object.keys(themes) as Design[]).filter(key=>key!==current.design));
  const decor=pick(accents[design].filter(key=>key!==current.decor));
  const corner=design==="autumn" || design==="aurora" ? "top" : "bottom";
  return {design,decor,corner,ribbon:pick(matches[decor])};
}

export type Gift = Wrapping & {
  recipient: string;
  giver: string;
  amount: string;
  wish: string;
  number: string;
  issued: string;
};

export const sample: Gift = {
  recipient: "Ларисе",
  giver: "От друзей",
  amount: "30000",
  wish: "Пусть каждая поездка\nоткрывает новое любимое место.",
  number: "0001",
  issued: "2026-10-31",
  ...initial,
};

export function validIssued(iso: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || iso < "0001-01-01" || iso >= "9999") return false;
  const time = Date.parse(iso);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === iso;
}

// Срок действия из исходного сервиса. Для 29 февраля — 28 февраля следующего года.
export function plusYear(iso: string) {
  return validIssued(iso)
    ? String(Number(iso.slice(0, 4)) + 1).padStart(4, "0") + (iso.endsWith("-02-29") ? "-02-28" : iso.slice(4))
    : "";
}

export const printDate = (iso: string) => iso ? iso.split("-").reverse().join(".") : "—";

export const WISH_LIMIT=180;
const segments=typeof Intl.Segmenter==="function"?new Intl.Segmenter("ru",{granularity:"grapheme"}):null;
export function letters(text:string) {
  return segments?Array.from(segments.segment(text),x=>x.segment):Array.from(text);
}

export function checkGift(g: Gift) {
  if (!g.recipient.trim()) return "Укажите, кому предназначен сертификат.";
  if (!g.giver.trim()) return "Укажите, от кого подарок.";
  if (!/^\d+$/.test(g.amount) || +g.amount < 1 || +g.amount > 10000000) return "Укажите сумму от 1 до 10 000 000 ₽ в целых рублях.";
  if (letters(g.wish).length>WISH_LIMIT) return "Сократите пожелание до "+WISH_LIMIT+" символов.";
  if (!g.wish.trim()) return "Добавьте пожелание.";
  if (!g.number.trim()) return "Укажите номер сертификата.";
  if (!validIssued(g.issued)) return "Проверьте дату выдачи.";
  return "";
}
