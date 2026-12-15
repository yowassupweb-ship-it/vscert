// Bundle the same component tree without a server or a second set of form rules.
// Use the webpack already installed by Next.js 15 in the project lockfile.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { resolve, join, extname } from "node:path";
import ts from "typescript";
import compiler from "next/dist/compiled/webpack/webpack.js";

const dir = resolve(".next/offline");
const out = process.argv[2] || "export";
const read = p => readFileSync(p, "utf8");
mkdirSync(dir, {recursive:true});
mkdirSync(out, {recursive:true});
for (const name of ["page.tsx","ArcPicker.tsx","Certificate.tsx","Artwork.tsx","standalone.ts","data.ts"]) {
  const {outputText} = ts.transpileModule(read("app/"+name),{fileName:name,compilerOptions:{
    target:ts.ScriptTarget.ES2020, module:ts.ModuleKind.ESNext, jsx:ts.JsxEmit.ReactJSX
  }});
  writeFileSync(join(dir,name.replace(/\.tsx?$/, ".js")), outputText);
}
writeFileSync(join(dir,"index.js"), `
import React from "react";
import {createRoot} from "react-dom/client";
import Page from "./page";
createRoot(document.getElementById("app")).render(React.createElement(Page));`);
compiler.init();
await new Promise((ok,fail)=>compiler.webpack({
  mode:"production", devtool:false, entry:join(dir,"index.js"),
  module:{rules:[{include:dir,test:/\.js$/,type:"javascript/auto"}]},
  output:{path:dir, filename:"editor.js"}, optimization:{minimize:false}, performance:{hints:false},
}, (error,stats)=>error || stats.hasErrors() ? fail(error || new Error(stats.toString())) : ok()));

const mimes={".png":"image/png",".jpg":"image/jpeg",".svg":"image/svg+xml",".webp":"image/webp",".woff2":"font/woff2"};
const inline=p=>"data:"+mimes[extname(p)]+";base64,"+readFileSync("public"+p).toString("base64");
const css=read("public/certificate.css").replace(/url\("(\/fonts\/[^"]+)"\)/g,(_,p)=>'url("' + inline(p) + '")');
const assets={"/fonts/LICENSE":read("public/fonts/LICENSE")};
for(const p of ["/background/canyon.png","/background/orig.jpg","/logo.svg","/background/aurora.webp","/background/autumn.webp","/background/coast.webp","/background/spring.webp","/decor/emerald.webp","/decor/flowers.webp","/decor/gold.webp","/decor/hearts.webp","/decor/orange.webp","/decor/pink.webp","/decor/red.webp","/decor/stars.webp","/decor/winter.webp"]) assets[p]=inline(p);
for(const dir of ["/patterns", "/patterns/brand"]) {
  for(const name of readdirSync("public"+dir).filter(f=>f.endsWith(".svg"))) {
    const path=dir+"/"+name;
    assets[path]=inline(path);
  }
}
const license=[...new Set(["react","react-dom","scheduler"].map(name=>read("node_modules/"+name+"/LICENSE")))].join("\n");
const js=read(join(dir,"editor.js")).replace(/<\/script/gi,"<\\/script");
const html=`<!DOCTYPE html>
<html lang="ru"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Редактор сертификата А5 · Вокруг света</title>
<style>${read("app/globals.css")}</style>
<style id="artwork">${css}</style>
</head>
<body><div id="app"></div>
<script>
/* ${license} */
globalThis.certificateAssets=${JSON.stringify(assets)};
globalThis.certificateAssets['/certificate.css']=document.getElementById('artwork').textContent;
${js}
</script></body></html>`;
writeFileSync(join(out,"editor-A5.html"),html,"utf8");

const customer = html.replace("globalThis.certificateAssets={", 'globalThis.certificateAssets={"mode":"customer",')
  .replace("Редактор сертификата А5", "Подарочный сертификат А5");
writeFileSync(join(out,"client-A5.html"), customer,"utf8");
