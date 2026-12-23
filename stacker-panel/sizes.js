(function(){
var M="stacker",PARAMS=["Twist belt product pitch (mm)", "Minimum infeed speed for blower on (Ppm)", "Advance start paddle chain IN (mm)", "Paddle chain in phase offset (%)", "Pusher bagger A stack count (pcs)", "Paddles from photocell to pusher A", "Pusher bagger B stack count (pcs)", "Paddles from photocell to pusher B", "Bagger A pusher speed forward (%)", "Bagger A pusher speed backward (%)", "Start bagger A from stacker pusher (°)", "Bagger B pusher speed forward (%)", "Bagger B pusher speed backward (%)", "Start bagger B from stacker pusher (°)", "Paddle chain IN: sprocket teeth", "Chain pitches between 2 paddles"],BASE=[["سایز جدید", [["Twist belt product pitch (mm)", ""], ["Minimum infeed speed for blower on (Ppm)", ""], ["Advance start paddle chain IN (mm)", ""], ["Paddle chain in phase offset (%)", ""], ["Pusher bagger A stack count (pcs)", ""], ["Paddles from photocell to pusher A", ""], ["Pusher bagger B stack count (pcs)", ""], ["Paddles from photocell to pusher B", ""], ["Bagger A pusher speed forward (%)", ""], ["Bagger A pusher speed backward (%)", ""], ["Start bagger A from stacker pusher (°)", ""], ["Bagger B pusher speed forward (%)", ""], ["Bagger B pusher speed backward (%)", ""], ["Start bagger B from stacker pusher (°)", ""], ["Paddle chain IN: sprocket teeth", ""], ["Chain pitches between 2 paddles", ""]]]];
var KEY="hmi-sizes-"+M,data=BASE,cur=0,ok=true;
try{var v=localStorage.getItem(KEY);if(v)data=JSON.parse(v)}catch(e){ok=false}
var box=document.createElement("div");box.style.cssText="display:none;position:fixed;inset:0;z-index:5000;background:#1b2128;color:#eef3f6;overflow:auto;padding:12px;direction:rtl;font:15px/1.8 Tahoma,sans-serif";document.body.appendChild(box);
function el(t,x){var e=document.createElement(t);if(x!==undefined)e.textContent=x;return e}
function css(e,c){e.style.cssText=c;return e}
var F="box-sizing:border-box;width:100%;font-size:16px;padding:9px;margin:5px 0;border-radius:10px;border:1px solid #37424e;background:#fff;color:#111";
function btn(x,c,fn){var b=css(el("button",x),"padding:8px 14px;margin:4px 0 4px 8px;border:0;border-radius:10px;background:"+c+";color:#10202a;font:700 14px Tahoma;cursor:pointer");b.onclick=fn;return b}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch(e){return false}}
function draw(){box.textContent="";var z=data[cur];
var msg=css(el("div",ok?"":"حافظه گوشی در دسترس نیست؛ تغییرها نگه داشته نمی‌شود."),"color:#ffcf66;font-weight:700");
var sel=css(el("select"),F);data.forEach(function(x,i){sel.add(new Option(x[0],i))});sel.value=cur;sel.onchange=function(){cur=+sel.value;draw()};
var name=css(el("input"),F);name.value=z[0];name.placeholder="اسم سایز";name.dir="auto";
var rows=el("div"),ins=z[1].map(function(r){var d=css(el("label"),"display:flex;gap:8px;align-items:center;direction:ltr;background:#2d3742;border-radius:10px;padding:4px 10px;margin:4px 0"),n=css(el("span",r[0]),"flex:1"),i=css(el("input"),F+";width:110px;text-align:center");i.value=r[1];d.append(n,i);rows.append(d);return i});
function store(m){z[0]=name.value.trim()||z[0];ins.forEach(function(i,k){z[1][k][1]=i.value.trim()});var good=save();draw();box.querySelector("[data-m]").textContent=good?m:"ذخیره نشد."}
msg.setAttribute("data-m","");
var del=btn("حذف","#ff8a8a",function(){if(del.textContent==="حذف"){del.textContent="مطمئنی؟ دوباره بزن";return}data.splice(cur,1);if(!data.length)data=[["سایز جدید",PARAMS.map(function(p){return[p,""]})]];cur=0;save();draw()});
box.append(btn("بستن","#65c8e8",function(){box.style.display="none"}),css(el("h3","📏 جدول سایز استکر"),"margin:6px 0"),css(el("div","⚠️ این جدول فقط یادداشت روی همین گوشی است و تنظیم دستگاه را عوض نمی‌کند."),"color:#ffcf66"),sel,name,
btn("💾 ذخیره","#5fd08a",function(){store("ذخیره شد.")}),
btn("➕ سایز جدید (کپی همین)","#65c8e8",function(){data.push([name.value.trim()+" (جدید)",z[1].map(function(r,k){return[r[0],ins[k].value]})]);cur=data.length-1;save();draw()}),del,msg,rows,
btn("💾 ذخیره","#5fd08a",function(){store("ذخیره شد.");box.scrollTop=0}))}
var t=el("button","جدول سایز");document.getElementById("topbar").appendChild(t);t.onclick=function(){box.style.display="block";draw()};
})();
