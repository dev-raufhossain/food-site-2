// ===== START: Current Date Time =====
const liveDateTime = document.getElementById("liveDateTime");

if (liveDateTime) {
  const updateDateTime = function () {
    liveDateTime.textContent = new Date().toLocaleString();
  };

  updateDateTime();
  setInterval(updateDateTime, 1000);
}
// ===== END: Current Date Time =====

// ===== START: Reservation Summary =====
const reservationForm = document.getElementById("reservationForm");

if (reservationForm) {
  reservationForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const getValue = function (id) {
      const el = document.getElementById(id);
      return el ? el.value : "";
    };

    const summary =
      "Name: " + getValue("resName") +
      "\nEmail: " + getValue("resEmail") +
      "\nPhone: " + getValue("resPhone") +
      "\nGuests: " + getValue("resGuests") +
      "\nDate: " + getValue("resDate") +
      "\nTime: " + getValue("resTime") +
      "\nSpecial Request: " + (getValue("resRequest") || "N/A");

    const summaryTarget = document.getElementById("reservationSummaryText");
    if (summaryTarget) summaryTarget.textContent = summary;

    const modalElement = document.getElementById("reservationModal");
    if (modalElement && window.bootstrap) {
      new bootstrap.Modal(modalElement).show();
    }

    reservationForm.reset();
  });
}
// ===== END: Reservation Summary =====
