const kaardid = document.querySelector("#kaardid");
const mall = document.querySelector("#kaardi-mall");
const genereeri = document.querySelector("#genereeri");
const lukuteade = document.querySelector("#lukuteade");
const kombinatsioon = document.querySelector("#kombinatsioon");
const kopeeri = document.querySelector("#kopeeri");
const kopeerimisteade = document.querySelector("#kopeerimisteade");

const elemendid = kategooriad.map((kategooria) => {
  const kaart = mall.content.cloneNode(true);
  const vaartus = kaart.querySelector(".kaardi-vaartus");
  const vaheta = kaart.querySelector(".vaheta");
  const lukusta = kaart.querySelector(".lukusta");
  const element = {
    valikud: [...new Set(kategooria.valikud)],
    vaartus,
    vaheta,
    lukusta,
    indeks: 0,
    lukus: false
  };

  kaart.querySelector(".kaardi-pealkiri").textContent = kategooria.nimi;
  vaheta.setAttribute("aria-label", "Vaheta " + kategooria.kaandes);
  lukusta.setAttribute("aria-label", "Lukusta " + kategooria.kaandes);

  vaheta.addEventListener("click", () => {
    loosi(element);
    kuvaKombinatsioon();
  });

  lukusta.addEventListener("click", () => {
    element.lukus = !element.lukus;
    kuvaLukud();
  });

  kaardid.append(kaart);
  return element;
});

function saabVahetada(element) {
  return !element.lukus && element.valikud.length > 1;
}

function loosi(element) {
  if (!saabVahetada(element)) return;

  // Loosi kõigi ülejäänud valikute seast, jättes praeguse valiku vahele.
  const järgmine = Math.floor(Math.random() * (element.valikud.length - 1));
  element.indeks = järgmine >= element.indeks ? järgmine + 1 : järgmine;
}

function kuvaKombinatsioon() {
  const valitud = elemendid.map((element) => {
    const tekst = element.valikud[element.indeks];
    element.vaartus.textContent = tekst;
    return tekst;
  });

  kombinatsioon.textContent = valitud.join(" + ");
  kopeerimisteade.textContent = "";
}

function kuvaLukud() {
  elemendid.forEach((element) => {
    element.vaheta.disabled = !saabVahetada(element);
    element.lukusta.setAttribute("aria-pressed", String(element.lukus));
    element.lukusta.textContent = element.lukus ? "Lukustatud" : "Lukusta";
  });

  genereeri.disabled = !elemendid.some(saabVahetada);
  lukuteade.hidden = !elemendid.every((element) => element.lukus);
}

genereeri.addEventListener("click", () => {
  elemendid.forEach(loosi);
  kuvaKombinatsioon();
});

kopeeri.addEventListener("click", async () => {
  const tekst = kombinatsioon.textContent;

  try {
    await navigator.clipboard.writeText(tekst);
    if (tekst === kombinatsioon.textContent) kopeerimisteade.textContent = "Kombinatsioon kopeeritud.";
  } catch {
    const valik = window.getSelection();
    const vahemik = document.createRange();
    vahemik.selectNodeContents(kombinatsioon);
    valik.removeAllRanges();
    valik.addRange(vahemik);
    kopeerimisteade.textContent = "Tekst on valitud. Kopeeri klahvidega Ctrl+C või ⌘+C.";
  }
});

kuvaKombinatsioon();
kuvaLukud();
kopeeri.disabled = false;
