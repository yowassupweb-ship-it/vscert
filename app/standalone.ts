import { assets } from "./data";

// The recipient's file contains only the sheet and its local resources, never the order form.
async function get(path: string) {
  if (assets?.[path]) return new Response(assets[path]);
  const response = await fetch(path);
  if (!response.ok) throw new Error("Не удалось загрузить " + path);
  return response;
}
async function dataURL(path: string) {
  if (path.startsWith("data:")) return path;
  const blob = await (await get(path)).blob();
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export async function saveHTML(number: string) {
  await document.fonts.ready;
  const paper = document.querySelector<HTMLElement>(".paper")!.cloneNode(true) as HTMLElement;
  paper.removeAttribute("style");
  const [styles, license] = await Promise.all([
    get("/certificate.css").then(r => r.text()),
    get("/fonts/LICENSE").then(r => r.text()),
    ...Array.from(paper.querySelectorAll("img"), async img => {
      img.src = await dataURL(img.getAttribute("src")!);
    }),
  ]);
  let css = styles;
  await Promise.all(Array.from(styles.matchAll(/url\("(\/fonts\/[^"]+)"\)/g), async match => {
    const url = await dataURL(match[1]);
    css = css.replace(match[0], 'url("' + url + '")');
  }));
  const html = envelope(paper.outerHTML,css,license);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([html], {type:"text/html;charset=utf-8"}));
  link.download = "certificate-A5-" + number.replace(/[^a-zа-яё0-9_-]+/gi, "-") + ".html";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}

export function envelope(markup:string,css:string,license:string) {
  const html = `<!DOCTYPE html>
<html lang="ru"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Подарочный сертификат · Вокруг света</title>
<style>
/* ${license} */
${css}
@media screen {
  body{margin:0;display:grid;min-height:100svh;place-items:center;background:#f6f4f2}
  .paper{width:min(100vw,141.89189svh,1260px)}
}
</style></head>
<body>
${markup}
<script>
const page=document.querySelector('.paper');
function resize(){page.style.setProperty('--scale',page.getBoundingClientRect().width/1260)}
resize(); new ResizeObserver(resize).observe(page);
</script>
</body></html>`;
  return html;
}
