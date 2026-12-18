function setStance(selected, element) {
  document.getElementById("stance").value = selected;

  const buttons = document.querySelectorAll(".stance-buttons button");
  buttons.forEach(btn => btn.classList.remove("active"));

  element.classList.add("active");
}

function calculate() {
  const type = document.getElementById("type").value;
  const offering = document.getElementById("offering").value;
  const cost = Number(document.getElementById("cost").value) || 0;
  const effort = document.getElementById("effort").value;
  const level = document.getElementById("level").value;
  const stance = document.getElementById("stance").value;

  // validation
  let hasError = false;

// fields to validate
const fields = ["offering"];

// clear old errors
fields.forEach(id => {
  document.getElementById(id).classList.remove("error");
});

// check fields
fields.forEach(id => {
  const field = document.getElementById(id);

  if (!field.value.trim()) {
    field.classList.add("error");
    hasError = true;
  }
});

if (hasError) {
  alert("Please fill in required fields");
  return;
}

  // base rates
  let base = 0;
  if (level === "beginner") base = 5000;
  if (level === "intermediate") base = 10000;
  if (level === "expert") base = 20000;

  // effort multiplier
  let effortMultiplier = 1;
  if (effort === "medium") effortMultiplier = 1.5;
  if (effort === "high") effortMultiplier = 2;

  let price = base * effortMultiplier;

  // product logic
  if (type === "product" && cost > 0) {
    const minProductPrice = cost * 2;
    price = Math.max(price, minProductPrice);
  }

  // stance adjustment
  let low = price * 0.8;
  let high = price * 1.2;

  if (stance === "conservative") {
    low = price * 0.7;
    high = price * 0.9;
  }

  if (stance === "premium") {
    low = price * 1.1;
    high = price * 1.5;
  }

  // round values
  low = Math.round(low / 1000) * 1000;
  high = Math.round(high / 1000) * 1000;

  const format = num => `₦${num.toLocaleString()}`;

  let text = `Suggested price: ${format(low)} – ${format(high)}\n\n`;

  text += `Based on:\n`;
  text += `• ${effort} effort\n`;
  text += `• ${level} level\n`;

  if (cost > 0) {
    text += `• cost of ₦${cost.toLocaleString()}\n`;
  }

  text += `\nYou can confidently charge within this range.`;

  const output = document.getElementById("output");
  output.disabled = false;
  output.value = text;
  output.focus();
  output.select();
}
["offering"].forEach(id => {
  document.getElementById(id).addEventListener("input", function () {
    this.classList.remove("error");
  });
});