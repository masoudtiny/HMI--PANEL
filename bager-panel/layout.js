/* دکمه‌ها جای جداگانه دارند و روی تصویر پنل نمی‌افتند: اگر کنار صفحه جا باشد ستونی، وگرنه نوار بالا */
window.barSpace=function(){
var t=document.getElementById("topbar");if(!t)return{w:0,h:0};
var side=innerWidth-innerHeight*1.6>=112;
t.style.flexDirection=side?"column":"row";t.style.flexWrap=side?"nowrap":"wrap";t.style.alignItems=side?"stretch":"center";
t.style.width=side?"96px":"auto";t.style.right=side?"auto":"6px";t.style.textAlign="center";
var w=side?106:0,h=side?0:t.offsetHeight+10;
document.body.style.paddingLeft=w+"px";document.body.style.paddingTop=h+"px";
return{w:w,h:h};};
fitPanel();addEventListener("load",function(){fitPanel()});
