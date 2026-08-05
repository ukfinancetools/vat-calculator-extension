"use strict";

const gbp = (n) =>
  "£" + (isFinite(n) ? n : 0).toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const el = (id) => document.getElementById(id);

let mode = "add"; // "add" (net -> gross) or "remove" (gross -> net)

function currentRate() {
  const sel = document.querySelector('input[name="rate"]:checked');
  if (!sel) return 0;
  if (sel.value === "custom") {
    const v = parseFloat(el("custom-rate").value);
    return isFinite(v) && v >= 0 ? v / 100 : 0;
  }
  return parseFloat(sel.value);
}

function compute(amount, rate, mode) {
  if (!isFinite(amount) || amount < 0) amount = 0;
  if (mode === "add") {
    const net = amount;
    const vat = net * rate;
    return { net: net, vat: vat, gross: net + vat };
  }
  // remove: amount is gross
  const gross = amount;
  const net = gross / (1 + rate);
  return { net: net, vat: gross - net, gross: gross };
}

function render() {
  const amount = parseFloat(el("amount").value);
  const rate = currentRate();
  const r = compute(amount, rate, mode);
  el("r-net").textContent = gbp(r.net);
  el("r-vat").textContent = gbp(r.vat);
  el("r-gross").textContent = gbp(r.gross);

  // Hint: the 1/6 shortcut only holds at 20%
  el("hint").textContent =
    Math.abs(rate - 0.2) < 1e-9
      ? "At 20%, the VAT inside a gross price is one-sixth of it."
      : rate === 0
      ? "Zero-rated is still a taxable supply - not the same as exempt."
      : "Remove VAT by dividing by " + (1 + rate).toFixed(2) + ", not by subtracting the rate.";
}

function setMode(next) {
  mode = next;
  const isAdd = mode === "add";
  el("mode-add").classList.toggle("active", isAdd);
  el("mode-remove").classList.toggle("active", !isAdd);
  el("amount-label").textContent = isAdd ? "Net amount (£)" : "Gross amount (£)";
  render();
}

document.addEventListener("DOMContentLoaded", () => {
  el("mode-add").addEventListener("click", () => setMode("add"));
  el("mode-remove").addEventListener("click", () => setMode("remove"));
  el("amount").addEventListener("input", render);
  document.querySelectorAll('input[name="rate"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const isCustom = document.querySelector('input[name="rate"]:checked').value === "custom";
      el("custom-rate").disabled = !isCustom;
      if (isCustom) el("custom-rate").focus();
      render();
    });
  });
  el("custom-rate").addEventListener("input", render);
  render();
});
