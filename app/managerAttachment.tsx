import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {renderToStaticMarkup} from "react-dom/server";
import Artwork,{type Layout} from "./Artwork";
import {type Gift,themes,decorations,imageMime} from "./data";
import {envelope} from "./standalone";

const bytes=(file:string)=>readFile(join(process.cwd(),"public",file));
const inline=async (file:string,mime:string)=>"data:"+mime+";base64,"+(await bytes(file)).toString("base64");

export async function managerAttachment(gift:Gift,layout:Layout) {
  const [image,logo,styles,license,ornament]=await Promise.all([
    inline(themes[gift.design].src,imageMime(gift.design)),
    inline("logo.svg","image/svg+xml"),bytes("certificate.css"),bytes("fonts/LICENSE"),
    gift.decor==="none" ? undefined : inline(decorations[gift.decor].src,"image/webp")
  ]);
  let css=styles.toString("utf8");
  const fonts=Array.from(css.matchAll(/url\("(\/fonts\/[\w.-]+\.woff2)"\)/g));
  await Promise.all(fonts.map(async ([match,path])=>{
    const url=await inline(path,"font/woff2");
    css=css.replace(match,'url("'+url+'")');
  }));
  const markup=renderToStaticMarkup(<div className="paper">
    <Artwork gift={gift} layout={layout} image={image} logo={logo} ornament={ornament}/>
  </div>);
  return {
    filename:"certificate-A5-"+gift.number.replace(/[^\wа-яё-]+/gi,"-")+".html",
    contentType:"text/html",encoding:"base64",
    content:Buffer.from(envelope(markup,css,license.toString("utf8"))).toString("base64")
  };
}
