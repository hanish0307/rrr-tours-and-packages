// IMPORTANT: Replace this demo number with the company's WhatsApp number.
// Use country code + number only. Example for India: 919876543210
const WHATSAPP_NUMBER = "919940313063";

document.getElementById("year").textContent = new Date().getFullYear();

// Clicking a package's Enquire button preselects that package in the form.
document.querySelectorAll("[data-package]").forEach((button) => {
  button.addEventListener("click", () => {
    const packageName = button.dataset.package;
    const destination = document.getElementById("destination");
    const message = document.getElementById("message");

    const packageToDestination = {
      "Kerala Backwater Escape": "Kerala",
      "Goa Coastal Getaway": "Goa",
      "Shimla & Manali Retreat": "Shimla & Manali",
      "Royal Rajasthan Trail": "Rajasthan",
      "Varanasi Heritage Visit": "Varanasi",
      "Kashmir Valley Explorer": "Kashmir"
    };

    destination.value = packageToDestination[packageName] || "Other / Custom trip";
    message.value = `I am interested in the ${packageName} package. Please share more details.`;
  });
});

// Build a WhatsApp message from the enquiry form.
document.getElementById("enquiryForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const destination = document.getElementById("destination").value;
  const date = document.getElementById("travelDate").value || "Not decided";
  const travellers = document.getElementById("travellers").value || "Not specified";
  const budget = document.getElementById("budget").value;
  const extra = document.getElementById("message").value.trim() || "None";

  if (!/^[0-9+\-\s()]{7,18}$/.test(phone)) {
    document.getElementById("formStatus").textContent = "Please enter a valid contact number.";
    return;
  }

  const whatsappMessage =
`Hello RRR Tours & Packages!
I would like to enquire about a trip.

Name: ${name}
Contact number: ${phone}
Destination: ${destination}
Travel date: ${date}
Travellers: ${travellers}
Approx. budget: ${budget}
Additional requirements: ${extra}

Please share the package details.`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  document.getElementById("formStatus").textContent = "WhatsApp opened with your enquiry. Press Send in WhatsApp to submit it.";
});
