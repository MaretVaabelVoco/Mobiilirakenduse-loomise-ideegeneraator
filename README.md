# Mobiilirakenduse ideegeneraator

Valige meeskonnaga üks valdkond, funktsioon ja eriomadus ning kasutage kombinatsiooni oma mobiilirakenduse idee arutamiseks.

- **Vaheta** loosib uue valiku ainult sellel kaardil.
- **Lukusta** jätab kaardi järgmise loosimise ajal alles. Luku avamiseks klõpsa samal nupul uuesti.
- **Genereeri uus idee** vahetab kõik lukustamata kaardid.
- **Kopeeri kombinatsioon** kopeerib kolme valiku tekstirea. Seejärel saad selle kleepida näiteks Moodle’i ülesandesse.

## Käivita rakendus oma arvutis

Paki ZIP lahti ja ava `index.html` brauseris. Hoia `index.html`, `stiil.css`, `ideed.js` ja `rakendus.js` samas kaustas.

### Eelvaade Visual Studio Code’is

1. Vali **File → Open Folder…** ja ava kaust, kus asub `index.html`.
2. Ava laiendused klahvidega **Ctrl+Shift+X**. Otsi `@id:ms-vscode.live-server` ja paigalda Microsofti **Live Preview**.
3. Ava `index.html`, vajuta **Ctrl+Shift+P** ja käivita **Live Preview: Show Preview (External Browser)**. Rakendus avaneb brauseris kohalikul aadressil.
4. Muuda mõnda faili, salvesta **Ctrl+S** abil ja vaata tulemust. Kui eelvaade kohe ei uuene, värskenda lehte **Ctrl+R** klahvidega.

[Microsofti Live Preview laiendus](https://marketplace.visualstudio.com/items?itemName=ms-vscode.live-server)

## Muuda oma esimest valikut

1. Ava VS Code’is `ideed.js`.
2. Leia valdkondade loendist `"Haridus"` ja asenda see näiteks tekstiga `"Keeleõpe"`. Jäta jutumärgid ja koma alles.
3. Salvesta ja värskenda eelvaadet. Esimesel kaardil ja kombinatsiooni real kuvatakse nüüd **Keeleõpe**.
4. Vajuta sellel kaardil **Lukusta** ja seejärel **Genereeri uus idee**. **Keeleõpe** peaks jääma paigale, samal ajal kui funktsioon ja eriomadus vahetuvad.

Lisavaliku jaoks lisa sobivasse loendisse uus tekst jutumärkides ja eralda see teistest väärtustest komaga. Lehe avamisel kuvatakse iga loendi esimest valikut.

| Fail | Mida selles muudad |
| --- | --- |
| `ideed.js` | Kaartidel loositavad valdkonnad, funktsioonid ja eriomadused |
| `index.html` | Pealkiri, üldnupud ja meeskonna aruteluküsimused |
| `stiil.css` | Värvid, kirjatüübid ja paigutus |
| `rakendus.js` | Loosimise, lukustamise ja kopeerimise töö |

Kui kopeerimisnupp valib teksti, vajuta **Ctrl+C** või Macis **⌘+C**. Kui kaartide valikud kaovad pärast faili muutmist, kontrolli `ideed.js` failis jutumärke ja komasid. Brauseris näed võimalikku veateadet, kui vajutad **F12** ja avad vahekaardi **Console**.
