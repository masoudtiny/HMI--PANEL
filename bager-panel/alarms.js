(function(){
var C="اتصال و سلامت قطعه را بررسی کن؛ در صورت لزوم تعویض شود.",R="ریست کن و دوباره راه بینداز.";
var A=[ /* [شماره‌ها، متن روی دستگاه، علت، رفع] — دفترچه PB181 SX، بخش 11.2 */
["1 2 3","EMERGENCY STOP PRESSED (+OP41 / +OP43 / +CC41)","یکی از دکمه‌های توقف اضطراری زده شده.","دکمه را بیرون بکش، "+R],
["4","ELECTRIC CABINET NOT IN POSITION","تابلو برق در وضعیت ایمن نیست.","مطمئن شو کسی روی دستگاه کار نمی‌کند، تابلو را به بدنه نزدیک و قفل کن، "+R],
["6","REPACKING AREA BUSY","مشکل پرده نوری ایمنی یا گیر محصول.","اتصال و کارکرد پرده نوری را بررسی و گیر را رفع کن، "+R],
["7","BAG FEEDER SAFETY DOOR OPEN","حفاظ تغذیه کیسه باز است.","همه حفاظ‌ها را ببند، "+R],
["8","EMERGENCY STOP FROM LINE","خطا در خط تولید.","علت خطای خط را رفع کن، "+R],
["10","STOP IN PHASE BUTTON FAULTY","یکی از دکمه‌های توقف در فاز فشرده مانده.",C],
["12","LACK OF AIR","نشتی یا افت فشار هوا، بسته بودن شیر قطع هوا، یا خرابی شیر اصلی ایمنی.","شلنگ و اتصالات و منبع هوا را درست کن، سپس MAIN VALVE RESET را روی پنل بزن."],
["13","AIR PRESSURE SWITCH FAULTY","خرابی پرشر سوئیچ یا شیر اصلی.","تنظیم پرشر سوئیچ را بررسی کن. "+C],
["15 16","F30010 / F31010 CIRCUIT FAULTY","خطای مدار ایمنی.","سیم‌کشی و قطعات مدار ایمنی را بررسی کن (کار برق‌کار)."],
["17","PRODUCT LOADING CUT OUT","بارگیری محصول غیرفعال است.","کلید PRODUCT LOADING را روی پنل فعال کن."],
["18","MANUAL REPACKING ON","کلید بسته‌بندی مجدد روشن است.","کلید REPACKING ON/OFF را خاموش کن."],
["19","SEALING BAR TEMPERATURE","دوخت هنوز به دمای تنظیمی نرسیده.","اگر دما در حال نزدیک شدن است صبر کن؛ وگرنه سیستم دوخت خراب است، با خدمات Amotek تماس بگیر."],
["20","HEATING ELEMENTS SEALERS OFF","گرمکن دوخت خاموش است.","کلید SEALERS HEATING را روی پنل فعال کن."],
["21 22","IMMEDIATE STOP PRESSED (+OP41 / OUTFEED)","یکی از دکمه‌های توقف فوری زده شده.","دکمه را بیرون بکش، "+R],
["23","PRODUCT SIMULATION ON","شبیه‌سازی محصول روشن است.","کلید PRODUCT SIMULATION را غیرفعال کن."],
["24 25","BAG NOT OPEN (OS / DS SUCTION ARM)","وکیوم سوئیچ باز شدن کیسه را ندیده؛ احتمال گیر در ناحیه مکنده‌ها.","گیر را رفع کن، "+R],
["26 27","DS / OS VACUUM SWITCH FAULTY","خرابی وکیوم سوئیچ یا شیر وکیوم مکنده.","تنظیم وکیوم سوئیچ را بررسی کن. "+C],
["28","SEALING BAR MOVEMENT EXCLUDED","کلید SEALING CUT OUT روشن است.","آن را خاموش کن."],
["29","MACHINE EMPTY ON","تخلیه خودکار دستگاه فعال است.","صبر کن تا سیکل تخلیه تمام و دستگاه متوقف شود."],
["31","PACKAGING CUT OUT ON","بسته‌بندی غیرفعال شده.","کلید PACKAGING CUT OUT را غیرفعال کن."],
["32 33 35 36 37 38","SUCTION ARM BLOCKED / BAG NOT OPEN WARNING / PACKAGE GUIDE OUT OF POSITION (DS / OS)","گیر مکانیکی.","گیر را رفع کن، جابه‌جا نشدن شلنگ سیلندرها را بررسی و حرکت را با JOG امتحان کن، "+R],
["39","PRODUCT INFEED BLOCKED","گیر محصول در ورودی یا مشکل فتوسل حضور محصول.","گیر را رفع کن؛ اتصال، کارکرد و تنظیم فتوسل را بررسی کن."],
["40 42","BAG FEEDER MOVING FW / BW NOT POSSIBLE","وجود کیسه مانع حرکت دستی تغذیه‌کننده است.","گیر را رفع کن، "+R],
["41","BAG FEEDER EMPTY","کیسه نیست، گیر، خرابی سنسور فاز یا ترمز موتور.","کیسه بگذار یا گیر را رفع کن؛ سنسور فاز و آزاد شدن ترمز را بررسی کن، "+R],
["43","JOG WI-FI ENABLED","پنل JOG سیار وصل است.","وقتی استفاده نمی‌شود جدایش کن."],
["44 47","COMPRESSION / PRE-COMPRESSION NOT POSSIBLE","سیکل دستی در فاز نادرست درخواست شده.","با JOG دستگاه را در فاز قرار بده، "+R],
["50","PRE-COMPRESSION STOPPER OUT OF POSITION","خرابی سیلندر یا شیر برقی نگهدارنده محصول، یا گیر محصول.","اتصال برقی و کارکرد را بررسی و گیر را رفع کن، "+R],
["51 52","NO BAGS / BAG FEEDER EMPTY","کیسه تمام شده یا رو به اتمام است.","کیسه اضافه کن."],
["53 54 55 56 57 58 59 62","CONTACTOR / RELAY FAULTY","خرابی یا قطعی سیم.","در تابلو برق: "+C],
["61","STACKER COMMUNICATION ERROR","بین CPU دو دستگاه سیگنال رد و بدل نمی‌شود.",C],
["63 64","SEALING BAR / COUNTERPART PROBE FAULTY","خرابی پراب دما یا قطعی سیم.",C],
["65","SWITCH MACHINE OFF TO RESET SERVO","خطای جدی سروو موتور.","دستگاه را خاموش و روشن کن؛ اگر ماند با خدمات Amotek تماس بگیر."],
["66","THERMAL PROTECTION ON","یکی از کلیدهای حرارتی-مغناطیسی پریده.","علت را بررسی، کلید را وصل و ریست کن؛ در صورت لزوم تعویض شود."],
["68 69","AUTOMATIC PROTECTION ON (F23110)","یکی از فیوزهای اتوماتیک پریده.","علت را بررسی، کلید را وصل و ریست کن؛ در صورت لزوم تعویض شود."],
["71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87", "HOME NOT FOUND (ROTOPUSHER / PRE-COMPRESSION / PUSHER / SEALING BAR / BAGS FEEDER / TILTER ...)", "سنسور Home درست تنظیم نشده یا خراب است، یا مشکل دیگر.", "جای سنسور و اتصال آن را درست کن و قطعات مکانیکی همان گروه را بررسی کن."],
["89", "WRONG COMPRESSION DATA", "پارامتر سایز نادرست است.", "تنظیمات سایز را اصلاح و ریست کن."],
["90", "PUSH BARS NUMBER CHECK", "تعداد پوش‌بار در تنظیم سایز تغییر کرده.", "سایز انتخابی و تعداد پوش‌بارها را بررسی و اصلاح کن، با کلید مربوط تأیید و راه‌اندازی کن."],
["91", "PRESS RESET TO SYNCHRO AXIS", "پارامتر سایز تغییر کرده.", "دستگاه را با توقف اضطراری نگه دار و ریست کن."],
["92", "HOMING IN PROGRESS", "دستگاه در حال Home کردن است.", "صبر کن تا تمام شود."],
["93", "CONTROL CABINET COOLING WARNING", "خطای واحد خنک‌کننده تابلو.", "نوع آلارم را از نمایشگر خنک‌کننده بخوان و طبق دفترچه آن عمل کن."],
["95", "OHC PUSHER NOT IN POSITION FOR HOME", "جای پوشرها مانع Home می‌شود.", "با فلکه A پوشرها را جلو ببر تا به علامت B برسند، ریست کن و Home را از پنل اجرا کن."],
["96", "PRESS SERVOMOTORS HOME", "سروو موتورها باید دوباره Home شوند.", "عملیات Home را از پنل اجرا کن."],
["98", "SERVOMOTOR ALARM", "خطای درایو Schneider (شماره آن روی پنل می‌آید).", "ریست کن؛ اگر ماند SERVOMOTOR HELP را بزن و طبق دفترچه درایو عمل کن."],
["100 101", "PACKAGE GUIDE SENSOR FAULTY (DS / OS)", "خرابی یا قطعی سیم.", "اتصال و سلامت قطعه را بررسی کن؛ در صورت لزوم تعویض شود. شلنگ سیلندرها جابه‌جا یا له نشده باشد."],
["102 103", "BAG OPENING HOME NOT FOUND (OS / DS)", "خرابی یا قطعی سیم.", "اتصال و سلامت قطعه را بررسی کن؛ در صورت لزوم تعویض شود. شلنگ سیلندرها جابه‌جا یا له نشده باشد."],
["104", "TILT CASSETTE MAN. STEP DISABLED", "جای پوشر بالایی مانع حرکت دستی است.", "پوشرها را به Home ببر و ریست کن."],
["105", "LINE EMERGENCY STOP PRESSED", "خطا در خط تولید.", "علت را رفع کن، ریست و راه‌اندازی کن."],
["106", "STAND ALONE MODE ACTIVE", "حالت مستقل (BAGGER STAND ALONE) فعال است.", "آن را از پنل غیرفعال کن."],
["109 110 111 112 113 114 115 116 117 118", "SAFETY GUARD ... OPEN", "یکی از حفاظ‌های متحرک باز است.", "مطمئن شو کسی روی دستگاه کار نمی‌کند، حفاظ‌ها را ببند و ریست کن."],
["120", "STACKER SAFETY GUARD 8 OPEN", "حفاظ دستگاه بالادست (استکر) باز است.", "مطمئن شو کسی روی دستگاه کار نمی‌کند، حفاظ را ببند و ریست کن."],
["121 122 123 124 125 126 127 128 129 130 131 132 133 134 135 136 137 138 139 140", "INVERTER ENABLE ERROR (ROTOPUSHER / COMPRESSION / CONVEYOR / SUCTION ARMS / SEALING BAR / TILTER / BAG OPENING ...)", "مشکل سروو موتور.", "سفت بودن کانکتورهای دو سر کابل را بررسی و جابه‌جایی کابل را امتحان کن؛ در صورت نیاز کابل و سپس موتور تعویض شود؛ اگر رفع نشد با Amotek تماس بگیر (کار تعمیرکار)."],
["151", "BAR CONVEYOR AREA BUSY", "استک نامرتب یا پوش‌بار کم است.", "محصول را بردار، کامل بودن پوش‌بارهای سایز را بررسی و ریست کن."],
["158 159", "SEALING BARS PRODUCT JAM (DS / OS)", "گیر محصول بین فک‌های دوخت یا خطای تعقیب سروو.", "گیر را رفع و کیفیت بسته‌های خروجی را بررسی کن؛ در صورت لزوم دهانه فک‌ها را مکانیکی بیشتر کن (فصل 9)."],
["161", "BAG FEEDER SAFETY DOOR OPEN", "حفاظ تغذیه کیسه باز شده.", "حفاظ‌ها را ببند و ریست کن."],
["162", "TAKE OUT ROTOPUSHER FROM CASSETTE", "وضعیت روتوپوشر ممکن است باعث برخورد شود.", "بازوی روتوپوشر را محکم نگه دار، دکمه‌های آزادسازی ترمز را بزن و آن را دستی از کاست بیرون ببر."],
["163", "TURNING CASSETTE NOT IN POSITION FOR HOME", "جای واحد چرخش 180 درجه مانع Home می‌شود.", "کاست را به وضعیت دریافت محصول بچرخان، ریست کن و Home را از پنل اجرا کن."]];
function el(t,s,x){var e=document.createElement(t);e.style.cssText=s||"";if(x)e.textContent=x;return e}
var box=el("div","display:none;position:fixed;inset:0;z-index:5000;background:#1b2128;color:#eef3f6;overflow:auto;padding:12px;direction:rtl;font:14px/1.8 Tahoma,sans-serif");
var x=el("button","padding:6px 14px","بستن"),q=el("input","width:100%;box-sizing:border-box;margin:8px 0;padding:10px;font-size:16px"),list=el("div");
q.placeholder="شماره یا متن آلارم (آلارم‌های 1 تا 163)";box.append(x,q,list);
function draw(){var v=q.value.trim().replace(/[۰-۹]/g,function(d){return "۰۱۲۳۴۵۶۷۸۹".indexOf(d)}).toUpperCase();list.textContent="";
 A.forEach(function(a){if(v&&(/^\d+$/.test(v)?a[0].split(" ").indexOf(v)<0:(a[1]+a[2]+a[3]).toUpperCase().indexOf(v)<0))return;
  var c=el("div","background:#2d3742;border-right:5px solid #ff6b6b;border-radius:14px;padding:10px 14px;margin-bottom:8px");
  c.append(el("div","direction:ltr;text-align:left;font-weight:700;color:#65c8e8",a[0].replace(/ /g,", ")+" - "+a[1]),el("div","","علت: "+a[2]),el("div","","رفع: "+a[3]));list.append(c)});
 if(!list.firstChild)list.textContent="پیدا نشد. به دفترچه، فصل 11 مراجعه کن."}
q.oninput=draw;x.onclick=function(){box.style.display="none"};
var b=el("button","pointer-events:auto;padding:6px 12px;border:0;border-radius:8px;background:#65c8e8;color:#10202a;font:700 13px Tahoma","آلارم‌ها");
b.onclick=function(){box.style.display="block";draw()};
document.body.append(box);document.getElementById("topbar").append(b);
})();
