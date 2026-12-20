# PUNA

## 2026-12-20 — Struktura e projektit

- U krijua `C:\Users\1\Desktop\firmat\ellys-events`.
- Serveri Express, `data/site.json`, paneli, faqet `/`, `/services`, `/galerie`, `/avis`, `/contact`, `/admin`.
- Pa Supabase. Pa foto reale. Tekstet janë vendmbajtëse.
- Porti i nisjes lokale: 4007. Porti 3999 nuk u prek.

## 2026-12-20 — Faqja e shërbimeve, sfondi, muzika

- `public/services.html`, `public/js/services.js`, `public/css/site.css`: faqja e shërbimeve me hero, 6 skeda, foto, video Pexels dhe buton te /contact.
- Sfond liri dhe qoshe të lehta te faqet publike. Paneli mbetet i lexueshëm.
- Muzika: butoni ♫ poshtë djathtas, fikur derisa klikohet. Ngarkimi te skeda Vidéos (`server.js`, `owner-store.js`, `public/js/admin.js`, `public/js/common.js`).
- U provua: 6 skedat, fotot, videot, muzika (volumi 0.3, loop), menuja në telefon, filtrat e galerisë, forma e kontaktit. Porti 3999 nuk u ndal. Serveri i Elly u rinis vetëm në 4007.

## 2026-12-20 — Teksti i biznesit

- `public/js/home.js`, `public/index.html`: intro «L'Art de la Décoration Événementielle», seksioni Notre Maison, rreshtat e gjashtë kartave.
- `public/js/services.js`: titujt dhe listat e gjashtë kategorive, siç u dhanë.
- `public/contact.html`: paragrafi i konsultimit.
- `public/js/contact.js`, `public/js/gallery.js`: emrat e kategorive në frëngjisht.
- `public/css/site.css`: ndarës me romb dhe shkëlqim i lehtë te butoni.
- U provua në faqe: intro, shtëpia, gjashtë skedat me foto dhe video, kontakti, filtri i galerisë, menuja në 390px. Porti 3999 nuk u prek.

## 2026-12-20 — Muzikë për çdo kategori

- `public/js/services.js`: secila skedë ka këngën e vet. Dasmat dhe corporate janë valse musette. Të tjerat këndohen frëngjisht.
- `public/js/common.js`: ndërrimi i këngës kur ndërrohet skeda, nëse muzika është ndezur. Pianoja e vjetër nuk vihet më vetë.
- U provua: Sylviane po luante, pastaj Fiançailles kaloi te À la claire fontaine pa e ndalur. Butoni Réserver mbetet te /contact. Porti 3999 nuk u prek.

## 2026-12-20 — Dy video për kategori

- `public/js/services.js`: secila skedë ka dy video të ndryshme, jo një klip të shkurtër.
- `public/css/site.css`: dy videot qëndrojnë krah njëra-tjetrës, në telefon njëra poshtë tjetrës.
- U lexuan kohët në faqe: dasma 15s dhe 13s, fejesa 15s dhe 28s, ditëlindja 15s dhe 14s, baby shower 15s dhe 13s, ceremonia 16s dhe 16s, corporate 15s dhe 15s. Réserver mbetet te /contact. Porti 3999 nuk u prek.

## 2026-12-20 — Muzikë instrumentale, vetëm kur ndërrohet kategoria

- `public/js/services.js`: këngët e kënduara u hoqën. Secila kategori ka një instrumentale që i shkon.
- `public/js/common.js`: muzika nuk niset vetë. Nis vetëm kur ndërrohet kategoria. Butoni ♫ nuk e detyron para asaj.
- U provua: në hapje ishte e heshtur. Fiançailles nisi Wallpaper. Anniversaires kaloi te Cheery Monday dhe po luante. Réserver mbetet te /contact. Porti 3999 nuk u prek.

## 2026-12-20 — Video vetëm me dekor

- `public/js/services.js`: videot me njerëz u hoqën. Secila kategori ka dy video dekor, pa njerëz.
- U panë kuadrot: skenë me lule, tavolinë e bardhë, qirinj, ballona, tortë, hark floral. Réserver mbetet te /contact. Porti 3999 nuk u prek.

## 2026-12-20 — Galeria

- `public/gallery.html`, `public/js/gallery.js`, `public/css/site.css`: hero, filtra, 18 foto, dritarja e fotos, 4 video, butoni i devisë.
- Fotot e Unsplash dalin vetëm kur galeria e pronarit është bosh. Ngarkimet e panelit i zëvendësojnë.
- U provua: Mariages + 2025 + Mars = 1 foto. Baby Showers + 2024 + Janvier = « Aucune photo pour cette sélection ». Shigjetat dhe Escape e mbyllin dritaren. 4 kolona në 1280px, 2 në 390px. Menuja hapet. Devis shkon te /contact. Porti 3999 nuk u prek.

## 2026-12-20 — Anglishtja

- Butoni EN ndërronte menunë, tekstet e trupit mbeteshin frëngjisht sepse ishin të shkruara fikse.
- `gallery.js`, `home.js`, `services.js`, `contact.js`, `common.js`, `translations.json`, faqet: EN tregon anglisht, FR kthen frëngjishten.
- U provua te 4007: galeria « Our Gallery », filtri Weddings + 2025 + March = 1 foto. Shërbimet « Prestige Weddings ». Kreu « The Art of Event Decoration ». Kontakti « Ready to bring… » dhe « Weddings ». FR kthen « Notre Galerie » dhe « Mariages ». Muzika nuk nisi vetë. Porti 3999 nuk u prek.

## 2026-12-20 — Invitations

- Faqe e re `/invitations`: 30 modele HTML/CSS, 5 për kategori, formular i gjallë, pamje e plotë, printim A5.
- Lidhja « Invitations » u shtua te menuja e faqeve publike, mes Galerie dhe Avis.
- Paneli: skeda Invitations, me Afficher/Masquer dhe Monter/Descendre. `custom` mbetet bosh për modele të ardhshme.
- Serveri i Elly u rinis në 4007 që të hapet rruga e re. Porti 3999 nuk dëgjonte dhe nuk u nis.
- U provua: 6 kategori × 5 modele. Shkrimi « Elly & Naser » doli menjëherë te karta. Printimi thërret dritaren e shfletuesit. Fiançailles te shërbimet mbetet « Unforgettable Engagements » dhe /contact. Galeria mbetet 18 foto.

## 2026-12-20 — Paneli i plotë

- Tekstet e faqeve lexohen nga `site.json` përmes `GET /api/content`. Paneli i shkruan.
- Kreu, shërbimet, galeria, kontakt, muzika, ftesat dhe skeda e re Paramètres ndryshohen nga `/admin`.
- Serveri i Elly u rinis në 4007 që të hyjnë rrugët e reja. Porti 3999 nuk u prek.
- U provua: kreu FR « L'Art de la Décoration Événementielle », hero « ELLY'S EVENTS ». Shërbimet EN « Prestige Weddings », 2 video, muzika e heshtur, rezervimi te /contact. Ftesat: 6 kategori, teksti « Camille & Julien ». Kontakti: « Téléphone », buxhetet, Lyon. Emri i testit « Elly Test » u kthye te « ELLY'S EVENTS ».

## 2026-12-20 — Ftesat e reja

- 30 kartat u rindërtuan. Secila kategori ka ngjyrë, ornamente dhe tekst të vetin.
- Teksti i ftesës lexohet nga `site.json` (`pages.invitations.samples`). Paneli e ndryshon.
- Printimi mban kornizën. Më parë `box-shadow: none` e fshinte.
- U provua te 4007: 6 kategori duken ndryshe. « Elly & Naser » del te karta. EN e kthen fjalinë. 5 modele. Plein écran dhe printimi thirren. Porti 3999 nuk u prek.

## 2026-12-20 — Gjashtë ftesa për kategori

- U kërkua në rrjet: Atelier Isabey (dantellë ari, Art Déco), Eventizer (hark or-rose, déco pop, mobile blush, hark i shenjtë, ardoise).
- Secila kategori ka 6 modele. I gjashti: Art Déco, Arche Or Rose, Déco Pop, Mobile Blush, Arche Sacrée, Ardoise & Argent.
- Ylli u hoq nga kurora. Në mes është një lule.
- U provua te 4007: martesa 6 emra, përfshirë Art Déco. Ditëlindja 6, përfshirë Déco Pop. Porti 3999 nuk u prek.

## 2026-12-20 — Ftesa në telefon

- Në telefon karta mbetet në përpjesëtimin A5 dhe zvogëlohet e tëra. Shiriti i artë qëndron poshtë, data dhe vendi mbeten sipër.
- U mat te 390 px: shiriti nuk e prek RSVP-në. Në desktop karta mbetet 559 px, pa zvogëlim. Porti 3999 nuk u prek.

## 2026-12-20 — Krejt faqja e ftesave në telefon

- Në 390 px: menuja, titulli, 6 kategoritë, 6 modelet, karta, formulari, dy butonat dhe fundi i faqes rrinë në ekran. Muzika qëndron në shirit, nuk mbulon fushat.
- Nuk ka rrëshqitje anash. Porti 3999 nuk u prek.

## 2026-12-20 — Pa rrathë në ftesa

- U hoqën rrathët nga kurora, dantella, qoshet dhe pikat e sfondit.
- Martesa mban kurorë gjethesh, dantellë, kornizë dhe shirit ari.
- U mat te karta: 0 elemente rreth. Porti 3999 nuk u prek.

## 2026-12-20 — Ftesa si Noiart

- U pa katalogu i Noiart: kornizë e hollë e zezë, gjethe, iniciale, shirit i bardhë, emra me shkrim dore.
- Karta e Elly tani është e bardhë, me atë kornizë, gjethe jeshile, iniciale C J dhe shirit sateni. Nuk ka rrathë.
- U pa te 4007. Porti 3999 nuk u prek.

## 2026-12-20 — Ikona PWA, logoja Tixhe Decor

- `public/icons/icon-512.png` dhe `icon-192.png`: logoja rrethore, e qendërzuar, sfond i zi.
- U shtua `manifest.json`, `sw.js`, etiketat në 7 faqet HTML, dhe regjistrimi te `common.js`.
- Nuk u bë build. Porti 3999 nuk u prek.

## 2026-12-20 — Ftesa luksoze, 5 për kategori

- Çdo kategori ka 5 modele me sfond, lule ose motive, dhe kornizë të ndryshme.
- U pa te 4007: martesë, fejesë, ditëlindje, baby, ceremoni, korporatë. Butonat e kategorive dhe FR punojnë.
- Porti 3999 nuk u prek. Serveri i 4007 ishte i fikur; u nis përsëri.
