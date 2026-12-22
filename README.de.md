<p align="center">
  <a href="README.md">English</a> &nbsp; / &nbsp; <a href="README.de.md">Deutsch</a> &nbsp; · &nbsp; <a href="https://its-me-prash.github.io/vale-v10e-lte-464/de.html">Handbuch</a> &nbsp; · &nbsp; <a href="https://github.com/its-me-prash/vale-v10e-lte-464/discussions">Community</a>
</p>

<h1 align="center">VALE V10E LTE-464</h1>
<p align="center"><strong>Unabhängiges Geräte-Wiki &nbsp; · &nbsp; Unisoc T610 &nbsp; · &nbsp; Android 16 &nbsp; · &nbsp; 4G LTE</strong></p>

<p align="center">
  <a href="https://www.lidl.de/p/vale-10-1-zoll-25-6-cm-tablet-v10e-lte-464/p100397333"><img width="36%" src="https://www.lidl.de/assets/gcp4919c1938e424432b3b14dc2a289f997.jpg" alt="V10E mit Berglandschaft"></a>
  <a href="https://www.lidl.de/p/vale-10-1-zoll-25-6-cm-tablet-v10e-lte-464/p100397333"><img width="29%" src="https://www.lidl.de/assets/gcp63f3e80f9d624223820740e7d1b0798d.jpg" alt="Zweite Ansicht des V10E-Displays"></a>
  <a href="https://www.lidl.de/p/vale-10-1-zoll-25-6-cm-tablet-v10e-lte-464/p100397333"><img width="29%" src="https://www.lidl.de/assets/gcp344e99e59f0f426cbe41a43986939ac8.jpg" alt="Dunkelgraue Rückseite mit Kamera"></a>
</p>
<p align="center"><sub>Händlerabbildungen · <a href="https://www.lidl.de/p/vale-10-1-zoll-25-6-cm-tablet-v10e-lte-464/p100397333">Lidl Deutschland · 100397333</a> · Angebot mit Android 13</sub></p>

> [!IMPORTANT]
> **Welches V10E hast du?** Prüfe **Einstellungen → Über das Tablet → Build-Nummer**. Unser Gerät mit Android 16 meldet `V10E_LTE_464_V001_20260827`. Auch ältere T606-Tablets heissen V10E. Anhand der Fotos allein lässt sich die Hardware nicht bestimmen. [Modell bestimmen](https://its-me-prash.github.io/vale-v10e-lte-464/de.html#start)

## Produktvergleich

| Merkmal | [Lidl · 100397333](https://www.lidl.de/p/vale-10-1-zoll-25-6-cm-tablet-v10e-lte-464/p100397333) | Unser Testgerät · ADB-Messung |
| --- | --- | --- |
| System | Android 13 | Android 16 · API 36 |
| Prozessor | ARM · 8 Kerne | Unisoc T610 · 8 Kerne bis 1,82 GHz |
| Display | 10,1″ · 1280 × 800 | 800 × 1280 · Hochformat |
| RAM | 4 GB + 4 GB Shared | 3,65 GiB für Linux sichtbar |
| Speicher | 64 GB · microSD | `/data` · 51G |
| Mobilfunk | LTE · 1 × SIM | 4G-Modem, DSDS konfiguriert, Schachtzahl offen |

Lidl nennt für die abgebildete Version ausserdem Bluetooth 5.0, USB-C, eine 3,5-mm-Audiobuchse sowie 2 MP vorne und 5 MP hinten.

## Was funktioniert unter V001?

| Thema | Befund an einem Gerät |
| --- | --- |
| [Hardware](https://its-me-prash.github.io/vale-v10e-lte-464/de.html#hardware) | `V10E_464_LTE` · `ums512_1h10` |
| [LTE und eSIM](https://its-me-prash.github.io/vale-v10e-lte-464/de.html#esim) | Keine native eSIM gemeldet. OMAPI UICC vorhanden. Adapter ungeprüft. |
| [Originalfirmware](https://its-me-prash.github.io/vale-v10e-lte-464/de.html#firmware) | Kein verifiziertes Vollabbild für V001. |
| [Bootloader](https://its-me-prash.github.io/vale-v10e-lte-464/de.html#boot) | Gesperrt · Verified Boot · Virtual A/B |
| [Custom-ROM](https://its-me-prash.github.io/vale-v10e-lte-464/de.html#rom) | ARM64 und Treble bestätigt. Keine GSI getestet. |

### Recherche und Hilfe

[Hersteller](https://its-me-prash.github.io/vale-v10e-lte-464/de.html#oem) · [Incar und Adups im Vergleich](https://its-me-prash.github.io/vale-v10e-lte-464/de.html#incar) · [OTA-Dienst](https://its-me-prash.github.io/vale-v10e-lte-464/de.html#ota) · [Fehlersuche](https://its-me-prash.github.io/vale-v10e-lte-464/de.html#help) · [Roadmap](https://its-me-prash.github.io/vale-v10e-lte-464/de.html#roadmap)

## Mitmachen

Zuerst ein zweites T610-Gerät vergleichen. Danach eine offizielle Wiederherstellungsquelle dokumentieren und den Fertiger anhand modellspezifischer Belege prüfen. Adaptertests pro Steckplatz und Build sammeln. Nutze Issues für Befunde und Discussions für Fragen.

[PowerShell](scripts/Inventory.ps1) · [Beitragen](CONTRIBUTING.md) · [Issues](https://github.com/its-me-prash/vale-v10e-lte-464/issues/new/choose)

Kein offizieller Support von VALE oder Lidl.
