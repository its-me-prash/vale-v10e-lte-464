<p align="center">
  <a href="README.md">English</a> &nbsp; / &nbsp; <a href="README.de.md">Deutsch</a> &nbsp; · &nbsp; <a href="https://its-me-prash.github.io/vale-v10e-lte-464/de.html">Handbuch</a> &nbsp; · &nbsp; <a href="https://github.com/its-me-prash/vale-v10e-lte-464/discussions">Community</a>
</p>

<h1 align="center">VALE V10E LTE-464</h1>
<p align="center"><strong>Unabhängiges Geräte-Wiki &nbsp; · &nbsp; Unisoc T610 &nbsp; · &nbsp; Android 16 &nbsp; · &nbsp; 4G LTE</strong></p>

<p align="center">
  <a href="https://www.lidl.de/p/vale-tablet-10-lte/p11111569"><img width="36%" src="https://www.lidl.de/assets/gcpd62758a6670b439fa59755ad7c59af11.png" alt="VALE V10E mit Vorder- und Rückseite"></a>
  <a href="https://www.lidl.de/p/vale-tablet-10-lte/p11111569"><img width="29%" src="https://www.lidl.de/assets/gcp1224b6bf0ead419d90c670d829b6dbab.png" alt="Display mit VALE-Schriftzug"></a>
  <a href="https://www.lidl.de/p/vale-tablet-10-lte/p11111569"><img width="29%" src="https://www.lidl.de/assets/gcp548249d9367745f2823a55f8702aca3f.png" alt="Gehäuse und Bildschirm im Vergleich"></a>
</p>
<p align="center"><sub>Händlerabbildungen · <a href="https://www.lidl.de/p/vale-tablet-10-lte/p11111569">Lidl Deutschland</a> · Filialaktion vom 21.12.2026 · 79,99 €</sub></p>

> [!IMPORTANT]
> **Welches V10E hast du?** Prüfe **Einstellungen → Über das Tablet → Build-Nummer**. Unser Gerät mit Android 16 meldet `V10E_LTE_464_V001_20260827`. Auch ältere T606-Tablets heissen V10E. Anhand der Fotos allein lässt sich die Hardware nicht bestimmen. [Modell bestimmen](https://its-me-prash.github.io/vale-v10e-lte-464/de.html#start)

## Produktvergleich

| Merkmal | [Lidl · Filialaktion](https://www.lidl.de/p/vale-tablet-10-lte/p11111569) | Unser Testgerät · ADB-Messung |
| --- | --- | --- |
| System | Android 16 | Android 16 · API 36 |
| Prozessor | Unisoc T610 · bis 1,6 GHz | Unisoc T610 · 8 Kerne bis 1,82 GHz |
| Display | 10,1″ · 1280 × 800 | 800 × 1280 · Hochformat |
| RAM | 4 GB + 4 GB Shared | 3,65 GiB für Linux sichtbar |
| Speicher | 64 GB · microSD | `/data` · 51G |
| Mobilfunk | LTE · 1 × SIM | 4G-Modem, DSDS konfiguriert, Schachtzahl offen |

Im Lidl-Angebot steht im Beschreibungstext V10A LTE-464. Das Energielabel bei Lidl und die Modellangabe unseres Tablets zeigen V10E LTE-464.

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

> Veröffentliche niemals IMEI, EID, ICCID, IMSI, Seriennummern, Android-ID, MAC-Adressen, Telefonnummern oder eSIM-Codes. Keine Rohlogs, Geräteetiketten, QR-Codes oder vollständigen Inventare hochladen. Teile nur Modell, Build und den relevanten Befund. Prüfe auch Bilder und Metadaten vor dem Teilen.

Zuerst ein zweites T610-Gerät vergleichen. Danach eine offizielle Wiederherstellungsquelle dokumentieren und den Fertiger anhand modellspezifischer Belege prüfen. Adaptertests pro Steckplatz und Build sammeln. Nutze Issues für Befunde und Discussions für Fragen.

[PowerShell](scripts/Inventory.ps1) · [Beitragen](CONTRIBUTING.md) · [Issues](https://github.com/its-me-prash/vale-v10e-lte-464/issues/new/choose)

Kein offizieller Support von VALE oder Lidl.
