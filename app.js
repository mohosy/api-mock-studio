const ui=document.getElementById('ui');
const out=document.getElementById('out');
const store={};
ui.innerHTML='<input id="path" value="/users" /><textarea id="json">[{"id":1,"name":"Ada"}]</textarea><button id="save">Save Mock</button><button id="hit">Hit Mock</button>';
function save(){const p=document.getElementById('path').value.trim();try{store[p]=JSON.parse(document.getElementById('json').value);out.textContent=`Saved mock for ${p}`;}catch(e){out.textContent='Invalid JSON: '+e.message}}
function hit(){const p=document.getElementById('path').value.trim();if(!(p in store)){out.textContent=`No mock for ${p}`;return;}out.textContent=JSON.stringify({path:p,data:store[p],ts:new Date().toISOString()},null,2)}
ui.onclick=(e)=>{if(e.target.id==='save')save();if(e.target.id==='hit')hit()};save();
