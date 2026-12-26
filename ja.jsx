
const services = [
  {
    icon: "💻",
    title: "Laptop Repair",
    description: "Screen, keyboard, battery and laptop repair.",
    price: "From $15"
  },
  {
    icon: "🖥️",
    title: "Desktop Repair",
    description: "Desktop hardware repair and troubleshooting.",
    price: "From $20"
  },
  {
    icon: "⚙️",
    title: "Software & Windows",
    description: "Windows installation, drivers and virus removal.",
    price: "From $10"
  },
  {
    icon: "💾",
    title: "Data Recovery",
    description: "Recover important files from damaged drives.",
    price: "From $25"
  },
  {
    icon: "🚀",
    title: "PC Upgrade",
    description: "Upgrade RAM, SSD and computer performance.",
    price: "From $15"
  },
  {
    icon: "🧹",
    title: "Computer Cleaning",
    description: "Computer cleaning and overheating solutions.",
    price: "From $12"
  }
];

// Display services
const servicesGrid = document.getElementById("servicesGrid");

services.forEach((service) => {
  servicesGrid.innerHTML += `
    <div class="border rounded-2xl p-7 hover:shadow-xl transition">
      <div class="text-4xl">${service.icon}</div>

      <h3 class="text-xl font-bold mt-5">
        ${service.title}
      </h3>

      <p class="text-slate-500 mt-3 leading-7">
        ${service.description}
      </p>

      <div class="flex justify-between items-center mt-6 border-t pt-5">
        <span class="text-blue-600 font-bold">
          ${service.price}
        </span>

        <a href="#contact" class="font-bold text-sm">
          Book Now →
        </a>
      </div>
    </div>
  `;
});

// Pricing plans
const plans = [
  {
    name: "Basic Checkup",
    price: "$10",
    features: ["Device inspection", "Basic troubleshooting", "Repair estimate"]
  },
  {
    name: "Standard Repair",
    price: "$25",
    features: ["Complete diagnosis", "Repair service", "Performance testing"]
  },
  {
    name: "Advanced Service",
    price: "$45",
    features: ["Detailed diagnosis", "Advanced repair", "Quality testing"]
  }
];

const pricingGrid = document.getElementById("pricingGrid");

plans.forEach((plan) => {
  pricingGrid.innerHTML += `
    <div class="border rounded-3xl p-8 shadow-sm">
      <h3 class="text-2xl font-bold">${plan.name}</h3>

      <h2 class="text-5xl font-black text-blue-600 mt-6">
        ${plan.price}
      </h2>

      <ul class="mt-8 space-y-4 text-slate-600">
        ${plan.features.map(item => `<li>✓ ${item}</li>`).join("")}
      </ul>

      <a href="#contact"
        class="block text-center bg-blue-600 text-white rounded-full p-4 mt-8">
        Choose Plan
      </a>
    </div>
  `;
});

// Service dropdown
const serviceSelect = document.getElementById("serviceSelect");

services.forEach((service) => {
  serviceSelect.innerHTML += `
    <option value="${service.title}">
      ${service.title}
    </option>
  `;
});

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// Close mobile menu after clicking a link
mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });
});

// Contact form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name");

  formMessage.textContent =
    `Thank you ${name}! Your request has been prepared.`;

  formMessage.classList.remove("hidden");

  contactForm.reset();
});

// Current year
document.getElementById("year").textContent =
  new Date().getFullYear();
