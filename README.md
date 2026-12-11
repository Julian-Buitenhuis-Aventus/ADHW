# The Urban Barber – website-template

Website-template voor **The Urban Barber** (Haircuts · Bites · Drinks), Laan van de Mensenrechten 500.
Gemaakt voor *Project 2 – Urban Barber, opdracht 3: GitHub & website-template* (Project fase 1, Software development).

**Live bekijken:** <https://julian-buitenhuis-aventus.github.io/ADHW/> (GitHub Pages, wordt automatisch bijgewerkt vanaf `main`)

De template is gebouwd met alleen **HTML, CSS en een klein beetje JavaScript**, op basis van de wireframe in [`Files/Wireframe Urban Barber.png`](Files/Wireframe%20Urban%20Barber.png).

## Pagina's

| Pagina | Bestand | Inhoud |
| --- | --- | --- |
| Home | `index.html` | Hero met vervaagde foto van de zaak, diensten & prijzen, galerij, openingstijden, kaart en contactformulier |
| Diensten & prijzen | `diensten.html` | Volledige prijslijst (haar, baard & scheren) en hapje & drankje |
| Galerij | `galerij.html` | Foto's van kapsels en van de zaak, groot bekijken met een lightbox |
| Contact | `contact.html` | Openingstijden met "nu open/gesloten", kaart en contactformulier |

Elke pagina heeft dezelfde **header** (logo + navigatie), **navigatie** (de huidige pagina is goud gemarkeerd, op mobiel een hamburgermenu) en **footer** (adres, openingstijden, socials).

## Mappenstructuur

```
ADHW/
├── index.html, diensten.html, galerij.html, contact.html
├── style/style.css      ← alle opmaak (kleuren, layout, responsive)
├── scripts/script.js    ← menu, open/gesloten, lightbox, formuliercontrole
├── img/                 ← verkleinde afbeeldingen voor de website (.jpg)
├── data/                ← originele afbeeldingen (.png) van de opdrachtgever
├── Files/               ← wireframe, use case, personas, requirements
└── test-website/        ← eerste testversie (one-pager)
```

## Bekijken

Open `index.html` direct in de browser, of start een lokale server:

```bash
python -m http.server 5510
```

en ga naar <http://localhost:5510>.

## Responsive

De layout past zich aan op drie breakpoints in `style/style.css`:

| Schermbreedte | Wat verandert |
| --- | --- |
| > 1000px (desktop) | 4 kolommen diensten/galerij, 3 kolommen contact |
| ≤ 1000px (tablet) | 2 kolommen, contactformulier over de volle breedte |
| ≤ 800px | Hamburgermenu, hero onder elkaar |
| ≤ 560px (telefoon) | Alles in één kolom, knoppen over de volle breedte |

### Testresultaten

| Apparaat / browser | Breedte | Resultaat |
| --- | --- | --- |
| Desktop – Chrome | 1366px | ✅ Layout volgens wireframe |
| Tablet – Chrome (emulatie) | 768px | ✅ 2 kolommen, hamburgermenu |
| Telefoon – Chrome (emulatie) | 360–375px | ✅ Eén kolom, geen horizontaal scrollen |
| Edge / Firefox / echte telefoon | – | ☐ Nog door het team te testen |

Getest: geen horizontale scrollbalk, geen kapotte afbeeldingen, menu opent/sluit, formulier geeft foutmelding bij lege velden en bevestiging bij goed ingevuld formulier.

## Git-workflow

We werken met een vaste branchstructuur:

```
main            ← altijd een werkende versie (alleen via pull request vanaf develop)
└── develop     ← samenvoegen van alle features
    ├── feature/<naam>   ← nieuwe onderdelen (bijv. feature/basis-template)
    ├── fix/<naam>       ← bugfixes
    └── docs/<naam>      ← documentatie (bijv. docs/readme)
```

**Afspraken**

1. Begin altijd vanaf de nieuwste `develop`:
   ```bash
   git switch develop
   git pull
   git switch -c feature/mijn-onderdeel
   ```
2. Commit klein en vaak, met een duidelijke Nederlandse commit-message (wat heb je gedaan?).
3. Push je branch en open een **pull request naar `develop`**:
   ```bash
   git push -u origin feature/mijn-onderdeel
   ```
4. Een teamgenoot bekijkt de pull request en merget hem.
5. Is `develop` stabiel en getest? Dan een pull request van `develop` naar `main`.
6. Nooit direct op `main` werken.

## Taakverdeling

| Onderdeel | Branch | Teamlid |
| --- | --- | --- |
| Basis-template: header, navigatie, footer, homepage | `feature/basis-template` | |
| Basispagina's: diensten, galerij, contact | `feature/subpaginas` | |
| README en documentatie | `docs/readme` | |
| Testen op apparaten/browsers | `fix/…` | |

*Vul de namen van de teamleden in.*

## Let op

Prijzen, telefoonnummer, e-mailadres en social-media-links zijn **voorbeeldwaarden** en moeten nog door de opdrachtgever bevestigd worden. Het contactformulier verstuurt nog niets (alleen controle in de browser).
