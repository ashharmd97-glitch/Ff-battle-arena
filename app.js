let token='';const msg=t=>document.getElementById('msg').textContent=t;
async function call(path,body){const r=await fetch(API_BASE+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined});const d=await r.json();if(!r.ok)throw Error(d.error||'Request failed');return d}
async function register(){try{await call('/api/register',{email:email.value,password:password.value,nickname:nick.value});msg('Account created. Now login.')}catch(e){msg(e.message)}}
async function login(){try{const d=await call('/api/login',{email:email.value,password:password.value});token=d.token;msg('Logged in as '+d.nickname);loadTournaments()}catch(e){msg(e.message)}}
async function join(id){try{await call('/api/tournaments/'+id+'/join',{});msg('Joined tournament')}catch(e){msg(e.message)}}
async function loadTournaments(){try{const a=await call('/api/tournaments');document.getElementById('events').innerHTML=a.map(t=>`<div class="event"><b>${t.title}</b><p>${t.mode} · Prize: ${t.prize} · ${new Date(t.startsAt).toLocaleString()}</p><button onclick="join('${t.id}')">Join free</button></div>`).join('')||'No tournaments yet'}catch(e){msg(e.message)}}
loadTournaments();
