document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation: open and close the menu on small screens.
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Set the earliest selectable departure date to today.
  const departureDate = document.querySelector("#departureDate");
  const returnDate = document.querySelector("#returnDate");
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().slice(0, 10);

  if (departureDate) departureDate.min = localToday;

  if (departureDate && returnDate) {
    departureDate.addEventListener("change", () => {
      returnDate.min = departureDate.value;
      if (returnDate.value && returnDate.value < departureDate.value) {
        returnDate.value = "";
      }
    });
  }

  // Simple illustrative base prices, not live fares or supplier quotes.
  const destinationPrices = {
    "Turkey": 650, "Saudi Arabia": 520, "Dubai": 430,
    "Malaysia": 590, "United Kingdom": 890,
    "Thailand": 560, "Maldives": 980
  };
  const classMultipliers = {
    "Economy": 1, "Premium Economy": 1.45, "Business": 2.4, "First": 3.5
  };
  const servicePrices = {
    "Hotel booking": 180, "Airport pickup": 45,
    "Travel insurance": 35, "Tour guide": 90
  };

  const bookingForm = document.querySelector("#bookingForm");
  const estimateValue = document.querySelector("#estimateValue");
  const feedback = document.querySelector("#bookingFeedback");

  // Recalculate the estimate whenever trip options change.
  function calculateEstimate() {
    if (!bookingForm || !estimateValue) return 0;
    const destination = bookingForm.destination.value;
    if (!destination || !destinationPrices[destination]) {
      estimateValue.textContent = "Select a destination";
      return 0;
    }

    const travellerCount = Number(bookingForm.travellers.value || 1);
    const classMultiplier = classMultipliers[bookingForm.travelClass.value] || 1;
    const selectedServices = [...bookingForm.querySelectorAll('input[name="services"]:checked')]
      .map((item) => item.value);
    const serviceTotal = selectedServices.reduce((sum, service) => sum + servicePrices[service], 0);
    const total = Math.round((destinationPrices[destination] * classMultiplier * travellerCount) + serviceTotal);
    estimateValue.textContent = new Intl.NumberFormat("en-US", {
      style: "currency", currency: "USD", maximumFractionDigits: 0
    }).format(total);
    return total;
  }

  if (bookingForm) {
    bookingForm.addEventListener("input", calculateEstimate);
    bookingForm.addEventListener("change", calculateEstimate);

    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      feedback.classList.remove("success");

      if (!bookingForm.reportValidity()) {
        feedback.textContent = "Please complete the required fields before continuing.";
        return;
      }

      if (returnDate.value < departureDate.value) {
        feedback.textContent = "Return date must be on or after your departure date.";
        return;
      }

      const formData = new FormData(bookingForm);
      const booking = Object.fromEntries(formData.entries());
      booking.services = formData.getAll("services");
      booking.estimate = calculateEstimate();
      booking.currency = "USD";
      booking.createdAt = new Date().toISOString();

      try {
        localStorage.setItem("aeroviaBooking", JSON.stringify(booking));
        feedback.textContent = "Your demo summary is ready. Opening the booking summary…";
        feedback.classList.add("success");
        window.location.href = "Book-summary.html";
      } catch (error) {
        feedback.textContent = "Your browser could not save this demo booking. Please check local storage settings.";
      }
    });

    bookingForm.addEventListener("reset", () => {
      window.setTimeout(() => {
        if (feedback) feedback.textContent = "";
        if (returnDate) returnDate.min = departureDate ? departureDate.value : localToday;
        calculateEstimate();
      }, 0);
    });
  }

  // Read the saved demo booking and display it on the summary page.
  const summaryStatus = document.querySelector("#summaryStatus");
  if (summaryStatus) {
    const saved = localStorage.getItem("aeroviaBooking");
    if (saved) {
      try {
        const booking = JSON.parse(saved);
        summaryStatus.textContent = "Demo booking details saved";
        document.querySelector("#summarySubtext").textContent =
          "Created in this browser. This is a request summary, not a confirmed reservation.";

        const addRows = (targetId, rows) => {
          const target = document.querySelector(targetId);
          target.innerHTML = "";
          rows.forEach(([label, value]) => {
            const dt = document.createElement("dt");
            const dd = document.createElement("dd");
            dt.textContent = label;
            dd.textContent = value || "—";
            target.append(dt, dd);
          });
        };

        addRows("#passengerDetails", [
          ["Full name", booking.fullName], ["Email", booking.email],
          ["Phone", booking.phone], ["CNIC / Passport", booking.passport]
        ]);
        addRows("#travelDetails", [
          ["From", booking.departure], ["Destination", booking.destination],
          ["Departure", booking.departureDate], ["Return", booking.returnDate],
          ["Travellers", booking.travellers], ["Class", booking.travelClass]
        ]);
        addRows("#serviceDetails", [
          ["Services", (booking.services || []).join(", ") || "None selected"],
          ["Payment preference", booking.payment],
          ["Special requests", booking.specialRequests || "None"]
        ]);
        document.querySelector("#summaryTotal").textContent =
          new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
            .format(Number(booking.estimate || 0));
      } catch (error) {
        summaryStatus.textContent = "Saved booking could not be read";
      }
    }
  }

  const clearButton = document.querySelector("#clearBooking");
  if (clearButton) {
    clearButton.addEventListener("click", () => {
      localStorage.removeItem("aeroviaBooking");
      window.location.reload();
    });
  }

  // Contact form: front-end validation and a local demo confirmation only.
  const contactForm = document.querySelector("#contactForm");
  if (contactForm) {
    const contactFeedback = document.querySelector("#contactFeedback");
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      contactFeedback.classList.remove("success");
      if (!contactForm.reportValidity()) {
        contactFeedback.textContent = "Please complete all required fields with a valid email.";
        return;
      }
      contactFeedback.textContent =
        "Thanks! Your message passed the demo checks. No email has been sent from this website.";
      contactFeedback.classList.add("success");
      contactForm.reset();
    });
  }
});
