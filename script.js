const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Add the store's WhatsApp number with country code, digits only.
// Example format: 919876543210 (replace with your real business number).
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

document.getElementById("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const quantity = document.getElementById("quantity").value;
  const note = document.getElementById("orderNote").value.trim();

  if (!name || !phone || !quantity) {
    alert("Please complete your name, contact number and quantity.");
    return;
  }

  const message = `Hello KARUPPA! I would like to enquire about the Temple Collection - Karuppatti Pongal Dark Chocolate.\\nName: ${name}\\nMy contact number: ${phone}\\nQuantity: ${quantity}\\nMessage: ${note || "No additional message"}`;

  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Your enquiry form is ready. To activate WhatsApp ordering, replace WHATSAPP_NUMBER in script.js with your store's WhatsApp number, including country code.");
    return;
  }

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});
