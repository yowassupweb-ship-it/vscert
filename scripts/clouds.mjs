import fs from 'node:fs';
const path='public/certificate.css';
const src=fs.readFileSync("public/cloud-alone-white.svg");
const data="data:image/svg+xml;base64,"+src.toString('base64');
const css=fs.readFileSync(path,'utf8').split("/* Embedded clouds */")[0].trimEnd();
fs.writeFileSync(path,css+'\n/* Embedded clouds */\n.sheet { --cloud:url("'+data+'") }\n');
