import type {NextApiRequest,NextApiResponse} from "next";
import {randomUUID} from "node:crypto";
import {checkGift,plusYear,type Gift,decorations,themes,ribbons} from "../../app/data";
import type {Layout} from "../../app/Artwork";
import {managerAttachment} from "../../app/managerAttachment";

export const config={api:{bodyParser:{sizeLimit:"24kb"}}};
function keyOf<T extends object>(table:T,value:unknown,fallback:keyof T):keyof T {
  return typeof value==="string" && Object.prototype.hasOwnProperty.call(table,value) ? value as keyof T : fallback;
}
const field=(v:unknown)=>typeof v==="string"?v.trim():"";
const email=/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
const uuid=/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i;

function printSizes(input:unknown):Layout {
  const values=(input && typeof input==="object"?input:{}) as Record<string,unknown>;
  function size(name:string,min:number,max:number) {
    const n=values[name];
    return typeof n==="number" && Number.isInteger(n) && n>=min && n<=max ? n:max;
  }
  return {
    mode:values.mode==="pair" || values.mode==="compact"?values.mode:"rows",
    nameSize:size("nameSize",20,33),amountSize:size("amountSize",60,80),
    wishSize:size("wishSize",20,28),numberSize:size("numberSize",16,19)
  };
}

export default async function requests(req: NextApiRequest,res: NextApiResponse) {
  const fail=(status:number,error:string)=>res.status(status).json({ok:false,error});
  if (req.method!=="POST") {
    res.setHeader("Allow","POST");
    return fail(405,"Требуется POST.");
  }
  const b:Record<string,unknown>=req.body;
  if (!req.headers["content-type"]?.startsWith("application/json") || !b || typeof b!=="object" || Array.isArray(b))
    return fail(400,"Некорректный запрос.");
  const gift:Gift={
    recipient:field(b.recipient),giver:field(b.giver),number:field(b.number),
    design:keyOf(themes,b.design,"canyon"),decor:keyOf(decorations,b.decor,"none"),
    ribbon:keyOf(ribbons,b.ribbon,"none"),corner:b.corner==="top"?"top":"bottom",
    wish:field(b.wish),
    issued:field(b.issued),amount:typeof b.amount==="number"?String(b.amount):field(b.amount)
  };
  const problem=checkGift(gift);
  if(problem) return fail(400,problem);
  if(gift.recipient.length>60 || gift.giver.length>60 || gift.number.length>18)
    return fail(400,"Сократите текст сертификата.");
  const sender={name:field(b.senderName),phone:field(b.senderPhone),email:field(b.senderEmail)};
  if (!sender.name || sender.name.length>100 || sender.phone.length>30 || sender.phone.replace(/\D/g,"").length<10 ||
    !email.test(sender.email) || sender.email.length>120)
    return fail(400,"Проверьте имя, телефон и электронную почту.");

  const target=process.env.CERT_WEBHOOK_URL;
  const to=process.env.CERT_MANAGER_EMAIL?.trim();
  if (!target || !to || !email.test(to))
    return fail(503,"Приём заявок ещё не подключён. Данные остались в форме.");

  const id=typeof b.requestId==="string" && uuid.test(b.requestId)?b.requestId:randomUUID();
  try {
    const payload={
      id,createdAt:new Date().toISOString(),
      certificate:{...gift,amount:Number(gift.amount),expires:plusYear(gift.issued)},sender,
      to,subject:"Заявка на подарочный сертификат «Вокруг света»",
      text:["Заявка "+id,sender.name,sender.phone,sender.email].join("\n"),
      attachments:[await managerAttachment(gift,printSizes(b.layout))]
    };
    const result=await fetch(target,{
      method:"POST",redirect:"error",signal:AbortSignal.timeout(15000),
      headers:{"Content-Type":"application/json","Idempotency-Key":id,
        ...(process.env.CERT_WEBHOOK_TOKEN ? {Authorization:"Bearer "+process.env.CERT_WEBHOOK_TOKEN}:{})},
      body:JSON.stringify(payload)
    });
    if(!result.ok) throw new Error("Webhook failed");
    if (result.headers.get("content-type")?.includes("application/json") && (await result.json())?.ok===false)
      throw new Error("Webhook declined request");
  } catch {
    return fail(502,"Не удалось передать заявку менеджерам. Данные остались в форме. Попробуйте ещё раз.");
  }
  return res.json({ok:true,id});
}
