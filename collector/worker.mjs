const origin = 'https://lstehlik2809.github.io';
const allowed = new Set(['TRUE', 'FALSE', 'UNCERTAIN', 'NOT ANSWERED']);
const tokenURL = 'https://oauth2.googleapis.com/token';
const encode = value => new TextEncoder().encode(value);
const base64 = bytes => btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/, '');
const segment = value => base64(encode(JSON.stringify(value)));

async function authorize(email, pem) {
  const iat = Math.floor(Date.now()/1000);
  const claims = {iss:email, scope:'https://www.googleapis.com/auth/spreadsheets', aud:tokenURL, iat, exp:iat+300};
  const data = segment({alg:'RS256',typ:'JWT'}) + '.' + segment(claims);
  const der = Uint8Array.from(atob(pem.replace(/-----[^-]+-----|\s/g,'')), c=>c.charCodeAt(0));
  const key = await crypto.subtle.importKey('pkcs8',der,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['sign']);
  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5',key,encode(data));
  const response = await fetch(tokenURL, {
    method:'POST', redirect:'manual',
    body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion:data+'.'+base64(new Uint8Array(signature))})
  });
  const result = await response.json();
  if (!response.ok || !result.access_token) throw new Error('Authorization failed');
  return {Authorization:'Bearer '+result.access_token,'Content-Type':'application/json'};
}

export async function append(answers, config) {
  const {email, pem, book} = JSON.parse(config);
  const headers = await authorize(email,pem);
  const url = 'https://sheets.googleapis.com/v4/spreadsheets/'+encodeURIComponent(book);
  // Only inspect the header. Fail closed if the target or its layout changes.
  const meta = await fetch(url+'?ranges=Data!A1:AJ1&fields=sheets(properties(sheetId,title),data(rowData(values(effectiveValue))))',{headers,redirect:'manual'});
  if (!meta.ok) return false;
  const [sheet] = (await meta.json()).sheets;
  const header = sheet.data[0].rowData[0].values;
  if (sheet.properties.title !== 'Data' || header.length !== 36 ||
      header.some((cell,i)=>cell.effectiveValue?.stringValue !== (i===35?'time':'item'+(i+1)))) return false;
  const values = answers.map(stringValue=>({userEnteredValue:{stringValue}}));
  values.push({userEnteredValue:{numberValue:Date.now()/86400000+25569},
    userEnteredFormat:{numberFormat:{type:'DATE_TIME',pattern:'yyyy-mm-dd hh:mm:ss'}}});
  const requests = [{appendCells:{sheetId:sheet.properties.sheetId,rows:[{values}],
    fields:'userEnteredValue,userEnteredFormat.numberFormat'}}];
  const response = await fetch(url+':batchUpdate',{method:'POST',redirect:'manual',headers,body:JSON.stringify({requests})});
  return response.ok;
}

export default {
  async fetch(request,env) {
    if (new URL(request.url).pathname !== '/submit' || request.headers.get('Origin') !== origin)
      return new Response(null,{status:403});
    const reply = status=>new Response(null,{status,headers:{
      'Access-Control-Allow-Origin':origin, 'Access-Control-Allow-Methods':'POST',
      'Access-Control-Allow-Headers':'Content-Type', 'Cache-Control':'no-store'
    }});
    if (request.method==='OPTIONS') return reply(204);
    if (request.method!=='POST') return reply(405);
    if (request.headers.get('content-type')!=='application/json') return reply(415);
    if (request.headers.has('content-encoding') || !/^[1-9]\d{0,2}$/.test(request.headers.get('content-length'))) return reply(413);
    try {
      const answers = await request.json().catch(()=>null);
      if (!Array.isArray(answers) || answers.length!==35 || !answers.every(x=>allowed.has(x))) return reply(400);
      const {success} = await env.LIMIT.limit({key:request.headers.get('CF-Connecting-IP') || 'unknown'});
      if (!success) return reply(429);
      return reply(await append(answers,env.DESTINATION) ? 204 : 502);
    } catch { return reply(502); }
  }
};
