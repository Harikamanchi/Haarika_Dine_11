(() => {
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });
}

// Frontend order-queue preview interactions only. Connect FastAPI/MySQL for live orders.
(() => {
  const rows = [...document.querySelectorAll("[data-order]")];
  const count = document.getElementById("activeCount");
  const updateCount = () => {
    if (count) count.textContent = String(rows.filter(row => !row.dataset.rejected).length);
  };
  rows.forEach(row => {
    const statusCell = row.querySelector(".status");
    const acceptButton = row.querySelector(".accept");
    const rejectButton = row.querySelector(".reject");
    acceptButton?.addEventListener("click", () => {
      statusCell.textContent = "Accepted";
      statusCell.className = "status preparing";
      acceptButton.disabled = true;
      acceptButton.textContent = "Accepted";
      if (rejectButton) rejectButton.disabled = true;
      row.classList.add("order-accepted");
    });
    rejectButton?.addEventListener("click", () => {
      statusCell.textContent = "Rejected";
      statusCell.className = "status rejected";
      row.dataset.rejected = "true";
      row.classList.add("order-rejected");
      if (acceptButton) acceptButton.disabled = true;
      rejectButton.disabled = true;
      updateCount();
    });
  });
  updateCount();
})();


// Interactive customer-order preview for the Anand Bhavan sample storefront.
(() => {
  const qtyLabel = document.getElementById("itemQty");
  const totalLabel = document.getElementById("customTotal");
  const feedback = document.getElementById("customFeedback");
  const minus = document.getElementById("qtyMinus");
  const plus = document.getElementById("qtyPlus");
  const addButton = document.getElementById("addCartButton");
  if (!qtyLabel || !totalLabel) return;

  let quantity = 1;
  const basePrice = 280;
  const getTotal = () => {
    const addOns = [...document.querySelectorAll(".addon:checked")]
      .reduce((sum, item) => sum + Number(item.value), 0);
    return (basePrice + addOns) * quantity;
  };
  const refresh = () => {
    qtyLabel.textContent = String(quantity);
    totalLabel.textContent = `₹${getTotal().toLocaleString("en-IN")}`;
  };
  minus?.addEventListener("click", () => { quantity = Math.max(1, quantity - 1); refresh(); });
  plus?.addEventListener("click", () => { quantity = Math.min(20, quantity + 1); refresh(); });
  document.querySelectorAll(".addon, input[name='spice']").forEach((input) => {
    input.addEventListener("change", refresh);
  });
  addButton?.addEventListener("click", () => {
    const spice = document.querySelector("input[name='spice']:checked")?.value || "Mild";
    const selected = [...document.querySelectorAll(".addon:checked")].map((item) =>
      item.parentElement.textContent.trim().replace(/\s+/g, " ")
    );
    const extras = selected.length ? ` Extras: ${selected.join(", ")}.` : "";
    const orderType = document.getElementById("orderType")?.value || "Dine-in";
    const note = document.getElementById("specialNote")?.value.trim();
    const special = note ? ` Note: ${note}.` : "";
    if (feedback) feedback.textContent = `${quantity} item(s) · ${orderType} · ${spice} spice.${extras}${special} Preview only.`;
    addButton.innerHTML = 'Added to preview <span>✓</span>';
    window.setTimeout(() => { addButton.innerHTML = 'Add to order <span>→</span>'; }, 1800);
  });
  refresh();
})();


// Demo request: prepares an email because no backend endpoint is connected yet.
const demoForm = document.getElementById("demoForm");
demoForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!demoForm.reportValidity()) return;
  const data = new FormData(demoForm);
  const body = [...data.entries()].map(([key, value]) => `${key}: ${value}`).join("\n");
  const subject = encodeURIComponent("Dine11 Demo Request");
  const message = encodeURIComponent(body);
  document.getElementById("formMessage").textContent = "Your email app will open with the demo request details. Please send the email to complete the request.";
  window.location.href = `mailto:hello@dine11.in?subject=${subject}&body=${message}`;
});

})();
