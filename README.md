# The Urban Barber - website-template

Template voor de website van The Urban Barber, gemaakt voor Project 2 (opdracht 3: GitHub & website-template).
De template is gemaakt met alleen HTML en CSS en is gebaseerd op onze wireframe (`documenten/Wireframe Urban Barber.png`).

Live: https://julian-buitenhuis-aventus.github.io/ADHW/

## Pagina's

- `index.html` - homepage (hero, diensten, galerij, openingstijden, kaart en contactformulier)
- `diensten.html` - prijslijst
- `galerij.html` - foto's van kapsels en de zaak
- `contact.html` - openingstijden, kaart en contactformulier
- `bedankt.html` - pagina die je ziet na het versturen van het formulier

Alle pagina's hebben dezelfde header met navigatie en dezelfde footer.

## Mappen

```
ADHW/
├── index.html, diensten.html, galerij.html, contact.html, bedankt.html
├── css/style.css
├── img/
│   ├── logo.jpg
│   ├── kapsels/                 foto's van kapsels
│   └── zaak/                    foto's van de zaak
├── documenten/                  wireframe, use case, personas en requirements
├── originele-afbeeldingen/      originele foto's van de opdrachtgever (groot)
└── test-website/                eerste testversie
```

## Responsive

- Breder dan 900px: alles naast elkaar
- Tot 900px (tablet): galerij in 2 kolommen, contactblokken onder elkaar
- Tot 600px (mobiel): navigatie onder het logo, alles onder elkaar

Getest in Chrome op desktop, tablet- en mobielformaat.
Nog testen: Edge, Firefox en een echte telefoon.

## Git-workflow

- `main` - werkende versie
- `develop` - hier komen alle features samen
- `feature/...` - voor nieuwe onderdelen
- `docs/...` - voor documentatie

Zo werken we:

1. `git switch develop` en `git pull`
2. Nieuwe branch maken: `git switch -c feature/naam`
3. Werken en committen
4. Pushen en een pull request maken naar `develop`
5. Iemand anders uit het team checkt de pull request en merget hem
6. Als `develop` goed werkt maken we een pull request naar `main`

We werken nooit direct op `main`.

## Taakverdeling

| Taak | Wie |
| --- | --- |
| Header, navigatie en footer | |
| Homepage | |
| Diensten, galerij en contact | |
| README | |
| Testen | |

## Let op

De prijzen en de links naar socials zijn nog voorbeelden. Het contactformulier verstuurt nog niks, je komt alleen op de bedankt-pagina.
