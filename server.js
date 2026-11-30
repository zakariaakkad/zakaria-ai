const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT || 8080);
const OLLAMA = new URL(process.env.OLLAMA_URL || "http://127.0.0.1:11434");
if (!["http:", "https:"].includes(OLLAMA.protocol) || OLLAMA.username || OLLAMA.password) {
  throw new Error("OLLAMA_URL must be an HTTP(S) URL without credentials");
}
const maxBody = 2 * 1024 * 1024;
const allowedHosts = new Set([`${HOST}:${PORT}`, `localhost:${PORT}`]);
function json(res, status, data) {
  res.writeHead(status, {"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"});
  res.end(JSON.stringify(data));
}
const server = http.createServer(async (req,res) => {
  if (!allowedHosts.has(req.headers.host)) return json(res,403,{error:"Invalid host"});
  if (req.headers.origin && req.headers.origin !== `http://${req.headers.host}`) {
    return json(res,403,{error:"Invalid origin"});
  }
  res.setHeader("X-Content-Type-Options","nosniff");
  try {
    if (req.method === "GET" && req.url === "/api/models") {
      const r = await fetch(new URL("/api/tags", OLLAMA), {signal:AbortSignal.timeout(15000),redirect:"error"});
      if (!r.ok) return json(res,502,{error:"Ollama model request failed"});
      return json(res,200,await r.json());
    }
    if (req.method === "POST" && req.url === "/api/chat") {
      if (!(req.headers["content-type"] || "").startsWith("application/json")) return json(res,415,{error:"JSON required"});
      let size=0; const chunks=[];
      for await (const chunk of req) {
        size+=chunk.length;
        if(size>maxBody) return json(res,413,{error:"Request too large"});
        chunks.push(chunk);
      }
      let input;
      try {input=JSON.parse(Buffer.concat(chunks).toString("utf8"));} catch {return json(res,400,{error:"Invalid JSON"});}
      if (!input || typeof input.model !== "string" || !Array.isArray(input.messages) || !input.messages.every(m=>m && ["user","assistant","system"].includes(m.role) && typeof m.content==="string")) return json(res,400,{error:"Invalid chat request"});
      const r=await fetch(new URL("/api/chat",OLLAMA),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:input.model,messages:input.messages,stream:false}),signal:AbortSignal.timeout(300000),redirect:"error"});
      if(!r.ok)return json(res,502,{error:"Ollama chat request failed"});
      return json(res,200,await r.json());
    }
    if(req.method==="GET" && (req.url==="/" || req.url.startsWith("/?"))){
      res.writeHead(200,{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"});
      return res.end(fs.readFileSync(path.join(__dirname,"index.html")));
    }
    return json(res,404,{error:"Not found"});
  }catch{return json(res,502,{error:"Request failed; check the local Ollama service"});}
});
server.listen(PORT,HOST,()=>console.log(`Zakaria AI: http://${HOST}:${PORT}`));
