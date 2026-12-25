// KiberPróba önellenőrző miniteszt — teljesen kliensoldali.
// A válaszok sehova nem kerülnek elküldésre, semmi nem tárolódik.
(function () {
  var QUESTIONS = [
    {
      q: "Ugyanazt a jelszót használod több fontos fiókhoz (e-mail, közösségi oldal, bank)?",
      options: [
        { t: "Igen, szinte mindenhol ugyanazt", s: 0, tip: "Ez a legnagyobb kockázat: ha egy helyről kiszivárog, minden fiókod nyílik vele. Kezdd az e-mail fiókoddal: kapjon saját, erős jelszót, és használj jelszókezelőt." },
        { t: "Néhány helyen igen, a fontosaknál nem", s: 1, tip: "Jó irány — a maradék átfedéseket is érdemes felszámolni, elsőként az e-mail és a közösségi fiókoknál." },
        { t: "Nem, minden fiókomhoz külön jelszavam van", s: 2 }
      ]
    },
    {
      q: "Be van kapcsolva a kétlépcsős azonosítás (2FA) az e-mail és a közösségi fiókjaidban?",
      options: [
        { t: "Nem, vagy nem tudom, mi az", s: 0, tip: "A kétlépcsős azonosítás további védelmet nyújt a fióklopások ellen: a lopott jelszó önmagában nehezebben használható — bár bizonyos második faktorok és a már aktív munkamenetek is támadhatók. Kapcsold be először az e-mail fiókodban — azzal lehet a többi jelszót is visszaállítani. Ha elérhető, válassz adathalászatnak ellenálló azonosítást, például passkey-t vagy biztonsági kulcsot." },
        { t: "Néhány fiókban igen", s: 1, tip: "Terjeszd ki a banki, közösségi és munkahelyi fiókokra is — jellemzően 2 perc fiókonként." },
        { t: "Igen, minden fontos fiókban", s: 2 }
      ]
    },
    {
      q: "Kapsz egy SMS-t: „Csomagja kézbesítése sikertelen, fizessen 390 Ft díjat“ egy linkkel. Mit teszel?",
      options: [
        { t: "Rákattintok és kifizetem, kis összeg", s: 0, tip: "Ez a leggyakoribb csaló SMS. A futárok nem kérnek kártyaadatot SMS-linken. A csomagot mindig a futárcég saját alkalmazásában vagy weboldalán ellenőrizd — ne a kapott linken." },
        { t: "Megnézem, ki a feladó, és ha gyanús, törlöm", s: 1, tip: "Jó az óvatosság — de a feladó neve hamisítható. A biztos módszer: sose a linkről indulj, hanem magad nyisd meg a szolgáltató hivatalos oldalát." },
        { t: "Törlöm, és ha várok csomagot, a futár saját appjában ellenőrzöm", s: 2 }
      ]
    },
    {
      q: "Milyen gyakran frissül a telefonod és a számítógéped rendszere?",
      options: [
        { t: "Halogatom, amíg lehet", s: 0, tip: "A frissítések többsége biztonsági javítás. Kapcsold be az automatikus frissítést — ezzel egy egész támadástípus szűnik meg." },
        { t: "Időnként rányomok, amikor eszembe jut", s: 1, tip: "Állítsd automatikusra, így nem múlik a memóriádon." },
        { t: "Automatikusan frissül minden", s: 2 }
      ]
    },
    {
      q: "Van biztonsági mentésed a fontos képeidről, irataidról?",
      options: [
        { t: "Nincs, minden egy eszközön van", s: 0, tip: "Egy zsarolóvírus vagy elveszett telefon mindent vihet. Kezdd egy külső meghajtóra vagy felhőbe mentett másolattal a legfontosabbakról." },
        { t: "Van, de régi / nem ellenőrzöm", s: 1, tip: "A mentés csak akkor ér valamit, ha vissza is állítható. Próbáld ki egyszer, és állíts be rendszeres, automatikus mentést." },
        { t: "Igen, rendszeres és ellenőrzött mentésem van", s: 2 }
      ]
    },
    {
      q: "Egy ismerősöd üzenetben azt írja: „küldd el gyorsan a kódot, amit SMS-ben kapsz, bajban vagyok“. Mit teszel?",
      options: [
        { t: "Elküldöm, segíteni kell", s: 0, tip: "Soha ne küldj el belépési kódot senkinek — ez a fióklopás klasszikus trükkje, és az „ismerős“ fiókját valószínűleg már feltörték. Hívd fel az ismerősödet a megszokott számán." },
        { t: "Visszakérdezek üzenetben, hogy tényleg ő az-e", s: 1, tip: "Az óvatosság jó, de ugyanabban az üzenetben a csaló is válaszolhat. Mindig másik csatornán — telefonhívással — ellenőrizz." },
        { t: "Felhívom telefonon, és kódot semmiképp nem küldök", s: 2 }
      ]
    },
    {
      q: "Nyilvános wifire (kávézó, reptér) hogyan csatlakozol?",
      options: [
        { t: "Automatikusan, és intézem rajta a banki ügyeimet is", s: 0, tip: "Nyilvános wifin ne bankolj és ne lépj be fontos fiókokba — a mobilneted biztonságosabb. Érzékeny ügyeket halassz otthoni hálózatra." },
        { t: "Használom, de banki dolgot nem intézek rajta", s: 1 },
        { t: "Inkább mobilnetet használok, vagy VPN-nel csatlakozom", s: 2, tip: "A mobilnet a legegyszerűbb biztonságos választás. Ha VPN-t használsz: a VPN a kapcsolatodat védi, de egy hamis oldalt nem tesz megbízhatóvá — a webcímet ott is ellenőrizd." }
      ]
    },
    {
      q: "A bankod nevében hívnak: „gyanús tranzakció miatt utald át a pénzed egy biztonságos számlára“. Mit teszel?",
      options: [
        { t: "Együttműködöm, a bank biztos jobban tudja", s: 0, tip: "Pénzt „biztonságos számlára“ a bank sosem kér átutalni — az ilyen kérés minden esetben csalás. Tedd le, és hívd vissza a bankot a bankkártyád hátoldalán szereplő számon." },
        { t: "Kérek egy visszahívható számot és ellenőrzöm", s: 0, crit: true, tip: "A hívó által adott szám semmit nem bizonyít — a csaló a saját számát adja meg, és azon „megerősíti“ magát. Tedd le, és a helyes számot önállóan keresd meg: a bankkártyád hátoldalán vagy a bank hivatalos oldalán." },
        { t: "Leteszem, és a kártyám hátoldalán lévő számon hívom a bankot", s: 2 }
      ]
    }
  ];

  var form = document.getElementById("quiz-form");
  var result = document.getElementById("quiz-result");
  if (!form) return;

  QUESTIONS.forEach(function (item, qi) {
    var box = document.createElement("div");
    box.className = "quiz-q";
    var h = document.createElement("h3");
    h.textContent = (qi + 1) + ". " + item.q;
    box.appendChild(h);
    item.options.forEach(function (opt, oi) {
      var label = document.createElement("label");
      var input = document.createElement("input");
      input.type = "radio";
      input.name = "q" + qi;
      input.value = oi;
      label.appendChild(input);
      label.appendChild(document.createTextNode(opt.t));
      box.appendChild(label);
    });
    form.appendChild(box);
  });

  document.getElementById("quiz-submit").addEventListener("click", function () {
    var total = 0, max = QUESTIONS.length * 2, tips = [], missing = [], crits = [];
    QUESTIONS.forEach(function (item, qi) {
      var sel = form.querySelector('input[name="q' + qi + '"]:checked');
      if (!sel) { missing.push(qi + 1); return; }
      var opt = item.options[parseInt(sel.value, 10)];
      total += opt.s;
      if (opt.crit) crits.push(qi + 1);
      if (opt.tip) tips.push({ q: qi + 1, tip: opt.tip });
    });
    if (missing.length) {
      alert("Még hiányzik válasz ezeknél a kérdéseknél: " + missing.join(", "));
      return;
    }
    var pct = Math.round((total / max) * 100);
    var level, summary;
    if (pct >= 85) {
      level = "Erős védelem";
      summary = "A válaszaid alapján jó biztonsági szokásokat alkalmazol; ez az önellenőrzés nem teljes körű kockázatfelmérés. A finomhangoláshoz nézd át az alábbi megjegyzéseket, és tartsd meg a jó gyakorlatokat.";
    } else if (pct >= 55) {
      level = "Jó alapok, vannak rések";
      summary = "Sok mindent jól csinálsz, de van néhány pont, ahol egyetlen rossz kattintás is elég lehet. Az alábbi tanácsok a leggyengébb pontjaidra vonatkoznak.";
    } else if (pct >= 30) {
      level = "Sebezhető";
      summary = "Több alapvető védelem hiányzik — de jó hír, hogy a legfontosabbak percek alatt beállíthatók. Kezdd az alábbi lista elejéről.";
    } else {
      level = "Kiemelt kockázat";
      summary = "Több olyan szokásod is van, amelyet a csalók rendszeresen kihasználnak. Ne aggódj: az alábbi lépések sorrendben, egy délután alatt sokat javítanak a helyzeten.";
    }
    var warn = document.getElementById("quiz-crit");
    if (!warn) {
      warn = document.createElement("div");
      warn.id = "quiz-crit";
      warn.className = "callout";
      warn.style.borderColor = "#b3261e";
      warn.style.background = "#fdf3f2";
      result.insertBefore(warn, document.getElementById("quiz-summary"));
    }
    if (crits.length) {
      warn.style.display = "block";
      warn.innerHTML = "<p><strong>⚠ Kritikus figyelmeztetés:</strong> a banki hívásos kérdésben a hívó által megadott szám visszahívását választottad. Ez az egy szokás önmagában súlyos kockázat: a csaló a saját számát adja meg, és azon „megerősíti“ magát. A bank számát mindig önállóan keresd meg — a kártyád hátoldalán vagy a bank hivatalos oldalán. A pontszámod ettől függetlenül is lehet magas, de ez a hiba a valóságban egyetlen hívással is kárt okozhat.</p>";
    } else {
      warn.style.display = "none";
    }
    result.style.display = "block";
    document.getElementById("quiz-score").textContent =
      "Eredményed: " + total + " / " + max + " pont (" + pct + "%) — " + level;
    document.getElementById("quiz-bar").style.width = pct + "%";
    document.getElementById("quiz-summary").textContent = summary;
    var ul = document.getElementById("quiz-tips");
    ul.innerHTML = "";
    if (tips.length === 0) {
      var li = document.createElement("li");
      li.textContent = "Minden válasznál a legbiztonságosabb megoldást választottad. Így tovább!";
      ul.appendChild(li);
    }
    tips.forEach(function (t) {
      var li = document.createElement("li");
      li.textContent = t.tip;
      ul.appendChild(li);
    });
    result.scrollIntoView({ behavior: "smooth" });
  });
})();
