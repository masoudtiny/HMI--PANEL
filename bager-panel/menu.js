/* منوی یکدست «☰ راهنما»: سه دکمه‌ی قبلی داخل یک منو */
(function(){
var t=document.getElementById("topbar");if(!t)return;
var items=[["توضیح صفحه","ℹ️ توضیح این صفحه","#65c8e8"],["آلارم‌ها","🚨 آلارم‌ها","#ff6b6b"],["تعویض سایز","🔧 تعویض سایز","#ffcf66"],["آموزش","🎓 آموزش","#b58cff"],["جدول سایز","📏 جدول سایز بسته‌بندی","#5fd08a"]];
var btns=[].slice.call(t.querySelectorAll("button"));
var st=document.createElement("style");st.textContent=".hm{display:block;width:100%;box-sizing:border-box;text-align:right;color:#eef3f6;background:#2d3742;border:0;border-right:5px solid;border-radius:14px;padding:12px 14px;margin:8px 0;font:700 15px Vazirmatn,Tahoma,sans-serif;cursor:pointer}";document.head.appendChild(st);
var s=document.createElement("div");s.style.cssText="display:none;position:fixed;left:0;right:0;bottom:0;max-height:80vh;overflow:auto;z-index:4400;background:#222a33;border-radius:20px 20px 0 0;padding:10px 14px;box-shadow:0 -8px 30px #000a;direction:rtl";
function add(text,color,fn){var b=document.createElement("button");b.className="hm";b.textContent=text;b.style.borderRightColor=color;b.onclick=function(){s.style.display="none";if(fn)fn()};s.appendChild(b)}
items.forEach(function(i){var o=btns.filter(function(b){return b.textContent===i[0]})[0];if(!o)return;o.style.display="none";add(i[1],i[2],function(){o.click()})});
add("بستن","#667788");
var m=document.createElement("button");m.textContent="☰ راهنما";m.style.cssText="pointer-events:auto;padding:8px 14px;border:0;border-radius:20px;background:#65c8e8;color:#10202a;font:700 13px Vazirmatn,Tahoma,sans-serif;cursor:pointer";
m.onclick=function(){s.style.display=s.style.display==="none"?"block":"none"};
t.appendChild(m);document.body.appendChild(s);fitPanel();
})();
