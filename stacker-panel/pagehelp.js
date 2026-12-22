(function(){
/* توضیح هر صفحه — بر اساس دفترچه استکر ST8B-2S، فصل 7 */
var H={
"layout":"صفحه اصلی. سایز فعال، کاربر و سطح دسترسی و سرعت دستگاه را نشان می‌دهد و از Menu به بقیه صفحه‌ها می‌روی. با آیکن اضطراری، آلارم‌های فعال باز می‌شود.",
"main-menu":"فهرست صفحه‌های پنل. برای باز کردن هر صفحه روی نام آن بزن.",
"settings-menu":"ورود به تنظیمات: انتخاب سایز، داده‌های عمومی، حالت‌های کاری و اطلاعات سیستم.",
"size-selection":"هر سایز یک دستور (recipe) ذخیره‌شده دارد. سایز را از فهرست انتخاب کن و برای دیدن پارامترها روی نام گروه بزن.",
"size-management":"مدیریت دستورها، از جمله ساخت سایز جدید با کپی از سایز انتخاب‌شده. قبل از تغییر یا حذف، نام دستور را دوباره بررسی کن.",
"size-data":"پارامترهای سایز انتخاب‌شده. بعد از تغییر، SAVE DATA را بزن.",
"stacker-infeed":"ورودی استکر: فاصله بین محصولات روی تسمه‌های پیچشی و حداقل سرعتی که دمنده ورودی زنجیر پدلی فعال می‌شود.",
"stack-count":"تعداد محصول در هر دسته خروجی و تعداد پدل‌های خالی بین فتوسل L2 و اجکتور.",
"outfeed-pusher":"سرعت اجکتورهای 1 و 2 و فاز ارسال سیگنال شروع به دستگاه‌های بسته‌بندی A و B.",
"general-parameters":"تعداد دندانه چرخ‌زنجیر و تعداد گام زنجیر بین دو پدل. عدد اشتباه هماهنگی زنجیر را به هم می‌زند.",
"general-data":"تنظیمات عمومی دستگاه، مثل فاصله فتوسل تشخیص محصول تا ورودی زنجیر پدلی که زمان شروع حرکت زنجیر را تعیین می‌کند.",
"crank-pushers":"داده‌ها و جریان سروو موتور پوشرها. مقدار جریان را با دکمه تأیید ذخیره کن؛ بالا رفتن غیرعادی آن را به تعمیرکار گزارش بده.",
"belts":"داده‌ها و جریان سروو موتور تسمه‌ها. مقدار جریان را با دکمه تأیید ذخیره کن.",
"paddle-chain":"داده‌ها و جریان سروو موتور زنجیر پدلی.",
"belt-motor":"داده‌ها و جریان موتور تسمه.",
"operation-mode":"حالت کار: آزمایش بدون محصول (با سرعت قابل تنظیم) و تخلیه استکر، مثلاً برای تعویض سایز. قبل از تولید حالت‌های آزمایشی را خاموش کن.",
"system-info":"تصویر ساده دستگاه. با زدن هر ناحیه به داده‌های آن می‌روی. کد خطای سروو (Schneider) و محل قطعی شبکه Sercos هم اینجا نشان داده می‌شود.",
"manual-operations":"حرکت دستی، مثل جلو و عقب بردن پوشر. دستگاه حرکت می‌کند، پس دست را دور نگه دار.",
"home-homing":"همه سروو موتورها را به نقطه صفر می‌برد. قبل از Home کردن مطمئن شو اجکتور در وضعیت امن است و با قطعه دیگری تداخل ندارد (فصل 8).",
"valves-control":"فعال کردن دستی شیرهای برقی برای آزمایش پنوماتیک. دکمه فعال سبز می‌شود. سیلندر حرکت می‌کند، پس دست را دور نگه دار.",
"diagnostics-menu":"ورود به صفحه‌های عیب‌یابی: آلارم‌ها، موقعیت مرجع پوشر و پایش ورود محصول.",
"alarms-on":"آلارم‌های فعال. با دکمه >> سابقه آلارم‌ها باز می‌شود. علت و راه رفع در فصل 11 دفترچه استکر است.",
"alarm-record":"سابقه همه آلارم‌های رخ‌داده، برای پیدا کردن خطاهای تکراری.",
"u-pos-bga-pusher":"موقعیت مرجع U پوشر: تعداد محصول خروجی 1 و 2 (طبق تنظیم سایز) و تعداد پدل‌ها از فتوسل.",
"infeed-prod-detection":"پایش ورود محصول: موقعیت میانگین 20 محصول آخر در برابر موقعیت ایده‌آل، و سرعت دستگاه بالادست. اختلاف زیاد را بررسی کن.",
"io-check":"وضعیت ورودی‌ها و خروجی‌ها و ولتاژ منبع 24 ولت، برای عیب‌یابی سنسورها و شیرها.",
"panel-function":"ورود کاربر و تنظیم تاریخ و ساعت و سایر امکانات خود پنل.",
"setup-time":"تنظیم تاریخ و ساعت.",
"login":"ورود کاربر. هر سطح بالاتر (Bronze، Silver، Gold و ...) دسترسی بیشتری دارد و رمز پس از مدتی منقضی می‌شود.",
"language":"زبان پنل دستگاه را عوض می‌کند."};
var keys=Object.keys(H),cur=location.hash.slice(1);if(!PAGES[cur]&&!H[cur])cur="layout";
var box=document.createElement("div");box.style.cssText="display:none;position:fixed;left:8px;right:8px;bottom:8px;max-height:55vh;overflow:auto;z-index:4500;padding:12px 14px;border-radius:12px;background:#1e252c;border:1px solid #65c8e8;color:#eef3f6;direction:rtl;font:15px/1.9 Tahoma,sans-serif";
function text(){return H[cur]||H[keys.filter(function(k){return cur.indexOf(k)===0})[0]]||"برای این صفحه توضیحی ثبت نشده."}
function show(){box.textContent=text()+" (برای بستن لمس کن)";box.style.display="block"}
box.onclick=function(){box.style.display="none"};
var b=document.createElement("button");b.textContent="توضیح صفحه";b.style.cssText="pointer-events:auto;padding:6px 12px;border:0;border-radius:8px;background:#65c8e8;color:#10202a;font:700 13px Tahoma;cursor:pointer";
b.onclick=function(){box.style.display==="block"?box.style.display="none":show()};
var old=window.render;window.render=function(k){cur=k;box.style.display="none";return old.apply(this,arguments)};
document.body.appendChild(box);document.getElementById("topbar").appendChild(b);
})();
