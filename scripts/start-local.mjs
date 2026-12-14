import net from "node:net";
import {spawn} from "node:child_process";

const host="127.0.0.1";
function isFree(port) {
  return new Promise((resolve,reject) => {
    const socket=net.createServer();
    socket.once("error", err => err.code==="EADDRINUSE" ? resolve(false) : reject(err));
    socket.listen(port,host,()=>socket.close(()=>resolve(true)));
  });
}

let port=4173;
while (port<=4190 && !await isFree(port)) port++;
if (port>4190) throw new Error("Порты с 4173 по 4190 заняты.");
const mode="dev";
const url="http://"+host+":"+port+"/";
console.log("Откройте " + url + "  ·  Для остановки нажмите Ctrl+C");
const child=spawn(process.execPath,["node_modules/next/dist/bin/next",mode,"-H",host,"-p",String(port)], {stdio:"inherit"});
child.on("exit",status=>{process.exitCode=status??0});
for(let i=0;i<60 && child.exitCode===null;i++) {
  await new Promise(resolve=>setTimeout(resolve,750));
  try {
    const result=await fetch(url,{signal:AbortSignal.timeout(10000)});
    if (result.ok && (await result.text()).includes("Подарочный сертификат")) {
      if(process.platform==="win32") spawn("explorer.exe",[url],{windowsHide:true,stdio:"ignore"}).unref();
      break;
    }
  } catch { /* Wait for the first Next.js compilation. */ }
}
