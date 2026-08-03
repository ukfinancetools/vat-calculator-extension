# UK VAT Calculator - browser extension

A small, private UK VAT calculator that lives in your browser toolbar. Add VAT to a net figure or strip it out of a gross one, at the standard 20% rate, the reduced 5% and zero rates, or any custom rate. Shows net, VAT and gross side by side, with the 1/6 shortcut (at 20%, the VAT inside a gross price is one-sixth of it).

Made by [UK Finance Tools](https://www.ukfinancetools.co.uk). The full calculator, the Flat Rate Scheme, and the GBP 90,000 registration threshold live on the site: https://www.ukfinancetools.co.uk/calculators/vat-calculator.php

## Privacy and permissions

This extension is deliberately minimal and auditable:

- **Zero permissions** - it requests none, so it cannot read your pages, history or cookies.
- **No network calls** - every calculation runs locally in the popup.
- **No data collected** - nothing is stored or sent anywhere.
- **No third-party code** - plain HTML, CSS and vanilla JavaScript; Manifest V3 (no remote code).

The source here is the source that ships. You are welcome to read it before installing.

## The VAT maths

- Add VAT: `gross = net x (1 + rate)`
- Remove VAT: `net = gross / (1 + rate)`; `VAT = gross - net`
- At 20%, dividing a gross price by 1.2 is correct - subtracting 20% is the common, costly slip.

`tests/test_vat.js` unit-tests the `compute()` function extracted from `popup.js`:

```
node tests/test_vat.js
```

## Install from source (unpacked)

- **Chrome / Edge:** go to `chrome://extensions` (or `edge://extensions`), enable Developer mode, choose **Load unpacked**, and select this folder.
- **Firefox:** go to `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on**. Firefox uses `firefox/manifest.json` (identical to the root manifest plus a `browser_specific_settings.gecko` id).

## Files

- `manifest.json`, `popup.html`, `popup.css`, `popup.js`, `icons/` - the extension (Chrome/Edge).
- `firefox/manifest.json` - the Firefox manifest variant.
- `tests/test_vat.js` - the maths tests.

## Licence

MIT - see [LICENSE](LICENSE).
