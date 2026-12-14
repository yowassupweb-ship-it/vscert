// Run from the project directory after next build. Reuses the same print template as the editor.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, extname } from "node:path";
const text = path => readFileSync(path, "utf8");
const out = process.argv[2] || "export";
const mimes = {".png":"image/png",".jpg":"image/jpeg",".svg":"image/svg+xml",".webp":"image/webp",".woff2":"font/woff2"};
const inline = path => "data:"+mimes[extname(path)]+";base64,"+readFileSync("public"+path).toString("base64");
let paper = text(".next/server/app/index.html").match(/<div class="paper">[\s\S]*?<\/article><\/div>/)[0];
paper = paper.replace(/src="(\/[^"]+)"/g,(_,src) => 'src="' + inline(src) + '"').replaceAll("<!-- -->","");
const css = text("public/certificate.css").replace(/url\("(\/fonts\/[^"]+)"\)/g,(_,path)=>'url("' + inline(path) + '")');
const template = text("app/standalone.ts").split("const html = `")[1].split("`;")[0];
const html = template.replace("${license}",()=>text("public/fonts/LICENSE")).replace("${css}",()=>css).replace("${markup}",()=>paper);
mkdirSync(out,{recursive:true});
writeFileSync(join(out,"certificate-A5.html"),html,"utf8");
