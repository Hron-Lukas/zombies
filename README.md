# Mrtvé město — zombie FPS

3D first-person střílečka do prohlížeče. Procházíš opuštěným nočním městem a bráníš se
nekonečným vlnám zombíků. Postaveno na **three.js r187**, bez herního enginu — stačí prohlížeč.

## Spuštění

Nejjednodušší cesta — hra funguje i po otevření souboru přímo z disku:

```bash
npm install
npm run build
# pak otevři index.html v prohlížeči (funguje i file://)
```

Nebo přes lokální server:

```bash
npm run serve
# → http://localhost:8123
```

> Po každé změně ve `src/` je potřeba spustit `npm run build` (esbuild sestaví
> `dist/bundle.js`). Bundle je IIFE, takže nepotřebuje server ani modulové importy.

## Ovládání

| Vstup | Akce |
| --- | --- |
| WASD / šipky | Pohyb |
| Myš | Míření |
| Levé tlačítko | Střelba |
| Pravé tlačítko | Zaměření (ADS) |
| R | Nabít |
| G / prostřední tlačítko | Hod granátem |
| F | Zapnout / vypnout svítilnu |
| Shift | Sprint |
| Mezerník | Skok |
| 1 / 2 / 3, kolečko | Změna zbraně |
| M | Zapnout / vypnout zvuk |
| 1 – 3 (volba vylepšení) | Výběr karty mezi vlnami |
| Esc | Pauza a nastavení |

Na počítači se po spuštění zamkne kurzor. Esc hru pozastaví a odemkne ho.
Na **mobilu a tabletu** se v náhledu (šířka obrazovky nebo dotykový ukazatel) automaticky
zapne dotykové ovládání: vlevo dole joystick pro pohyb, tažením po obrazovce míříš,
vpravo dole tlačítka pro palbu, zaměření, skok, přebití, granát, svítilnu a změnu
zbraně. V prohlížeči se po spuštění pokusí otevřít celou obrazovku a zamknout orientaci
na šířku (pokud zařízení podporuje).

## Co hra obsahuje

- **Nekonečné vlny** — každá vlna přináší víc zombíků, kteří jsou rychlejší a odolnější.
  Mezi vlnami se doplní zdraví a hra oznámí „VLNA VYČIŠTĚNA“.
- **Vylepšení mezi vlnami** — po každé přežité vlně si vybereš jednu ze tří trvalých
  výhod (zdraví, odolnost, rychlost přebíjení, poškození, headshoty, pohyb, munice).
  Volba zastaví hru, jde kliknout i stisknout <kbd>1</kbd>–<kbd>3</kbd>; stacking
  ukazuje úroveň a svět se rozjede až po volbě. Podporuje různé styly hraní.
- **Tři mapy k výběru** — v menu klikneš na *Mrtvé centrum* (hustá 5×5 zástavba), *Spálené předměstí* (4×4, široké ulice a rumiště) nebo *Průmyslový sever* (6×6, těsné uličky a víc barelů). Každá mapa mění půdorys, výšky budov, palety, mlhu, měsíc i lampy; volba se ukládá do `localStorage` a hned v menu je vidět náhled nového města. Start je vždy na čisté křižovatce a mapu jde změnit i z pauzy nebo obrazovky smrti.
- **Tři obtížnosti** — v menu vybíráš mezi *Přežít* (méně, slabší a pomalejší horda,
  víc léčby i dropů), *Normální* (referenční vyvážení) a *Apokalypsa* (hustší, tužší
  a rychlejší horda, míň dropů i léčby). Obtížnost násobí rozpočet a strop vlny, zdraví,
  poškození i rychlost zombíků a promítá se do léčby mezi vlnami a šance na dropy.
  **Apokalypsa navíc vysílá sebevražedné létající drony.** Volba se ukládá do
  `localStorage`, je vidět v pauze i na obrazovce smrti.
- **Osobní rekord** — nejlepší počet přežitých vln a zabití se ukládá do `localStorage`
  zvlášť pro každou obtížnost a zobrazuje v menu i na obrazovce smrti (nový rekord se zvýrazní).
- **Boss vlny každých 5 vln** — obří Řezník s vlastním pruhem zdraví, silnějším úderem
  a hromadou doprovodu. Za jeho zabití dostaneš zdraví a munici.
- **Déšť a bouře** — 1500 dešťových čar, vzdálené blesky, které na okamžik osvítí celé
  město, a navazující hrom. Atmosféra se mění i během menu.
- **Tři typy zombíků** — pomalý *walker*, rychlý *runner* a tlustý *brute* s velkým
  zdravím i poškozením. Všichni mají stavový automat rise → chase → attack → dying → dead,
  separaci (nelepí se do sebe) a pojistku proti zaseknutí.
- **Tři zbraně** — pistole (nekonečná rezerva), útočná puška a brokovnice. Data-driven
  definice, hitscan se spreadem a bloomem, zpětný ráz, přebíjení a rozdílné chování
  v zaměření.
- **Svítilna na zbrani** — každá zbraň má podvěsnou svítilnu s vlastním kuželem světla,
  který se hýbe s recoilem, přebíjením i zaměřením. Stiskem <kbd>F</kbd> ji zapneš nebo
  vypneš; stav se pamatuje mezi hrami. V dešti a tmě je to nejlepší způsob, jak najít
  zombíka dřív, než najde tebe — a v HUDu je vidět, jestli svítí.
- **Headshoty** — zásah do hlavy dává výrazně vyšší poškození; přesnost a počet headshotů
  se počítají do statistik.
- **Plovoucí čísla poškození** — každý zásah ukáže reálné číslo nad tělem (headshot zlatě,
  zabití červeně s křížkem). Brokovnice sčítá peletu do jednoho čísla, takže se čísla
  nepřekrývají.
- **Indikátor směru zásahu** — červený oblouk na okraji obrazovky ukáže, ze které strany
  tě zombík zasáhl.
- **Značky hrozeb** — pulzující šipky u okrajů ukazují blízké zombíky, kteří jsou mimo
  výhled (za zády, po stranách); čím blíž jsou, tím jsou větší a neprůhlednější.
- **Výbušné barely** — v ulicích je podle mapy 26–40 rudých sudů s výstražným pruhem. Stačí je sestřelit:
  zásah odpálí oheň, kouř a rázovou vlnu, poškodí hordy v okolí (se vzdálenostním
  poklesem), zraní i hráče a řetězově odpálí barely v dosahu. Environmentální řešení
  chumlů, když už je jich moc.
- **Granáty** — zásoba 2–4 kusů (start 2, +1 za každou vlnu, občas padají z zombíků).
  Vržený granát letí obloukem, odráží se od země i zdí, výstražně bliká a po ~1,9 s
  vybuchne: se vzdálenostním poklesem čistí chumly, řetězí barely a zraňuje i hráče,
  který zůstane moc blízko. Řeší situace, kdy horda zatlačí do kouta.
- **Sebevražedné drony (Apokalypsa)** — na obtížnosti *Apokalypsa* přilétá každou
  vlnu letka malých kvadrokoptér. Letí nízko nad ulicí, vyhýbají se budovám, u hráče
  se na chvíli zastaví a výstražně pípají, pak se strmhlav vrhnou a vybuchnou. Výbuch
  zraňuje hráče i hordy a řetězí barely; dron jde sestřelit zbraní, ale jeho exploze
  u země bolí. Počet i odolnost rostou s číslem vlny, na radaru jsou žlutě (před
  útokem oranžově).
- **Radar** — kruhový radar vpravo nahoře se otáčí podle pohledu a v dosahu 40 m
  ukazuje blízké zombíky (červeně, boss větší), barely (oranžově), pickupy
  (zeleně/žlutě) a drony (žlutě/oranžově). Kreslí se 2D canvasem, takže nestojí
  žádný WebGL draw call.
- **Dropy** — z mrtvých zombíků padají lékárničky, náboje a občas granát
  (jeden instancovaný mesh).
- **Animace zombíků** — každý typ má vlastní siluetu (hubený skrčený runner, široký
  brute, řezník), trup se naklání podle pohybu, hlava sleduje hráče a útok má čitelný
  náběh i následný výpad. Vše procedurální, bez animačních klipů.
- **Atmosféra** — procedurální noční město (fasády, mokrý asfalt, auta, bariéry,
  blikající pouliční lampy), mlha, měsíční světlo se stíny a chladné protisvětlo, déšť,
  částice, instancované trasery, odskakující nábojnice, krevní louže, otřesy kamery
  a hit-stop. Zabití na okamžik zadrží čas, takže zásah má váhu; sprint jemně rozšíří
  zorné pole.
- **Filmový obraz** — scéna se vykresluje do HDR render targetu s 4× MSAA a přes
  vlastní post-processing: ACES tonemapping, split toning (studené stíny, teplá světla),
  jemná desaturace, viněta a filmové zrno. Procedurální IBL mapa dává realistické
  odlesky mokrému asfaltu, karoseriím i zbraním; fasády a země mají bump mapy.
- **Adaptivní zvuk** — vše syntetizované přes WebAudio: sběrnice SFX / ambient / hudba,
  městský reverb, basový dron sílí podle blízkosti hordy, boss přidá druhou vrstvu,
  ducking při řevu a stingeru, zrychlený tlukot srdce při nízkém zdraví a prostorové
  ozvučení podle vzdálenosti a směru.
- **UI česky** — HUD (zdraví, munice, vlna, zabití, crosshair, hitmarker), menu, pauza
  s nastavením citlivosti / otřesů / hlasitosti (ukládá se do localStorage), volba
  vylepšení, game over se statistikami, osobním rekordem a restartem. Persistentní HUD
  drží jen okraje obrazovky, střed hratelné plochy zůstává volný.

## Struktura projektu

```
index.html        HUD, menu, pauza, game over (HTML + CSS)
build.mjs         esbuild konfigurace → dist/bundle.js
src/
  main.js         boot, renderer, světla, smyčka, vlny, input, stavy hry, přepínání map
  city.js         definice MAPS, procedurální město, textury, collidery, lampy
  player.js       FPS pohyb, kolize, skok, regenerace, head-bob
  weapons.js      zbraně, hitscan, recoil, ADS, přebíjení, viewmodely
  zombies.js      horda přes InstancedMesh, FSM, spawn, poškození, boss
  difficulty.js   datová tabulka obtížností (rozpočet, zdraví, dropy, léčba)
  barrels.js      výbušné barely, řetězové exploze, area damage
  grenades.js     vržené granáty, oblouk/odrazy, časovaná exploze
  drones.js       sebevražedné létající drony (jen Apokalypsa), sestřel i nálet
  pickups.js      lékárničky, náboje a granáty
  perks.js        vylepšení mezi vlnami (nabídka, stacking, efekty)
  effects.js      částice, instancované trasery/nábojnice/krevní stopy, shake, hit-stop
  post.js         HDR render target + ACES, grading, viněta, zrno
  weather.js      déšť, blesky a osvětlení bouře
  hud.js          event-driven HUD, výběr mapy/obtížnosti a nastavení
  radar.js        kruhový radar (2D canvas, orientace podle pohledu)
  audio.js        procedurální WebAudio zvuky
  utils.js        pomocné funkce (RNG, kolize, matematika)
dist/bundle.js    sestavený výstup (generovaný, needitovat ručně)
```

## Technické poznámky

- Celá horda je vykreslená šesti `InstancedMesh` (torzo, hlava, ruce, nohy), takže
  90 zombíků stojí jen ~6 draw callů. Statická geometrie města je sloučená do několika
  meshů; déšť je jeden `LineSegments` objekt; pickupy, trasery, nábojnice, krevní stopy
  i všech 30 barelů mají každý jediný `InstancedMesh`. Tři meshe dronů (trup, rotory,
  oko) drží celou letku v **+3 draw callech**. Scéna se drží kolem **41–44 draw
  callů** a **~29 tis. trojúhelníků** i s bossem, bouří a plnou hordou (s letkou
  dronů +3; včetně fullscreen post-passu, který přidává jediný draw call).
- Post-processing jede v half-float HDR targetu; tonemapping dělá až fullscreen
  shader v `post.js`, materiály scény zůstávají v lineárním prostoru. Desktop používá
  2× MSAA; dotyková zařízení vypínají MSAA i filmové zrno. Post-pass čte HDR obraz
  jediným vzorkem na pixel a na dotyku se rozlišení omezuje na DPR 1 a stíny na 512 px.
- U `InstancedMesh` je nastavená statická obalová koule pro raycast — třída si jinak
  boundingSphere cachuje při prvním použití, což při spawnu s nulovými maticemi rozbíjí
  zásahy. Neměň to na `computeBoundingSphere()` za běhu.
- Mapa se přestavuje metodou `city.rebuild(def)`; city objekt i jeho pole `colliders`/`hitMeshes`
  zůstávají stejné, takže hráč, horda a zbraně drží platné reference. Staré geometrie,
  materiály i textury se při přepnutí uvolní, `barrels.rebuild()` znovu rozmístí sudy
  a `weapons.refreshTargets()` obnoví cíle hitscanu. Přestavba trvá ~70–130 ms.
- Obtížnost je jediná datová tabulka v `difficulty.js`; vlny, dropy i léčba čtou
  jen násobiče, takže přidání další obtížnosti nevyžaduje zásah do herní logiky.
- Výkon: separace hordy jede přes prostorovou mřížku (sousedé v 3×3 buňkách místo
  O(n²) přes celou hordou) a matice částí těla se skládají přímo (T · R · S), bez
  pomocného `Object3D` a quaternionu. Za běhu se tak nealokují nová pole ani objekty.
  Déšť má 700 kapek na dotykových zařízeních a 1 500 na desktopu, aby se snížilo
  CPU/GPU nahrávání dynamické geometrie na telefonech.
  90 zombíků stojí ~1,2 ms CPU na `horde.update` (z toho ~0,06 ms zápis matic) a hra
  drží 60 FPS; HUD zapisuje styly jen při změně a post-pass neprovádí zbytečný clear.
  Radar kreslí 20× za sekundu do 2D canvasu (~0,1 ms) a granáty mají pool čtyř
  meshů, takže prázdná ulice ani plná horda nestojí draw call navíc.
- Svítilna je jediné skutečné `SpotLight` navíc (bez stínové mapy), připnuté přímo
  k viewmodelu aktivní zbraně — světlo se tak hýbe s rukama, recoilem i ADS a po
  přepnutí zbraně se přesune na novou. Nestojí žádný draw call; zátěžový test
  85 zombíků + 8 dronů drží s ní i bez ní 60 FPS (p95 16,7 ms).
- Vývojové hooky jsou dostupné v konzoli přes `window.game` (`state()`, `start()`,
  `debug.spawn()`, `debug.spawnMany()`, `debug.god()`, `debug.hurt()`, `debug.explode(i)`,
  `debug.drone(n)`).
