<p align="center">
  <a href="README.md">English</a> &nbsp; / &nbsp; <a href="README.de.md">Deutsch</a> &nbsp; · &nbsp; <a href="https://its-me-prash.github.io/vale-v10e-lte-464/index.html">Device guide</a> &nbsp; · &nbsp; <a href="https://github.com/its-me-prash/vale-v10e-lte-464/discussions">Community</a>
</p>

<h1 align="center">VALE V10E LTE-464</h1>
<p align="center"><strong>Independent device wiki &nbsp; · &nbsp; Unisoc T610 &nbsp; · &nbsp; Android 16 &nbsp; · &nbsp; 4G LTE</strong></p>

<p align="center">
  <a href="https://www.lidl.de/p/vale-tablet-10-lte/p11111569"><img width="36%" src="https://www.lidl.de/assets/gcpd62758a6670b439fa59755ad7c59af11.png" alt="VALE V10E front and back"></a>
  <a href="https://www.lidl.de/p/vale-tablet-10-lte/p11111569"><img width="29%" src="https://www.lidl.de/assets/gcp1224b6bf0ead419d90c670d829b6dbab.png" alt="Display with VALE logo"></a>
  <a href="https://www.lidl.de/p/vale-tablet-10-lte/p11111569"><img width="29%" src="https://www.lidl.de/assets/gcp548249d9367745f2823a55f8702aca3f.png" alt="Tablet casing and display"></a>
</p>
<p align="center"><sub>Retail photos · <a href="https://www.lidl.de/p/vale-tablet-10-lte/p11111569">Lidl Germany</a> · In-store offer · 21 Dec 2026 · €79.99</sub></p>

> [!IMPORTANT]
> **Which V10E do you own?** Check **Settings → About tablet → Build number**. Our Android 16 unit reports `V10E_LTE_464_V001_20260827`. Older T606 tablets share the V10E name. Photos alone cannot identify the hardware. [Identify your model](https://its-me-prash.github.io/vale-v10e-lte-464/index.html#start)

## Product comparison

| Feature | [Lidl · In-store offer](https://www.lidl.de/p/vale-tablet-10-lte/p11111569) | Our unit · Android debug bridge (ADB) |
| --- | --- | --- |
| System | Android 16 | Android 16 · API 36 |
| Processor | Unisoc T610 · up to 1.6 GHz | Unisoc T610 · 8 cores up to 1.82 GHz |
| Display | 10.1″ · 1280 × 800 | 800 × 1280 · portrait |
| RAM | 4 GB + 4 GB Shared | 3.65 GiB visible to Linux |
| Storage | 64 GB · microSD | `/data` · 51G |
| Mobile network | LTE · 1 × SIM | 4G modem, DSDS configured, slot count unverified |

The Lidl description says V10A LTE-464. The energy label on the same page and our tablet both identify it as V10E LTE-464.

## What works on V001?

| Topic | Finding on one device |
| --- | --- |
| [Hardware](https://its-me-prash.github.io/vale-v10e-lte-464/index.html#hardware) | `V10E_464_LTE` · `ums512_1h10` |
| [LTE and eSIM](https://its-me-prash.github.io/vale-v10e-lte-464/index.html#esim) | No native eSIM reported. OMAPI UICC present. Adapters untested. |
| [Stock firmware](https://its-me-prash.github.io/vale-v10e-lte-464/index.html#firmware) | No verified full image for V001. |
| [Bootloader](https://its-me-prash.github.io/vale-v10e-lte-464/index.html#boot) | Locked · Verified Boot · Virtual A/B |
| [Custom ROM](https://its-me-prash.github.io/vale-v10e-lte-464/index.html#rom) | ARM64 and Treble confirmed. No GSI tested. |

### Research and support

[Manufacturer](https://its-me-prash.github.io/vale-v10e-lte-464/index.html#oem) · [Incar and Adups comparison](https://its-me-prash.github.io/vale-v10e-lte-464/index.html#incar) · [OTA service](https://its-me-prash.github.io/vale-v10e-lte-464/index.html#ota) · [Troubleshooting](https://its-me-prash.github.io/vale-v10e-lte-464/index.html#help) · [Roadmap](https://its-me-prash.github.io/vale-v10e-lte-464/index.html#roadmap)

## Contribute

> Never publish IMEI, EID, ICCID, IMSI, serial numbers, Android ID, MAC addresses, phone numbers or eSIM codes. Do not upload raw logs, device labels, QR codes or full inventories. Share only the model, build and relevant finding. Check images and metadata before sharing.

First, compare a second T610 unit. Next, document an official recovery source and verify the assembly plant from model-specific evidence. Collect adapter tests by slot and build. Use Issues for evidence and Discussions for questions.

[PowerShell](scripts/Inventory.ps1) · [Contribution guide](CONTRIBUTING.md) · [Issues](https://github.com/its-me-prash/vale-v10e-lte-464/issues/new/choose)

Independent of VALE and Lidl.
