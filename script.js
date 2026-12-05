
// HOUSE HUNTER PROPERTIES LIMITED
// Main Website JavaScript

const WHATSAPP_NUMBER = "2349061662356";

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
  menuToggle.textContent = navbar.classList.contains("active") ? "✕" : "☰";
});

navbar.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

// BACK TO TOP
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// PROPERTY SEARCH
const searchForm = document.getElementById("propertySearch");
const propertyCards = document.querySelectorAll(".property-card");
const shortletCards = document.querySelectorAll(".shortlet-card");

searchForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const type = document.getElementById("propertyType").value;
  const location = document.getElementById("location").value;
  const purpose = document.getElementById("purpose").value;

  let found = 0;

  propertyCards.forEach(card => {
    const matchesType =
      type === "all" || card.dataset.type === type;

    const matchesLocation =
      location === "all" || card.dataset.location === location;

    const matchesPurpose =
      purpose === "all" || card.dataset.purpose === purpose;

    const visible = matchesType && matchesLocation && matchesPurpose;

    card.style.display = visible ? "" : "none";

    if (visible) found++;
  });

  shortletCards.forEach(card => {
    const isShortlet = type === "all" || type === "shortlet";
    const visible = isShortlet && location === "all" &&
      (purpose === "all" || purpose === "stay");

    card.style.display = visible ? "" : "none";

    if (visible) found++;
  });

  const propertiesSection = document.getElementById("properties");

  propertiesSection.scrollIntoView({
    behavior: "smooth"
  });

  if (found === 0) {
    alert("No matching properties found. Please try another search or contact our team.");
  }
});

// FAVORITES
document.querySelectorAll(".favorite-btn").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");

    button.textContent =
      button.classList.contains("active") ? "♥" : "♡";
  });
});

// PROPERTY DETAILS MODAL
const modal = document.getElementById("propertyModal");
const modalTitle = document.getElementById("modalTitle");
const modalImage = document.getElementById("modalImage");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll(".details-btn").forEach(button => {
  button.addEventListener("click", () => {

    const card = button.closest(".property-card, .shortlet-card");

    const image = card.querySelector("img");
    const propertyName = button.dataset.property;

    modalTitle.textContent = propertyName;
    modalImage.src = image.src;
    modalImage.alt = propertyName;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    const message =
      `Hello House Hunter, I am interested in ${propertyName}. Please send me more information, pictures, availability and pricing.`;

    document.getElementById("modalWhatsApp").href =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  });
});

// CLOSE MODAL
function closeModal() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// SHORTLET BOOKING FORM
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const phone = document.getElementById("guestPhone").value.trim();
  const checkIn = document.getElementById("checkIn").value;
  const checkOut = document.getElementById("checkOut").value;
  const guests = document.getElementById("guestCount").value;
  const accommodation = document.getElementById("stayType").value;
  const extra = document.getElementById("bookingMessage").value.trim();

  if (!name || !phone || !checkIn || !checkOut || !guests || !accommodation) {
    alert("Please complete all required booking details.");
    return;
  }

  if (new Date(checkOut) <= new Date(checkIn)) {
    alert("Check-out date must be after check-in date.");
    return;
  }

  const message = `
HOUSE HUNTER SHORTLET BOOKING REQUEST

Guest Name: ${name}
Phone Number: ${phone}
Check-in: ${checkIn}
Check-out: ${checkOut}
Number of Guests: ${guests}
Accommodation: ${accommodation}

Additional Requests: ${extra || "None"}

Please confirm availability and pricing. Thank you.
`;

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
});

// DATE RESTRICTIONS
const today = new Date();
const todayString = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

const checkInInput = document.getElementById("checkIn");
const checkOutInput = document.getElementById("checkOut");

checkInInput.min = todayString;
checkOutInput.min = todayString;

checkInInput.addEventListener("change", () => {
  checkOutInput.min = checkInInput.value
    ? checkInInput.value
    : todayString;

  if (
    checkOutInput.value &&
    checkOutInput.value <= checkInInput.value
  ) {
    checkOutInput.value = "";
  }
});

// FLOATING REVEAL ANIMATIONS
const animatedElements = document.querySelectorAll(
  ".property-card, .shortlet-card, .amenity, .why-content, .contact-info"
);

animatedElements.forEach(element => {
  element.style.opacity = "0";
  element.style.transform = "translateY(25px)";
  element.style.transition = "opacity .7s ease, transform .7s ease";
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

animatedElements.forEach(element => {
  observer.observe(element);
});

console.log("HOUSE HUNTER website loaded successfully.");
