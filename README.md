# KiberPróba — oktató weboldal

A KiberPróba kiberbiztonsági gyakorlórendszer nyilvános, oktató weboldala.
Statikus oldal: GitHub + Cloudflare Pages páros, a `main` ágra töltött
módosítás automatikusan élesedik.

## Szerkezet

| Útvonal | Tartalom |
|---|---|
| `/` | Főoldal — három célcsoport útvonala, első lépések |
| `/maganember/` | Tananyag magánembereknek |
| `/vallalkozas/` | Tananyag egyéni vállalkozóknak, kis cégeknek |
| `/nagyceg/` | Bemutatkozó nagyobb cégeknek |
| `/onellenorzes/` | 8 kérdéses biztonsági miniteszt (kliensoldali, pontoz + tanácsot ad) |
| `/atveres-galeria/` | Kitalált adathalász példák a felismerési jelekkel |
| `/ellenorzolistak/` | Kipipálható, nyomtatható ellenőrzőlisták |
| `/tippek/` | Heti biztonsági tipp rovat |
| `/videok/` | TikTok / Reels / YouTube videók — kattintásra töltődő beágyazás |
| `/demo/` | A KiberPróba ingyenes demója (önálló HTML) |
| `/impresszum/`, `/adatkezeles/` | Jogi oldalak (élesítés előtt az üzemeltetői adatok kitöltendők — TODO) |
| `FORRASOK.md` | Forrásjegyzék: minden felhasznált/hivatkozott forrás jogalapja |

## Adatvédelem (GDPR) — tervezési alapelvek

- Nincs süti, nincs követőkód, nincs analitika.
- Nincs harmadik feles kérés: rendszerbetűk, saját CSS/JS, nincsenek külső képek.
- A videók csak kattintásra töltődnek be (kétkattintásos beágyazás),
  YouTube esetén a `youtube-nocookie` tartományról.
- A teszt és a listák adatai nem hagyják el a látogató eszközét.

**Új funkció bevezetése előtt** ellenőrizd, hogy a fenti elvek nem sérülnek;
ha igen, előbb frissítsd az `/adatkezeles/` oldalt.

## Tartalom frissítése

Minden oldal egyszerű HTML-fájl a megfelelő mappában:

- **Szöveg javítása:** nyisd meg az adott `index.html`-t, módosítsd, töltsd
  fel a GitHubra (webes felületen vagy git-tel) — a Cloudflare Pages
  1–2 percen belül automatikusan közzéteszi.
- **Új heti tipp:** a `/tippek/index.html`-ben másold le az egyik meglévő
  `card` blokkot a lista elejére, és írd át a szövegét.
- **Új videó:** a `/videok/index.html`-ben a megfelelő helykitöltő
  `data-video-id="PELDA_ID"` értékét cseréld a videó azonosítójára
  (YouTube: a videó URL-jében a `v=` utáni rész; TikTok: a videó hosszú
  száms azonosítója; Instagram: a reel kódja). Csak saját csatornára
  feltöltött videót ágyazz be (lásd FORRASOK.md 5. pont).
- **Új átverés-példa:** az `/atveres-galeria/index.html`-ben másold le az
  egyik `scam` blokkot. Csak kitalált példa kerülhet fel, valós üzenetet
  ne másolj be; a felismerési jeleket mindig töltsd ki.
- **Demó frissítése:** a demó HTML-jét cseréld le a `/demo/index.html`
  fájlra.

## Saját domain hozzákapcsolása (későbbi lépés)

Ha a domain (pl. kiberproba.hu) a Cloudflare-ben van regisztrálva vagy
oda van irányítva a DNS-e, a kapcsolás egyetlen beállítás:

1. Cloudflare irányítópult → **Workers & Pages** → a `kiberproba` projekt.
2. **Custom domains** fül → **Set up a custom domain**.
3. Írd be a domaint (és ha kell, a `www` változatot is külön).
4. A Cloudflare automatikusan létrehozza a szükséges DNS-rekordot és az
   SSL-tanúsítványt — további teendő nincs, az oldal percek alatt elérhető
   a saját domainen.

Ha a domain másik regisztrátornál van, előbb a domain névszervereit kell
a Cloudflare-re irányítani (a Cloudflare a hozzáadáskor végigvezet rajta),
utána a fenti lépések érvényesek.

## Élesítés előtti teendők (TODO)

- [ ] Impresszum üzemeltetői adatainak kitöltése (`/impresszum/`)
- [ ] Adatkezelési tájékoztató 1. pontjának kitöltése (`/adatkezeles/`)
- [ ] Saját domain hozzákapcsolása (fent)
- [ ] Valódi videók beillesztése (`/videok/`)

## Nyitott tartalmi teendők (belső jegyzet)

- **Üzemeltetői adatok**: az impresszum és az adatkezelési tájékoztató a valós
  üzemeltetői adatokat (név, székhely, nyilvántartási szám, adószám, e-mail,
  telefon) a kereskedelmi induláskor kapja meg; a nyilvános oldalakon ezek
  helyén jelenleg semleges „közzététel induláskor" szöveg áll.
- **Céges kapcsolati e-mail**: a nagyceg oldalon a kapcsolati elérhetőség
  szintén az induláskor kerül ki.
