const BASE = '/ferramentas/';
const COOKIE = '__Secure-templarios_adm';
const TTL = 8 * 60 * 60;
const enc = new TextEncoder();
const hex = bytes => Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, '0')).join('');
const b64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const noStore = {'Cache-Control':'private, no-store, max-age=0','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin','X-Frame-Options':'DENY'};
function response(body,status=200,extra={}) { return new Response(body,{status,headers:{...noStore,...extra}}); }
function redirect(path,cookie) { return response(null,303,{Location:path,...(cookie?{'Set-Cookie':cookie}:{})}); }
function cookie(value,age) { return `${COOKIE}=${value}; Path=${BASE}; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict`; }
function login(status=200,message='') { return response(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Acesso ADM | Templários</title><style>*{box-sizing:border-box}body{margin:0;background:#101113;color:#f4f4f4;font:16px system-ui,sans-serif;min-height:100vh;display:grid;place-items:center;padding:20px}main{width:100%;max-width:400px;background:#191b20;border:1px solid #473236;border-top:3px solid #c44343;border-radius:16px;padding:28px}small{color:#d79595;letter-spacing:2px}h1{font-size:28px;margin:12px 0}p{color:#bfc0c5;line-height:1.5}label{display:block;margin-bottom:8px}input,button{width:100%;min-height:48px;border-radius:8px;font:inherit;padding:12px}input{background:#101113;color:white;border:1px solid #666}button{background:#a62d34;color:white;border:1px solid #c44b50;margin-top:14px;font-weight:bold}a{color:#e2a1a1}footer{margin-top:24px;text-align:center;color:#a9a9ad;font-size:13px}.erro{color:#ff9b9b}</style></head><body><main><small>PORTAL TEMPLÁRIOS</small><h1>Central ADM</h1><p>Área reservada para administradores. Informe a senha de acesso.</p>${message?`<p class="erro" role="alert">${message}</p>`:''}<form action="${BASE}entrar" method="post"><label for="senha">Senha</label><input id="senha" name="senha" type="password" inputmode="numeric" autocomplete="current-password" required maxlength="128"><button type="submit">Entrar</button></form><p><a href="/">Voltar ao portal</a></p><footer>HONRE-SE</footer></main></body></html>`,status,{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'"}); }
async function keyFor(env) { return crypto.subtle.importKey('raw',enc.encode(env.ADM_SESSION_SECRET+'\u0000'+env.ADM_PASSWORD),{name:'HMAC',hash:'SHA-256'},false,['sign','verify']); }
async function createSession(key) { const payload=`${Math.floor(Date.now()/1000)+TTL}.${hex(crypto.getRandomValues(new Uint8Array(16)))}`; return payload+'.'+b64(await crypto.subtle.sign('HMAC',key,enc.encode(payload))); }
async function validSession(request,key) { const val=(request.headers.get('Cookie')||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(COOKIE+'='))?.slice(COOKIE.length+1)||''; const m=/^(\d{10,12})\.([0-9a-f]{32})\.([A-Za-z0-9_-]{43})$/.exec(val); if(!m)return false; const now=Math.floor(Date.now()/1000), exp=Number(m[1]); if(exp<=now||exp>now+TTL)return false; try { const sig=Uint8Array.from(atob(m[3].replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0)); return await crypto.subtle.verify('HMAC',key,sig,enc.encode(m[1]+'.'+m[2])); } catch {return false;} }
async function passwordMatches(key,provided,expected) { const sig=await crypto.subtle.sign('HMAC',key,enc.encode(provided)); return crypto.subtle.verify('HMAC',key,sig,enc.encode(expected)); }
export async function onRequest({request,env,next}) {
  const url=new URL(request.url); const path=url.pathname.replace(/\/$/,'');
  if(typeof env.ADM_PASSWORD!=='string'||!env.ADM_PASSWORD||typeof env.ADM_SESSION_SECRET!=='string'||env.ADM_SESSION_SECRET.length<32) return response('Área ADM indisponível: configuração de acesso pendente.',503,{'Content-Type':'text/plain; charset=utf-8'});
  const key=await keyFor(env);
  if(path==='/ferramentas/entrar'||path==='/ferramentas/sair') {
    if(request.method!=='POST') return redirect(BASE);
    if(request.headers.get('Origin')!==url.origin) return response('Origem inválida.',403);
    if(path.endsWith('/sair')) return redirect(BASE,cookie('',0));
    if(!/^application\/x-www-form-urlencoded(?:;|$)/i.test(request.headers.get('Content-Type')||'')) return response('Formato inválido.',415);
    if(Number(request.headers.get('Content-Length')||0)>2048)return response('Solicitação muito grande.',413);
    const raw=await request.text(); if(raw.length>2048)return response('Solicitação muito grande.',413);
    const pass=new URLSearchParams(raw).get('senha')||'';
    if(pass.length>128||!await passwordMatches(key,pass,env.ADM_PASSWORD))return login(401,'Senha incorreta. Tente novamente.');
    return redirect(BASE,cookie(await createSession(key),TTL));
  }
  if(!['GET','HEAD'].includes(request.method))return response('Método não permitido.',405,{Allow:'GET, HEAD'});
  if(!await validSession(request,key)) {
    if(path==='/ferramentas'||path==='/ferramentas/index.html'||path==='/ferramentas/index')return login();
    return response('Acesso restrito. Entre na Central ADM.',401,{'Content-Type':'text/plain; charset=utf-8'});
  }
  const result=await next(); const headers=new Headers(result.headers); for(const [k,v] of Object.entries(noStore))headers.set(k,v); return new Response(result.body,{status:result.status,statusText:result.statusText,headers});
}
