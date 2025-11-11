// Spark Enterprises Auto Margin Script v1.0
// Author: Sidram Saybane

const marginPercentage = 10; // 👈 येथे तुझा margin बदल (उदा. 15 टाकायचा असेल तर 10 ऐवजी 15 करा)

function applyMargin() {
  const allElements = document.querySelectorAll("span, p, div");
  allElements.forEach((el) => {
    const text = el.innerText.trim();
    if (/^₹?\s?\d+(\.\d+)?$/.test(text) && !el.dataset.marginApplied) {
      const base = parseFloat(text.replace(/[^\d.]/g, ""));
      if (!isNaN(base) && base > 0) {
        const newPrice = Math.round(base + (base * marginPercentage / 100));
        el.dataset.marginApplied = "true";
        el.dataset.originalPrice = base;
        el.innerText = "₹" + newPrice.toLocaleString("en-IN");
      }
    }
  });
}

// First run
applyMargin();

// React / dynamic rendering handle
const observer = new MutationObserver(applyMargin);
observer.observe(document.body, { childList: true, subtree: true });

// Continuous fallback every 1.5s
setInterval(applyMargin, 1500);

console.log(`✅ Spark Margin Script Active — ${marginPercentage}% margin applied`);
