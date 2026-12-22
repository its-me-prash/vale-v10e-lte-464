# Contributing · Mitmachen

Use [Issues](https://github.com/its-me-prash/vale-v10e-lte-464/issues/new/choose) for evidence and Discussions for questions. Cite a direct source or describe a reproducible read-only check. Label observations, inferences and open questions separately. Edit matching sections of docs/index.html and docs/de.html together. Preview both locally in a browser. Keep the same section IDs.

Nutze Issues für Befunde und Discussions für Fragen. Verlinke die Primärquelle oder beschreibe eine reproduzierbare Leseprüfung. Unterscheide Messung, Vermutung und offene Frage. Bearbeite die passenden Abschnitte beider HTML-Dateien gemeinsam und prüfe sie lokal im Browser. Behalte die Abschnitts-IDs bei.

## Windows

Install Google [Platform Tools](https://developer.android.com/tools/releases/platform-tools) on the PC and put adb.exe on PATH. Connect only one already authorised V10E. From the repository root in PowerShell run the following command.

Nutze die Google Platform Tools auf dem PC mit adb.exe im PATH. Schliesse nur ein bereits autorisiertes V10E an. Starte im Projektordner in PowerShell folgenden Befehl.

    & ./scripts/Inventory.ps1

Review the JSON locally. Share only relevant fields. Never upload firmware binaries, raw logs, serial numbers, SIM identifiers, account data or personal screenshots.

Prüfe das JSON lokal und teile nur relevante Felder. Keine Firmwaredateien, Rohlogs, Seriennummern, SIM-Kennungen, Kontodaten oder privaten Screenshots hochladen.

**Privacy / Datenschutz**

Never publish IMEI, EID, ICCID, IMSI, serial numbers, Android ID, MAC addresses, phone numbers or eSIM codes. Do not upload raw logs, device labels, QR codes or full inventories. Share only the model, build and relevant finding. Check images and metadata before sharing.

Veröffentliche niemals IMEI, EID, ICCID, IMSI, Seriennummern, Android-ID, MAC-Adressen, Telefonnummern oder eSIM-Codes. Keine Rohlogs, Geräteetiketten, QR-Codes oder vollständigen Inventare hochladen. Teile nur Modell, Build und den relevanten Befund. Prüfe auch Bilder und Metadaten vor dem Teilen.

Before committing, stage only reviewed files and run **node scripts/privacy.cjs --history**. Stop on any warning. This local pattern check cannot identify every serial number or inspect remote images. Review manually as well.

Vor dem Commit nur geprüfte Dateien vormerken und **node scripts/privacy.cjs --history** ausführen. Bei Treffern stoppen. Die lokale Musterprüfung erkennt nicht jede Seriennummer und prüft keine externen Bilder. Zusätzlich manuell kontrollieren.
