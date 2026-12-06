const services = {
  portrait: {
    title: "Portrait Photography",
    description: "Portrait sessions for individuals and creatives using studio lighting or natural window light with guided posing.",
    style: "Studio Lighting & Natural Light",
    mainImage: "images/portrait-main.jpg",
    gallery: [
      { img: "images/portrait-main.jpg", text: "Studio Portrait" },
      { img: "images/portrait-gallery.jpg", text: "Loft Session" },
      { img: "images/hero-studio.jpg", text: "Studio Setup" }
    ],
    basic: {
      price: 79,
      duration: "30 Minutes",
      photos: "10 Edited Photos",
      delivery: "5 Business Days",
      editing: "Included",
      retouch: "Not Included",
      outfit: "1 Outfit",
      desc: "Short session for clean headshots and profile photos.",
      items: ["30-minute studio shoot", "10 edited digital photos", "1 backdrop and 1 outfit", "Online gallery link"]
    },
    standard: {
      price: 149,
      duration: "60 Minutes",
      photos: "25 Edited Photos",
      delivery: "3 Business Days",
      editing: "Included",
      retouch: "Selective",
      outfit: "2 Outfits",
      desc: "Balanced session for personal branding and portraits.",
      items: ["60-minute session with lighting setups", "25 edited photos", "2 outfits and 2 backdrops", "Color and B&W photos"]
    },
    premium: {
      price: 249,
      duration: "120 Minutes",
      photos: "50 Edited Photos",
      delivery: "48 Hours",
      editing: "Included",
      retouch: "Full Retouching",
      outfit: "4 Outfits",
      desc: "Extended session with multiple setups and fast delivery.",
      items: ["120-minute session", "50 retouched high-res photos", "Up to 4 outfits", "48-hour delivery"]
    }
  },
  wedding: {
    title: "Wedding Photography",
    description: "Documentary and couple coverage from ceremony moments to celebrations.",
    style: "Candid & Golden Hour",
    mainImage: "images/wedding-main.jpg",
    gallery: [
      { img: "images/wedding-main.jpg", text: "Ceremony Walk" },
      { img: "images/wedding-gallery.jpg", text: "Courtyard Portrait" },
      { img: "images/bw-wedding.png", text: "B&W Detailing" }
    ],
    basic: {
      price: 499,
      duration: "3 Hours",
      photos: "120 Edited Photos",
      delivery: "14 Business Days",
      editing: "Included",
      retouch: "Not Included",
      outfit: "1 Ceremony Look",
      desc: "Essential coverage for small ceremonies.",
      items: ["3 hours of coverage", "120 edited photos", "Pre-shoot planning call", "Online gallery download"]
    },
    standard: {
      price: 799,
      duration: "6 Hours",
      photos: "240 Edited Photos",
      delivery: "10 Business Days",
      editing: "Included",
      retouch: "Selective",
      outfit: "2 Event Looks",
      desc: "Coverage for ceremony, couple shots, and reception highlights.",
      items: ["6 hours of coverage", "300 edited color and B&W photos", "Couple portrait session", "Online gallery access"]
    },
    premium: {
      price: 1299,
      duration: "12 Hours",
      photos: "550 Edited Photos",
      delivery: "7 Business Days",
      editing: "Included",
      retouch: "Full Retouching",
      outfit: "Unlimited Looks",
      desc: "Full-day coverage with two photographers and sneak peek gallery.",
      items: ["Up to 12 hours with two photographers", "550 edited photos", "30 sneak peek photos in 48 hours", "High-res archive and USB"]
    }
  },
  fashion: {
    title: "Fashion Photography",
    description: "Studio and location shoots for clothing lines, stylists, and models.",
    style: "Studio Lookbook & Editorial",
    mainImage: "images/fashion-main.jpg",
    gallery: [
      { img: "images/fashion-main.jpg", text: "Gallery Walk" },
      { img: "images/fashion-gallery.jpg", text: "Studio Lookbook" },
      { img: "images/portrait-gallery.jpg", text: "Styling Frame" }
    ],
    basic: {
      price: 180,
      duration: "60 Minutes",
      photos: "15 Edited Photos",
      delivery: "5 Business Days",
      editing: "Included",
      retouch: "Not Included",
      outfit: "2 Looks",
      desc: "Starter lookbook session for small collections or tests.",
      items: ["60-minute studio shoot", "15 edited photos", "2 outfit changes", "Web usage license"]
    },
    standard: {
      price: 340,
      duration: "120 Minutes",
      photos: "35 Edited Photos",
      delivery: "3 Business Days",
      editing: "Included",
      retouch: "Selective",
      outfit: "4 Looks",
      desc: "Multi-look session for seasonal lookbooks and portfolios.",
      items: ["120-minute studio session", "35 edited photos", "4 outfit changes", "Web and print ready files"]
    },
    premium: {
      price: 590,
      duration: "4 Hours",
      photos: "70 Edited Photos",
      delivery: "48 Hours",
      editing: "Included",
      retouch: "Full Retouching",
      outfit: "8 Looks",
      desc: "Half-day shoot with live screen preview and full retouching.",
      items: ["4-hour studio and location shoot", "70 retouched photos", "Up to 8 looks with live preview", "48-hour delivery"]
    }
  },
  commercial: {
    title: "Commercial Photography",
    description: "Visual content for brands, interiors, teams, and daily operations.",
    style: "Interior & Brand Documentary",
    mainImage: "images/commercial-main.jpg",
    gallery: [
      { img: "images/commercial-main.jpg", text: "Interior Shot" },
      { img: "images/commercial-gallery.jpg", text: "Workspace Craft" },
      { img: "images/product-main.jpg", text: "Brand Detail" }
    ],
    basic: {
      price: 220,
      duration: "90 Minutes",
      photos: "18 Edited Photos",
      delivery: "5 Business Days",
      editing: "Included",
      retouch: "Not Included",
      outfit: "1 Location",
      desc: "On-site shoot for small shops, cafes, or team photos.",
      items: ["90-minute on-site shoot", "18 edited photos", "Space and team shots", "Social and web license"]
    },
    standard: {
      price: 420,
      duration: "3 Hours",
      photos: "40 Edited Photos",
      delivery: "4 Business Days",
      editing: "Included",
      retouch: "Selective",
      outfit: "2 Locations",
      desc: "Broader brand coverage across two areas or team groups.",
      items: ["3-hour shoot", "40 edited photos", "Shot list planning", "Web and print rights"]
    },
    premium: {
      price: 780,
      duration: "6 Hours",
      photos: "85 Edited Photos",
      delivery: "48 Hours",
      editing: "Included",
      retouch: "Full Retouching",
      outfit: "Unlimited Sets",
      desc: "Full-day brand and interior shoot with fast delivery.",
      items: ["6-hour commercial shoot", "85 retouched high-res photos", "Interior and detail coverage", "48-hour delivery"]
    }
  },
  event: {
    title: "Event Photography",
    description: "Event photos capturing speakers, guests, and atmosphere without slowing down the program.",
    style: "Event & Stage Coverage",
    mainImage: "images/event-main.jpg",
    gallery: [
      { img: "images/event-main.jpg", text: "Gallery Opening" },
      { img: "images/event-gallery.jpg", text: "Stage Talk" },
      { img: "images/commercial-main.jpg", text: "Venue Setup" }
    ],
    basic: {
      price: 190,
      duration: "2 Hours",
      photos: "50 Edited Photos",
      delivery: "4 Business Days",
      editing: "Included",
      retouch: "Not Included",
      outfit: "Single Venue",
      desc: "Good for short talks, openings, or meetups.",
      items: ["2 hours of event coverage", "50 edited photos", "Speaker and guest moments", "Online gallery link"]
    },
    standard: {
      price: 360,
      duration: "4 Hours",
      photos: "120 Edited Photos",
      delivery: "3 Business Days",
      editing: "Included",
      retouch: "Selective",
      outfit: "Multi-Room Venue",
      desc: "Half-day event coverage with early highlight photos.",
      items: ["4 hours of event coverage", "120 edited photos", "10 highlight photos next day", "Organized gallery folders"]
    },
    premium: {
      price: 640,
      duration: "8 Hours",
      photos: "260 Edited Photos",
      delivery: "24 Hours",
      editing: "Included",
      retouch: "Full Retouching",
      outfit: "Full Venue Access",
      desc: "Full-day event coverage with 24-hour delivery.",
      items: ["8 hours of full-day coverage", "260 edited color and B&W photos", "Same-day highlight batch", "24-hour delivery"]
    }
  },
  product: {
    title: "Product Photography",
    description: "Tabletop studio photography focused on product shape, texture, and clear lighting.",
    style: "Tabletop & Minimal Still Life",
    mainImage: "images/product-main.jpg",
    gallery: [
      { img: "images/product-main.jpg", text: "Dark Slate Shot" },
      { img: "images/product-gallery.jpg", text: "Stone Surface Shot" },
      { img: "images/commercial-gallery.jpg", text: "Detail View" }
    ],
    basic: {
      price: 120,
      duration: "60 Minutes",
      photos: "10 Edited Photos",
      delivery: "4 Business Days",
      editing: "Included",
      retouch: "Not Included",
      outfit: "1 Studio Surface",
      desc: "Basic product shots on a single background.",
      items: ["60-minute tabletop shoot", "10 edited product photos", "1 studio background", "Web and full-size files"]
    },
    standard: {
      price: 240,
      duration: "120 Minutes",
      photos: "25 Edited Photos",
      delivery: "3 Business Days",
      editing: "Included",
      retouch: "Selective",
      outfit: "3 Studio Surfaces",
      desc: "Styled product shots with multiple surfaces and angles.",
      items: ["120-minute product shoot", "25 edited photos", "3 surface options", "Reflection and dust cleanup"]
    },
    premium: {
      price: 450,
      duration: "4 Hours",
      photos: "50 Edited Photos",
      delivery: "48 Hours",
      editing: "Included",
      retouch: "Full Retouching",
      outfit: "Custom Set Design",
      desc: "Detailed product set shoot with retouching and close-ups.",
      items: ["4-hour studio shoot", "50 retouched photos", "Close-up detail shots", "48-hour delivery"]
    }
  }
};

function getService(type) {
  return services[type] || services.portrait;
}

function getParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

// Mobilde cozunurluk değişikliği için menu tgogle
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
}

// page2details(details.html)
if (document.getElementById("detail-page")) {
  const type = getParam("type") || "portrait";
  const data = getService(type);

  document.getElementById("detail-title").textContent = data.title;
  document.getElementById("detail-description").textContent = data.description;
  document.getElementById("detail-style").textContent = data.style;
  document.getElementById("detail-main-image").src = data.mainImage;

  for (let i = 0; i < 3; i++) {
    document.getElementById("gallery-img-" + (i + 1)).src = data.gallery[i].img;
    document.getElementById("gallery-cap-" + (i + 1)).textContent = data.gallery[i].text;
  }

  const levels = ["basic", "standard", "premium"];
  for (let i = 0; i < levels.length; i++) {
    const lvl = levels[i];
    const pkg = data[lvl];
    document.getElementById(lvl + "-desc").textContent = pkg.desc;
    document.getElementById(lvl + "-price").textContent = "$" + pkg.price;
    document.getElementById(lvl + "-duration").textContent = pkg.duration;
    document.getElementById(lvl + "-photos").textContent = pkg.photos;
    document.getElementById(lvl + "-delivery").textContent = pkg.delivery;
    document.getElementById(lvl + "-retouch").textContent = pkg.retouch;
    document.getElementById(lvl + "-book-btn").href = "booking.html?type=" + type + "&package=" + lvl;

    for (let j = 0; j < 4; j++) {
      document.getElementById(lvl + "-item-" + (j + 1)).textContent = pkg.items[j];
    }
  }
}

// Booking.html js
const bookingForm = document.getElementById("booking-form");
if (bookingForm) {
  const typeSelect = document.getElementById("photography-type");
  const pkgSelect = document.getElementById("package-level");
  const dateInput = document.getElementById("preferred-date");

  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;

  const urlType = getParam("type");
  const urlPkg = getParam("package");
  if (urlType && services[urlType]) typeSelect.value = urlType;
  if (urlPkg === "basic" || urlPkg === "standard" || urlPkg === "premium") pkgSelect.value = urlPkg;

  function updateSummary() {
    const t = typeSelect.value;
    const p = pkgSelect.value;
    if (!t || !p) {
      document.getElementById("summary-type").textContent = "Not selected";
      document.getElementById("summary-package").textContent = "Not selected";
      document.getElementById("summary-duration").textContent = "-";
      document.getElementById("summary-photos").textContent = "-";
      document.getElementById("summary-delivery").textContent = "-";
      document.getElementById("summary-price").textContent = "$0";
      return;
    }

    const pkg = getService(t)[p];
    const names = { basic: "Basic Package", standard: "Standard Package", premium: "Premium Package" };
    document.getElementById("summary-type").textContent = getService(t).title;
    document.getElementById("summary-package").textContent = names[p];
    document.getElementById("summary-duration").textContent = pkg.duration;
    document.getElementById("summary-photos").textContent = pkg.photos;
    document.getElementById("summary-delivery").textContent = pkg.delivery;
    document.getElementById("summary-price").textContent = "$" + pkg.price;
  }

  updateSummary();
  typeSelect.addEventListener("change", updateSummary);
  pkgSelect.addEventListener("change", updateSummary);

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const errors = document.querySelectorAll(".error-message");
    for (let i = 0; i < errors.length; i++) errors[i].textContent = "";
    const badInputs = document.querySelectorAll(".input-error");
    for (let i = 0; i < badInputs.length; i++) badInputs[i].classList.remove("input-error");
    document.getElementById("form-error-banner").classList.add("hidden");

    let valid = true;
    function setError(id, errId, msg) {
      document.getElementById(id).classList.add("input-error");
      document.getElementById(errId).textContent = msg;
      valid = false;
    }

    const fullName = document.getElementById("full-name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const photoType = typeSelect.value;
    const pkgLevel = pkgSelect.value;
    const prefDate = dateInput.value;
    const prefTime = document.getElementById("preferred-time").value;
    const count = Number(document.getElementById("participants").value);
    const terms = document.getElementById("terms").checked;

    if (fullName.length < 2) setError("full-name", "error-full-name", "Please enter your full name.");
    if (!email.includes("@") || !email.includes(".")) setError("email", "error-email", "Please enter a valid email.");
    if (phone.length < 7) setError("phone", "error-phone", "Please enter a valid phone number.");
    if (!photoType) setError("photography-type", "error-photography-type", "Please select a photography type.");
    if (!pkgLevel) setError("package-level", "error-package-level", "Please select a package.");
    if (!prefDate || prefDate < today) setError("preferred-date", "error-preferred-date", "Please select a valid date.");
    if (!prefTime) setError("preferred-time", "error-preferred-time", "Please select a time.");
    if (count < 1 || count > 50) setError("participants", "error-participants", "Participants must be between 1 and 50.");
    if (!terms) setError("terms", "error-terms", "Please accept the terms.");

    if (!valid) {
      document.getElementById("form-error-banner").classList.remove("hidden");
      return;
    }

    const names = { basic: "Basic Package", standard: "Standard Package", premium: "Premium Package" };
    document.getElementById("confirm-name").textContent = fullName;
    document.getElementById("confirm-type").textContent = getService(photoType).title;
    document.getElementById("confirm-package").textContent = names[pkgLevel];
    document.getElementById("confirm-date").textContent = prefDate;
    document.getElementById("confirm-time").textContent = prefTime;
    document.getElementById("confirm-price").textContent = "$" + getService(photoType)[pkgLevel].price;

    document.getElementById("booking-form-wrapper").classList.add("hidden");
    document.getElementById("booking-confirmation").classList.remove("hidden");
  });

  document.getElementById("book-another-btn").addEventListener("click", function () {
    bookingForm.reset();
    document.getElementById("booking-confirmation").classList.add("hidden");
    document.getElementById("booking-form-wrapper").classList.remove("hidden");
    updateSummary();
  });
}
