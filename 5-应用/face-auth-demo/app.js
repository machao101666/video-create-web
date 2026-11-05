// 供应商配置：千帆底层多家供应商，各自独立人脸活体认证
const VENDORS = [
  { id:'chA',    name:'渠道A（S2.0 & S2.5）', model:'fire series · S2.0/S2.5', color:'#2d6cff', letter:'渠道A', desc:'S2.0 和 S2.5 一次认证即可' },
  { id:'chB20',  name:'渠道B（S2.0）',        model:'fire series · S2.0',      color:'#ff6b35', letter:'渠道B', desc:'本认证仅对渠道B的 S2.0 生效' },
  { id:'chB25',  name:'渠道B（S2.5）',        model:'fire series · S2.5',      color:'#ff6b35', letter:'渠道B', desc:'本认证仅对渠道B的 S2.5 生效' },
];

const state = {}; // vendorId -> 'pending'|'done'
VENDORS.forEach(v=>state[v.id]='pending');
let current = null;

const $ = s=>document.querySelector(s);
const $$ = s=>document.querySelectorAll(s);

function show(id){
  $$('.screen').forEach(s=>s.classList.remove('active'));
  const el = document.getElementById(id);
  el.classList.add('active','slide-in');
  setTimeout(()=>el.classList.remove('slide-in'),320);
}

function renderList(){
  const ul = $('#vendorList'); ul.innerHTML='';
  let done=0;
  VENDORS.forEach(v=>{
    const st = state[v.id];
    if(st==='done') done++;
    const li = document.createElement('li');
    li.className='vendor-card'+(st==='done'?' done':'');
    const right = st==='done'
      ? `<div class="v-done">✅已认证</div>`
      : `<button class="v-btn">立即认证</button>`;
    li.innerHTML = `
      <div class="v-logo" style="background:${v.color}">${v.letter}</div>
      <div class="v-info"><h3>${v.name}</h3><p>${v.desc}</p></div>
      ${right}`;
    if(st!=='done') li.onclick = ()=>openVendor(v);
    ul.appendChild(li);
  });
  $('#doneCount').textContent = done;
  $('#totalCount').textContent = VENDORS.length;
  $('#ovBar').style.width = (done/VENDORS.length*100)+'%';
}

function openVendor(v){
  current = v;
  $('#introTitle').textContent = v.name+' · 活体认证';
  $('#introVendor').textContent = v.name+' 人脸活体检测';
  $('#agreeChk').checked = false;
  $('#startBtn').disabled = true;
  show('screen-intro');
}

$('#agreeChk').onchange = e=>{ $('#startBtn').disabled = !e.target.checked; };
$('#startBtn').onclick = ()=>startLive();

$$('.nav-back').forEach(b=> b.onclick=()=>show(b.dataset.back));

// 活体检测：单步「点头」1s 后自动跳转结果
function startLive(){
  show('screen-live');
  $('#liveSteps').innerHTML='';
  $('#liveBar').style.width='0%';
  const prompt=$('#actionPrompt');
  const ring=$('#camRing');
  const face=document.querySelector('.camera-face');
  prompt.textContent='请点点头';
  ring.className='camera-ring active';
  // 点头动画
  let y=0,dir=1; const t=setInterval(()=>{
    y+=dir*4; if(y>=14)dir=-1; if(y<=0&&dir===-1)dir=1;
    face.style.transform=`translateY(${y}px) rotateX(${y}deg)`;
  },40);
  $('#liveBar').style.width='60%';
  setTimeout(()=>{
    clearInterval(t); face.style.transform='';
    const ok = current.id!=='chB20';
    prompt.textContent = ok?'检测完成':'检测失败';
    ring.className = ok?'camera-ring ok':'camera-ring fail';
    $('#liveBar').style.width='100%';
    setTimeout(()=>finishLive(ok), 300);
  },1000);
}

function finishLive(ok){
  if(ok) state[current.id]='done';
  const body = $('#resultBody');
  renderList();
  const btn = ok
    ? `<button class="btn-ghost" id="homeBtn">完成</button>`
    : `<button class="btn-exit" id="homeBtn">退出</button>`;
  body.innerHTML = `
    <div class="result-icon ${ok?'ok':'fail'}">${ok?'✓':'✕'}</div>
    <h2>${ok?'认证成功':'认证失败'}</h2>
    <p>${ok?'人脸活体认证已通过':'未能完成活体检测，请重试'}</p>
    <div class="result-actions">${btn}</div>`;
  show('screen-result');
  $('#homeBtn').onclick = ()=>{ show('screen-list'); };
}

renderList();
