<p align="center">
  <a href="README.md">English</a> &nbsp; / &nbsp; <a href="README.de.md">Deutsch</a> &nbsp; · &nbsp; <a href="https://its-me-prash.github.io/vale-v10e-lte-464/index.html">Device guide</a> &nbsp; · &nbsp; <a href="https://github.com/its-me-prash/vale-v10e-lte-464/discussions">Community</a>
</p>

<h1 align="center">VALE V10E LTE-464</h1>
<p align="center"><strong>Independent device wiki &nbsp; · &nbsp; Unisoc T610 &nbsp; · &nbsp; Android 16 &nbsp; · &nbsp; 4G LTE</strong></p>

<p align="center">
  <a href="https://www.lidl.de/p/vale-10-1-zoll-25-6-cm-tablet-v10e-lte-464/p100397333"><img width="36%" src="https://www.lidl.de/assets/gcp4919c1938e424432b3b14dc2a289f997.jpg" alt="V10E with mountain wallpaper"></a>
  <a href="https://www.lidl.de/p/vale-10-1-zoll-25-6-cm-tablet-v10e-lte-464/p100397333"><img width="29%" src="https://www.lidl.de/assets/gcp63f3e80f9d624223820740e7d1b0798d.jpg" alt="Second view of the V10E display"></a>
  <a href="https://www.lidl.de/p/vale-10-1-zoll-25-6-cm-tablet-v10e-lte-464/p100397333"><img width="29%" src="https://www.lidl.de/assets/gcp344e99e59f0f426cbe41a43986939ac8.jpg" alt="Dark grey rear panel with camera"></a>
</p>
<p align="center"><sub>Retail photos · <a href="https://www.lidl.de/p/vale-10-1-zoll-25-6-cm-tablet-v10e-lte-464/p100397333">Lidl Germany · 100397333</a> · Android 13 listing</sub></p>

> [!IMPORTANT]
> **Which V10E do you own?** Check **Settings → About tablet → Build number**. Our Android 16 unit reports `V10E_LTE_464_V001_20260827`. Older T606 tablets share the V10E name. Photos alone cannot identify the hardware. [Identify your model](https://its-me-prash.github.io/vale-v10e-lte-464/index.html#start)

## Product comparison

| Feature | [Lidl · 100397333](https://www.lidl.de/p/vale-10-1-zoll-25-6-cm-tablet-v10e-lte-464/p100397333) | Our unit · Android debug bridge (ADB) |
| --- | --- | --- |
| System | Android 13 | Android 16 · API 36 |
| Processor | ARM · 8 cores | Unisoc T610 · 8 cores up to 1.82 GHz |
| Display | 10.1″ · 1280 × 800 | 800 × 1280 · portrait |
| RAM | 4 GB + 4 GB Shared | 3.65 GiB visible to Linux |
| Storage | 64 GB · microSD | `/data` · 51G |
| Mobile network | LTE · 1 × SIM | 4G modem, DSDS configured, slot count unverified |

Lidl also lists Bluetooth 5.0, USB-C, a 3.5 mm audio jack and 2 MP front / 5 MP rear cameras. These are retailer specifications for the pictured version.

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

First, compare a second T610 unit. Next, document an official recovery source and verify the assembly plant from model-specific evidence. Collect adapter tests by slot and build. Use Issues for evidence and Discussions for questions.

[PowerShell](scripts/Inventory.ps1) · [Contribution guide](CONTRIBUTING.md) · [Issues](https://github.com/its-me-prash/vale-v10e-lte-464/issues/new/choose)

Independent of VALE and Lidl.
