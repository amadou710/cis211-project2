"use strict";

const estimateForm = document.getElementById("estimate-form");

if (estimateForm) {
  const totalOutput = document.getElementById("estimate-total");
  const timeOutput = document.getElementById("estimate-time");
  const detailOutput = document.getElementById("estimate-detail");
  const statusOutput = document.getElementById("estimate-status");
  const previewButton = document.getElementById("preview-request");
  const services = {
    screen: { min: 80, max: 190, hours: 2, label: "Screen Replacement" },
    os: { min: 45, max: 45, hours: 3, label: "OS Fresh Install" },
    software: { min: 30, max: 30, hours: 1, label: "Software & Drivers" },
    upgrade: { min: 40, max: 40, hours: 2, label: "SSD/RAM Upgrade" },
    virus: { min: 55, max: 55, hours: 3, label: "Virus Removal & Tune-Up" }
  };

  function updateEstimate() {
    const selected = Array.from(estimateForm.querySelectorAll('input[name="service"]:checked'))
      .map((input) => services[input.value]);
    if (selected.length === 0) {
      totalOutput.textContent = "Choose services";
      timeOutput.textContent = "—";
      detailOutput.textContent = "Parts for SSD/RAM upgrades are quoted separately.";
      statusOutput.textContent = "No details are sent or stored.";
      return;
    }

    const minimum = selected.reduce((sum, service) => sum + service.min, 0);
    const maximum = selected.reduce((sum, service) => sum + service.max, 0);
    const hasUpgrade = estimateForm.querySelector('input[value="upgrade"]:checked') !== null;
    totalOutput.textContent = minimum === maximum
      ? `$${minimum}${hasUpgrade ? " + parts" : ""}`
      : `$${minimum}–$${maximum}${hasUpgrade ? " + parts" : ""}`;

    const longestJob = Math.max(...selected.map((service) => service.hours));
    const device = document.getElementById("device-type");
    const deviceLabel = device.options[device.selectedIndex].text;
    timeOutput.textContent = selected.length === 1 && selected[0].hours <= 2
      ? (selected[0].hours === 1 ? "Most installs same day" : "Same day to 24 hours")
      : longestJob <= 3 && selected.length <= 2
        ? "Usually within 24 hours"
        : "Allow 1–2 business days";
    detailOutput.textContent = `${deviceLabel}: ${selected.map((service) => service.label).join(" + ")}. Parts for SSD/RAM upgrades are quoted separately.`;
    statusOutput.textContent = "Sample estimate updated. No details are sent or stored.";
  }

  estimateForm.addEventListener("change", updateEstimate);
  estimateForm.addEventListener("input", (event) => {
    if (event.target.name === "notes") {
      statusOutput.textContent = "Your note stays in this browser only. No details are sent or stored.";
    }
  });
  previewButton.addEventListener("click", () => {
    if (!estimateForm.reportValidity()) return;
    if (estimateForm.querySelectorAll('input[name="service"]:checked').length === 0) {
      statusOutput.textContent = "Choose at least one service to preview a demo request.";
      estimateForm.querySelector('input[name="service"]').focus();
      return;
    }
    statusOutput.textContent = "Demo complete: your sample request was previewed. No appointment was booked, no message was sent, and no payment was charged.";
  });
}
