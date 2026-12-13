import express from "express";
import { explainWithGemini } from "./lib/gemini.js";
const app=express(); app.disable("x-powered-by"); app.use(express.json({limit:"20kb"}));
const PORT=Number(process.env.PORT||8787), ALLOWED_ORIGIN=process.env.EXTENSION_ORIGIN||"";
app.use((req,res,next)=>{const origin=req.headers.origin;if(origin&&ALLOWED_ORIGIN&&origin!==ALLOWED_ORIGIN)return res.status(403).json({error:"Origin غير مسموح."});if(origin)res.setHeader("Access-Control-Allow-Origin",origin);res.setHeader("Vary","Origin");res.setHeader("Access-Control-Allow-Methods","POST, GET, OPTIONS");res.setHeader("Access-Control-Allow-Headers","Content-Type");if(req.method==="OPTIONS")return res.sendStatus(204);next();});
app.get("/health",(_req,res)=>res.json({ok:true,provider:"gemini",configured:Boolean(process.env.GEMINI_API_KEY)}));
app.post("/api/explain",async(req,res)=>{const q=typeof req.body?.question==="string"?req.body.question.trim():"";if(q.length<3||q.length>12000)return res.status(400).json({error:"نص السؤال غير صالح أو طويل جدًا."});try{return res.json({answer:await explainWithGemini(q)});}catch(e){return res.status(e.status||502).json({error:e.message||"تعذر الاتصال بخدمة Gemini."});}});
app.listen(PORT,"0.0.0.0",()=>console.log(`Kiro AI backend listening on ${PORT}`));
