"use strict";
/* Instructor-provided demo safety helper. Keep this file unchanged.
   It cancels submission and displays a local status message.
   It does not read, send, log, or store form field values.
   Form controls stay disabled if this helper does not load. */
const demoForm = document.getElementById("contact-demo");
const demoFields = document.getElementById("demo-fields");
const demoStatus = document.getElementById("demo-status");
if (demoForm && demoFields && demoStatus) {
  demoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    demoStatus.textContent =
      "Demo complete: the browser accepted the required fields. " +
      "No message was sent and no entered values were stored by this page.";
  });
  demoForm.addEventListener("input", function () {
    demoStatus.textContent = "Demo only. Use fictional information.";
  });
  demoFields.disabled = false;
}
