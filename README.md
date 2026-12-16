# Ideegeneraator

Moodle’i kursuse „Minu õppeplaan“ täiendav tööriist. Õppija valib teema, loosib näidisidee ja sõnastab oma järgmise sammu. Valmis teksti saab kopeerida ja Moodle’i ülesandesse kleepida.


##  Muuda esimest ideed ise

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
