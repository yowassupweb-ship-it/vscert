import {NextRequest, NextResponse} from "next/server";

const privateHeaders = {
  "Cache-Control":"private, no-store, max-age=0",
  "X-Robots-Tag":"noindex, nofollow, noarchive",
};

function challenge() {
  return new NextResponse("Требуется авторизация.", {
    status:401,
    headers:{...privateHeaders,"WWW-Authenticate":'Basic realm="VS Travel", charset="UTF-8"'},
  });
}

export async function middleware(request:NextRequest) {
  const expected=process.env.CERT_AUTH_SHA256?.trim().toLowerCase();
  // Only the local development server may run without a configured password.
  if (!expected && process.env.NODE_ENV==="development" && !process.env.VERCEL)
    return NextResponse.next();
  if (!expected || !/^[0-9a-f]{64}$/.test(expected)) {
    return new NextResponse("Доступ временно закрыт.", {status:503,headers:privateHeaders});
  }
  const auth=request.headers.get("authorization");
  const match=auth?.match(/^Basic +([A-Za-z0-9+/]{1,2048}={0,2})$/i);
  if(!match)return challenge();
  let decoded:string;
  try {decoded=atob(match[1])} catch {return challenge()}
  const bytes=Uint8Array.from(decoded,c=>c.charCodeAt(0));
  const digest=new Uint8Array(await crypto.subtle.digest("SHA-256",bytes));
  let difference=0;
  for(let i=0;i<digest.length;i++) {
    difference |= digest[i] ^ parseInt(expected.slice(i*2,i*2+2),16);
  }
  if(difference!==0)return challenge();

  const headers=new Headers(request.headers);
  headers.delete("authorization");
  const result=NextResponse.next({request:{headers}});
  for(const [key,value] of Object.entries(privateHeaders))result.headers.set(key,value);
  return result;
}

// Include API routes, public artwork and Next.js assets.
export const config={matcher:"/:path*"};
