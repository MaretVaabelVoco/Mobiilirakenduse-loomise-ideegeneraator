# Ideegeneraator

Moodle’i kursuse „Minu õppeplaan“ täiendav tööriist. Õppija valib teema, loosib näidisidee ja sõnastab oma järgmise sammu. Valmis teksti saab kopeerida ja Moodle’i ülesandesse kleepida.

## 1. Proovi oma arvutis

Paki ZIP lahti ja ava `index.html` topeltklõpsuga. Hoia kõik failid samas kaustas. Proovi teemat **Aja planeerimine**, loosi uus idee ja kirjuta oma järgmine samm. Kui brauser ei luba kohalikul lehel otse lõikelauale kopeerida, valib rakendus teksti ning saad selle ise kopeerida.

## 2. Avalda GitHub Pagesis

1. Logi GitHubi sisse. Vali **New repository**, pane nimeks `ideegeneraator` ja vali **Public**, kui kasutad GitHub Free paketti. Avalikule lehele lisa ainult sisu, mida tohib kõigiga jagada. Võid repositooriumi loomisel lisada README, et haru `main` oleks kohe olemas.
2. Ava repositooriumi vahekaart **Code** ja vali **Add file → Upload files**. Lohista sinna lahtipakitud neli faili — `index.html`, `stiil.css`, `ideed.js`, `rakendus.js` — ja soovi korral ka see `README.md`. Salvesta **Commit changes** nupuga. Failid peavad olema repositooriumi juurkaustas.
3. Vali **Settings → Pages**. Määra allikaks **Deploy from a branch**, vali haru **main** ja kaust **/(root)** ning klõpsa **Save**.
4. Kui avaldamine on lõppenud, ava **Settings → Pages → Visit site**. Aadress näeb välja nagu `https://SINUKASUTAJANIMI.github.io/ideegeneraator/`. Kasuta Moodle’is seda avaldatud lehe aadressi.
5. Kui leht veel ei avane, vaata repositooriumi vahekaardilt **Actions**, kas Pagesi avaldamine on lõpetatud. Kui saad pärast avaldamist 404 veateate, kontrolli, et `index.html` on valitud haru juurkaustas.

[GitHub Pagesi avaldamisseaded](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHubi failide üleslaadimine](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

## 3. Lisa link Moodle’i vahelehele

Ava muutmisrežiimis sellesama alateema vaheleht, kuhu kavandasid täiendava võimaluse. Lisa lingitekst **Ava ideegeneraator** ja kasuta Moodle’i tekstiredaktori linginuppu, et lisada avaldatud aadress. Kui soovid ideegeneraatorit kursusel eraldi ressursina, lisa samasse jaotisse **URL**. Ava link ka õppija vaates ja kontrolli, et jõuad rakendusse.

Õppijale sobib lingi juurde järgmine juhis.

> Vali teema, loosi idee ja sõnasta oma tegevus koos ajaga. Kopeeri tekst ning kleebi see ülesandesse „Minu õppeplaan“.

Mustand püsib samas brauseris ja sama aadressi juures, kui brauser lubab kohalikku salvestust. Selle nägemiseks teises seadmes või Moodle’is tuleb tekst ise üle kanda.

[Moodle’i URL-ressursi seaded](https://docs.moodle.org/en/URL_resource_settings)

## 4. Muuda esimest ideed ise

1. Ava repositooriumi vahekaardil **Code** fail `ideed.js` ja klõpsa pliiatsiikoonil.
2. Otsi **Alusta kümnest minutist**. Asenda see tekstiga **Alusta viiest minutist** ja kohanda samas idees ka kirjeldust ning küsimust.
3. Klõpsa **Commit changes** ja salvesta muudatus harusse `main`. Kui Pages on uuesti avaldanud, ava rakendus, vali **Aja planeerimine** ja loosi, kuni näed muudetud ideed. Iga selle teema idee kuvatakse kord ringi jooksul.

### Lisa oma idee

Kopeeri `ideed.js` failis samas teemas üks ideeblokk ja asenda selle kolm teksti. Ideed eraldab koma. Jäta alles topeltjutumärgid ja looksulud. Kui vajad teksti sees jutumärke, kasuta eestikeelseid jutumärke „nii“.

```js
{
  pealkiri: "Planeeri üks lühike kordamine",
  kirjeldus: "Vali õppematerjal, mida järgmisel päeval kümme minutit kordad.",
  kysimus: "Millal võtad kordamiseks kümme minutit?"
}
```

Uue teema lisamiseks kopeeri terve teemaplokk koos selle `ideed`-loendiga. Rakendus lisab teemanupu automaatselt.

| Fail | Mida selles muudad |
| --- | --- |
| `ideed.js` | Teemade nimed, ideed ja küsimused |
| `index.html` | Lehe pealkiri, õppija juhised ja nuppude tekst |
| `stiil.css` | Värvid, kirjatüübid ja paigutus |
| `rakendus.js` | Loosimise, kopeerimise ja mustandi salvestamise käitumine |

Värvi muutmise harjutuseks ava `stiil.css` ja otsi faili alguses rida `--green: #214e3b;`. See määrab peamiste nuppude ja valitud teema taustavärvi.
