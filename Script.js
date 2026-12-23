
/* HARJIT PANEL V10 */
(() => {
  "use strict";

  const get = (id) => document.getElementById(id);

  function log(message) {
    const box = get("logs");
    if (!box) return;

    const line = document.createElement("div");
    const status = document.createElement("span");

    status.className = "green";
    status.textContent = "[OK] ";

    line.append(status, document.createTextNode(message));
    box.appendChild(line);
    box.scrollTop = box.scrollHeight;
  }

  function addSession() {
    const input = get("session");
    const list = get("sessionlist");

    if (!input || !list) return;

    const value = input.value.trim();

    if (!value) {
      log("Enter a demo session label first");
      return;
    }

    const row = document.createElement("div");
    row.className = "saved";

    const label = document.createElement("b");
    label.textContent = value;

    const state = document.createElement("span");
    state.className = "green";
    state.textContent = "● DEMO";

    row.append(label, state);
    list.appendChild(row);

    input.value = "";

    const total = list.querySelectorAll(".saved").length;

    if (get("accounts")) {
      get("accounts").textContent = total;
    }

    log("Demo session added");
  }

  function saveConfig() {
    log("Engine configuration saved locally");
  }

  function savePayload() {
    const status = get("payloadstatus");

    if (status) {
      status.textContent = "Draft saved in this page session.";
    }

    log("Payload draft saved");
  }

  function previewPayload() {
    const spam = get("spam");
    const nc = get("nc");
    const status = get("payloadstatus");

    const length =
      (spam ? spam.value.length : 0) +
      (nc ? nc.value.length : 0);

    if (status) {
      status.textContent =
        "Preview ready: " + length + " characters";
    }

    log("Payload preview generated");
  }

  function toggleSwitch() {
    const control = get("demoSwitch");
    if (!control) return;

    const enabled = control.classList.toggle("on");

    control.setAttribute(
      "aria-checked",
      String(enabled)
    );

    log("Demo network setting changed");
  }

  let testCount = 0;

  function runTest() {
    testCount++;

    if (get("dispatched")) {
      get("dispatched").textContent = testCount;
    }

    if (get("dispatchstatus")) {
      get("dispatchstatus").textContent =
        "Status: LOCAL TEST COMPLETE";
    }

    log("Local test completed. No external message sent.");
  }

  function clearLogs() {
    const box = get("logs");

    if (box) {
      box.replaceChildren();
      log("Logs cleared");
    }
  }

  function bind(id, event, callback) {
    const element = get(id);

    if (element) {
      element.addEventListener(event, callback);
    }
  }

  function init() {
    bind("addSessionBtn", "click", addSession);
    bind("saveConfigBtn", "click", saveConfig);
    bind("savePayloadBtn", "click", savePayload);
    bind("previewPayloadBtn", "click", previewPayload);
    bind("demoSwitch", "click", toggleSwitch);
    bind("testDispatchBtn", "click", runTest);
    bind("clearLogsBtn", "click", clearLogs);

    bind("session", "keydown", (event) => {
      if (event.key === "Enter") {
        addSession();
      }
    });

    log("HARJIT PANEL V10 loaded successfully");
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      init,
      { once: true }
    );
  } else {
    init();
  }
})();
