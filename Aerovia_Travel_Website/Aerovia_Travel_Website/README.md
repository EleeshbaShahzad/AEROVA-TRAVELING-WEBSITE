# Aerovia Travel — Travel Booking Website

A responsive travel-agency frontend built with **HTML, CSS and JavaScript**. The visual identity uses a light silver/grey foundation, charcoal typography and bright pink accents for a modern, understated professional look.

## Brand direction

**Aerovia Travel** is an original project brand name and a custom vector logo created for this website. The logo combines a silver globe, an orbital flight path and an aircraft motif. It is saved as an editable `aerovia-logo.svg` file.

## Project files

```text
Aerovia_Travel_Website/
├── index.html             # Main trip booking form and landing page
├── Book-summary.html      # Reads and displays the saved demo booking
├── contact.html           # Agency contact details and message form
├── style.css              # Responsive layout, typography, colours and components
├── script.js              # Navigation, validation, estimate and local demo storage
└── aerovia-logo.svg       # Custom vector logo
```

## Features

- Responsive navigation with a mobile menu.
- Multi-section trip request form:
  - Personal information
  - Departure city and destination
  - Departure and return dates
  - Number of travellers and travel class
  - Optional hotel, pickup, insurance and guide services
  - Special requests and preferred payment method
- Front-end required-field and date validation.
- Illustrative trip estimate that updates when options change.
- Booking summary populated from browser `localStorage`.
- Contact form validation with a local demo confirmation.
- Custom SVG logo and responsive styling for desktop, tablet and mobile.

## Run locally

1. Download and extract the project ZIP.
2. Open the extracted folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Fill out the booking form and select **Create booking summary**.
5. The browser opens `Book-summary.html` with the locally saved demo details.

All six project files should remain in the same folder so the relative links and assets work.

## Important demo limitations

This is a **frontend demonstration**, not a production booking platform.

- The displayed prices are illustrative estimates in USD. They are not live flight, hotel or supplier prices.
- The form saves data only in the current browser using `localStorage`.
- No booking is transmitted to an agency or travel supplier.
- No payment is processed.
- The contact form does not send an email.
- Contact details on the contact page are placeholders and must be replaced with verified agency information before publishing.
- For a production launch, connect a secure backend, database, email service, live pricing/availability provider and payment gateway. Add appropriate privacy, security and legal notices.

## Technologies

- HTML5
- CSS3 (responsive layouts, custom properties, media queries)
- Vanilla JavaScript (DOM events, form validation, `localStorage`)
- SVG for the brand logo

---

© 2026 Aerovia Travel — educational frontend project.
