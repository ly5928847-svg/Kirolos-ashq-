const hospitals = [
  {name:"مستشفى الساحل التعليمي",gov:"القاهرة",type:"تعليمي",area:"الساحل",address:"1 ش يوسف كرم",phone:"22030302"},
  {name:"مستشفى أحمد ماهر التعليمي",gov:"القاهرة",type:"تعليمي",area:"السيدة زينب",address:"341 ش بور سعيد - باب الخلق",phone:"23911670"},
  {name:"المعهد القومي للكلى والمسالك البولية",gov:"القاهرة",type:"تخصصي",area:"المطرية",address:"4 مكرر ش الحرية - ميدان المطرية",phone:"22549152 - 22549151"},
  {name:"مستشفى المطرية التعليمي",gov:"القاهرة",type:"تعليمي",area:"المطرية",address:"6 ش طه قنديل - ميدان المطرية",phone:"22506090"},
  {name:"مستشفى الجلاء التعليمي",gov:"القاهرة",type:"تعليمي",area:"بولاق",address:"41 ش 26 يوليو",phone:"25758805"},
  {name:"معهد القلب القومي",gov:"الجيزة",type:"تخصصي",area:"العجوزة",address:"ميدان ابن النفيس - الكيت كات",phone:"33052972 - 33052973"},
  {name:"مستشفى بنها التعليمي",gov:"القليوبية",type:"تعليمي",area:"بنها",address:"ش الاستاد",phone:"230066 - 323311"},
  {name:"مستشفى شبين الكوم التعليمي",gov:"المنوفية",type:"تعليمي",area:"شبين الكوم",address:"ش جمال عبد الناصر",phone:"2325598"},
  {name:"معهد دمنهور الطبي القومي",gov:"البحيرة",type:"قومي",area:"دمنهور",address:"ش الجمهورية",phone:"3317006 - 3330222 - 3330008"},
  {name:"مستشفى سوهاج التعليمي",gov:"سوهاج",type:"تعليمي",area:"سوهاج",address:"مدينة مبارك الطبية - ش كورنيش النيل",phone:"2315144"},
  {name:"مستشفى أسوان التعليمي",gov:"أسوان",type:"تعليمي",area:"أسوان",address:"ش كسر الحجر",phone:"2302914"},
  {name:"الخليفة العام",gov:"القاهرة",type:"عام",area:"الخليفة",address:"22 ش السويفي الحلمية الجديدة - القلعة",phone:"23916962 - 23904686"},
  {name:"الزاوية الحمراء العام",gov:"القاهرة",type:"عام",area:"الزاوية الحمراء",address:"ش المستشفى بجوار المخبز الآلي",phone:"24248004"},
  {name:"الخازندارة العام",gov:"القاهرة",type:"عام",area:"الساحل",address:"3 ش شيبان متفرع من ش شبرا",phone:"22057593"},
  {name:"المنيرة العام",gov:"القاهرة",type:"عام",area:"السيدة زينب",address:"2 ش نوبار - السيدة زينب",phone:"27947204 - 27947411"},
  {name:"بولاق أبو العلا العام",gov:"القاهرة",type:"عام",area:"بولاق أبو العلا",address:"5 ش المطبعة الأهلية",phone:"30755211"},
  {name:"روض الفرج العام",gov:"القاهرة",type:"عام",area:"روض الفرج",address:"مجمع مبارك الحضاري - أرض سوق روض الفرج القديم",phone:"24608857"},
  {name:"شبرا العام",gov:"القاهرة",type:"عام",area:"شبرا",address:"76 ش المستشفى من ش الترعة البولاقية",phone:"22352330"},
  {name:"دار السلام العام",gov:"القاهرة",type:"عام",area:"مصر القديمة",address:"987 كورنيش النيل - مصر القديمة",phone:"23637769"},
  {name:"منشية البكري العام",gov:"القاهرة",type:"عام",area:"مصر الجديدة",address:"منشية البكري - 13 ش جسر السويس",phone:"23080946 - 23082336"},
  {name:"مستشفى حلوان",gov:"القاهرة",type:"عام",area:"حلوان",address:"3 ش زكي",phone:"30564492 - 30564516"},
  {name:"رأس التين العام",gov:"الإسكندرية",type:"عام",area:"الجمرك",address:"ش قصر رأس التين بجوار قصر ثقافة الأنفوشي",phone:"4816030"},
  {name:"العامرية العام",gov:"الإسكندرية",type:"عام",area:"العامرية",address:"ش مسجد الحاج شرقاوي",phone:"4480216"},
  {name:"الجمهورية العام",gov:"الإسكندرية",type:"عام",area:"غرب",address:"ش قناة المحمودية - كوبري راغب - كرموز",phone:"03/3624238"},
  {name:"بورسعيد العام",gov:"بورسعيد",type:"عام",area:"بورسعيد",address:"ش صفية زغلول - طريق النصر",phone:"066/3220695"},
  {name:"السويس العام",gov:"السويس",type:"عام",area:"السويس",address:"ش صلاح الدين الأيوبي - حي السويس",phone:"3331190 - 3331194"},
  {name:"الإسماعيلية العام",gov:"الإسماعيلية",type:"عام",area:"الإسماعيلية",address:"الطريق الدائري",phone:"064/3213930"},
  {name:"دمياط العام",gov:"دمياط",type:"عام",area:"دمياط",address:"ش سعد زغلول أمام المحافظة",phone:"2224340"},
  {name:"المنصورة العام الجديد",gov:"الدقهلية",type:"عام",area:"المنصورة",address:"ش المستشفى الجديد - خلف الاستاد الرياضي",phone:"050/2215760"},
  {name:"المنصورة العام القديم",gov:"الدقهلية",type:"عام",area:"المنصورة",address:"ش الجمهورية من ش علي باشا إبراهيم",phone:"050/2249222 - 2243208"},
  {name:"دكرنس العام",gov:"الدقهلية",type:"عام",area:"دكرنس",address:"دكرنس",phone:"050/7481130 - 7481300"},
  {name:"الزقازيق العام الجديد",gov:"الشرقية",type:"عام",area:"الزقازيق",address:"الأحرار - طريق الزقازيق",phone:"055/2362740"},
  {name:"الزقازيق العام القديم",gov:"الشرقية",type:"عام",area:"الزقازيق",address:"ش الحكماء بجوار سجن الزقازيق",phone:"055/2305036"},
  {name:"فاقوس العام",gov:"الشرقية",type:"عام",area:"فاقوس",address:"فاقوس",phone:"055/3172867"},
  {name:"ناصر العام",gov:"القليوبية",type:"عام",area:"شبرا الخيمة",address:"أرض نوبار خلف مصانع كريستال عصفور",phone:"42201743"},
  {name:"دسوق العام",gov:"كفر الشيخ",type:"عام",area:"دسوق",address:"ش المستشفى",phone:"047/3063050"},
  {name:"كفر الشيخ العام",gov:"كفر الشيخ",type:"عام",area:"كفر الشيخ",address:"ش الدستور - بندر كفر الشيخ",phone:"047/3232407"},
  {name:"مستشفى أبو قير المركزي",gov:"الإسكندرية",type:"مركزي",area:"المنتزه",address:"ش البحر الميت - أبو قير البلد",phone:"03/5621542"},
  {name:"بورفؤاد المركزي",gov:"بورسعيد",type:"مركزي",area:"بورفؤاد",address:"منطقة العبور - تعاونيات بورفؤاد",phone:"066/3400849"},
  {name:"الزرقا المركزي",gov:"دمياط",type:"مركزي",area:"الزرقا",address:"ش النور",phone:"057/3858567 - 2852005"},
  {name:"فارسكور المركزي",gov:"دمياط",type:"مركزي",area:"فارسكور",address:"طريق 5 الحديث",phone:"057/3440315 - 3442354"},
  {name:"كفر سعد المركزي",gov:"دمياط",type:"مركزي",area:"كفر سعد",address:"كفر سعد",phone:"057/3602633 - 3600449"},
  {name:"أجا المركزي",gov:"الدقهلية",type:"مركزي",area:"أجا",address:"ش بورسعيد",phone:"050/6456965"},
  {name:"السنبلاوين المركزي",gov:"الدقهلية",type:"مركزي",area:"السنبلاوين",address:"أرض الجمال",phone:"050/6691601"},
  {name:"مستشفى طلبة البعوث",gov:"القاهرة",type:"تأمين صحي",area:"الوايلي",address:"ش الفردوس امتداد أحمد سعيد",phone:"26858574 - 26859637"},
  {name:"أطفال مصر",gov:"القاهرة",type:"تأمين صحي",area:"السيدة والقلعة",address:"ميدان أبو الريش - مصر القديمة",phone:"23655009"},
  {name:"مستشفى شبرا للتأمين الصحي",gov:"القاهرة",type:"تأمين صحي",area:"شبرا",address:"5 ش المستشفى من ش الترعة البولاقية",phone:"22366961"},
  {name:"مستشفى مدينة نصر للتأمين الصحي",gov:"القاهرة",type:"تأمين صحي",area:"مدينة نصر",address:"ش الطيران - رابعة العدوية",phone:"22611054"},
  {name:"مستشفى المقطم للتأمين الصحي",gov:"القاهرة",type:"تأمين صحي",area:"مصر القديمة",address:"23 ش مجرى العيون - حدائق زينهم",phone:"25314552 - 23642533"},
  {name:"مبرة طنطا",gov:"الغربية",type:"تأمين صحي",area:"طنطا",address:"ش الكنيسة الشرقي متفرع من ش الجيش",phone:"3342428"},
  {name:"الهلال",gov:"المنوفية",type:"تأمين صحي",area:"شبين الكوم",address:"ش أحمد عرابي بجوار الجامع العباسي",phone:"048/222206"},
  {name:"السلام",gov:"بني سويف",type:"تأمين صحي",area:"بني سويف",address:"ش عبد السلام عارف - كورنيش النيل",phone:"082/2352767"},
  {name:"سوزان مبارك",gov:"المنيا",type:"تأمين صحي",area:"المنيا",address:"ش عدنان المالكي - أرض سلطان",phone:"086/2367730"},
  {name:"مستشفى النساء والولادة",gov:"أسيوط",type:"نساء وولادة",area:"غرب أسيوط",address:"ش 26 يوليو",phone:"2375689 - 2334022"},
  {name:"مستشفى أطفال مطروح",gov:"مطروح",type:"أطفال",area:"مطروح",address:"ش محطة السكة الحديد بجوار مجلس المدينة",phone:"4932291"},
  {name:"مستشفى أطفال الرمل",gov:"الإسكندرية",type:"أطفال",area:"شرق",address:"6 ش محمد فريد - بولكلي",phone:"03/5433663"},
  {name:"مستشفى القاهرة للأمراض الجلدية",gov:"القاهرة",type:"جلدية",area:"السيدة زينب",address:"1 ش الحوض المرصود",phone:"23959168"},
  {name:"مركز أورام السلام",gov:"القاهرة",type:"أورام",area:"السلام",address:"مدينة السلام - أول طريق بلبيس الصحراوي",phone:"22797923 - 22797925"},
  {name:"مركز أورام ناصر",gov:"القاهرة",type:"أورام",area:"الساحل",address:"1351 كورنيش النيل - شبرا",phone:"22039164 - 22039261"}
];

const $ = id => document.getElementById(id);
const govs = [...new Set(hospitals.map(h=>h.gov))].sort((a,b)=>a.localeCompare(b,'ar'));
const types = [...new Set(hospitals.map(h=>h.type))].sort((a,b)=>a.localeCompare(b,'ar'));

govs.forEach(g => $("govFilter").insertAdjacentHTML("beforeend", `<option>${g}</option>`));
types.forEach(t => $("typeFilter").insertAdjacentHTML("beforeend", `<option>${t}</option>`));

$("totalCount").textContent = hospitals.length;
$("govCount").textContent = govs.length;
$("publicCount").textContent = hospitals.filter(h=>["عام","تعليمي","مركزي","تأمين صحي"].includes(h.type)).length;

function render(){
  const q = $("searchInput").value.trim().toLowerCase();
  const gov = $("govFilter").value;
  const type = $("typeFilter").value;
  const data = hospitals.filter(h => {
    const hay = `${h.name} ${h.gov} ${h.type} ${h.area} ${h.address}`.toLowerCase();
    return (!q || hay.includes(q)) && (!gov || h.gov===gov) && (!type || h.type===type);
  });
  $("resultsInfo").textContent = `تم العثور على ${data.length} نتيجة`;
  $("empty").hidden = data.length !== 0;
  $("cards").innerHTML = data.map(h => `
    <article class="card">
      <div class="card-top"><h3>${h.name}</h3><span class="tag">${h.type}</span></div>
      <div class="meta">
        <div>📍 ${h.gov} — ${h.area}</div>
        <div>🏠 ${h.address}</div>
        <div class="phone">☎ ${h.phone}</div>
      </div>
      <div class="card-actions">
        <a class="action primary" href="tel:${h.phone.replace(/[^0-9+]/g,'')}">اتصال</a>
        <a class="action" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.name+' '+h.address+' '+h.gov+' مصر')}">الخريطة</a>
      </div>
    </article>`).join("");
}
["searchInput","govFilter","typeFilter"].forEach(id => $(id).addEventListener("input", render));
$("resetBtn").addEventListener("click",()=>{ $("searchInput").value=""; $("govFilter").value=""; $("typeFilter").value=""; render(); });
render();
