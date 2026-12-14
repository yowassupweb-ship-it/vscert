import assert from "node:assert/strict";
import {createHash,randomBytes} from "node:crypto";
import {createServer} from "node:http";
import next from "next";

const credentials="test:"+randomBytes(20).toString("hex");
process.env.NODE_ENV="production";
process.env.CERT_AUTH_SHA256=createHash("sha256").update(credentials).digest("hex");
const app=next({dev:false,hostname:"127.0.0.1"});
await app.prepare();
const server=createServer(app.getRequestHandler());
try {
  await new Promise((ok,fail)=>server.once("error",fail).listen(0,"127.0.0.1",ok));
  const origin="http://127.0.0.1:"+server.address().port;
  const get=(path,auth)=>fetch(origin+path,{
    headers:auth?{authorization:"Basic "+Buffer.from(auth).toString("base64")}:{},
    redirect:"manual"
  });
  const doc=await get("/",credentials);
  assert.equal(doc.status,200);
  const html=await doc.text();
  assert(html.includes("Почтовые марки") && html.includes("wish-count"));
  const chunk=html.match(/src="(\/_next\/static\/chunks\/[^"]+.js)"/)?.[1];
  assert(chunk);
  for(const path of ["/","/?editor=1","/patterns/atlas.svg","/certificate.css",chunk,"/api/requests"]){
    for(const input of ["", "test:wrong"]) {
      const r=await get(path,input);
      assert.equal(r.status,401,path+" must require credentials");
      assert.match(r.headers.get("www-authenticate"),/^Basic /);
      await r.arrayBuffer();
    }
    const ok=await get(path,credentials);
    assert.equal(ok.status,path==="/api/requests"?405:200,path);
    await ok.arrayBuffer();
    console.log("OK",path);
  }
} finally {
  server.closeAllConnections();
  await new Promise(ok=>server.close(ok));
  await app.close();
}
