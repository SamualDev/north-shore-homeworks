// North Shore Homeworks demo script
// JavaScript handles the phone menu, keyboard support, and quote-form errors.
// The emergency number is a normal phone link.

// ----- Mobile menu -----

var menuButton = document.getElementById("menu-button");
var navMenu = document.getElementById("site-nav");

function isMobileMenu() {
  return window.getComputedStyle(menuButton).display !== "none";
}

function openMenu() {
  navMenu.classList.add("is-open");
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.setAttribute("aria-label", "Close menu");
  navMenu.setAttribute("role", "dialog");
  navMenu.setAttribute("aria-modal", "true");
  navMenu.setAttribute("aria-label", "Site menu");

  var firstLink = navMenu.querySelector("a");
  if (firstLink) {
    firstLink.focus();
  }
}

function closeMenu(returnFocus) {
  navMenu.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  navMenu.removeAttribute("role");
  navMenu.removeAttribute("aria-modal");
  navMenu.removeAttribute("aria-label");

  if (returnFocus) {
    menuButton.focus();
  }
}

function toggleMenu() {
  if (navMenu.classList.contains("is-open")) {
    closeMenu(true);
  } else {
    openMenu();
  }
}

function getMenuFocusable() {
  var items = [menuButton];
  var links = navMenu.querySelectorAll("a");
  for (var i = 0; i < links.length; i++) {
    items.push(links[i]);
  }
  return items;
}

function trapMenuFocus(event) {
  if (!navMenu.classList.contains("is-open") || !isMobileMenu()) {
    return;
  }

  if (event.key === "Escape") {
    closeMenu(true);
    return;
  }

  if (event.key !== "Tab") {
    return;
  }

  var focusable = getMenuFocusable();
  var firstItem = focusable[0];
  var lastItem = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === firstItem) {
    event.preventDefault();
    lastItem.focus();
  } else if (!event.shiftKey && document.activeElement === lastItem) {
    event.preventDefault();
    firstItem.focus();
  }
}

menuButton.addEventListener("click", toggleMenu);
document.addEventListener("keydown", trapMenuFocus);

var navLinks = navMenu.querySelectorAll("a");

for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    closeMenu(false);
  });
}

// ----- Free estimate form -----

var quoteForm = document.getElementById("quote-form");
var formSuccess = document.getElementById("form-success");
var errorSummary = document.getElementById("error-summary");
var errorList = document.getElementById("error-list");

function clearFieldError(fieldId) {
  var field = document.getElementById(fieldId);
  var error = document.getElementById(fieldId + "-error");
  field.removeAttribute("aria-invalid");
  error.hidden = true;
  error.textContent = "";
}

function showFieldError(fieldId, message) {
  var field = document.getElementById(fieldId);
  var error = document.getElementById(fieldId + "-error");
  field.setAttribute("aria-invalid", "true");
  error.hidden = false;
  error.textContent = message;
}

function countDigits(text) {
  var digits = 0;
  for (var i = 0; i < text.length; i++) {
    if (text[i] >= "0" && text[i] <= "9") {
      digits = digits + 1;
    }
  }
  return digits;
}

function showFormSuccess(event) {
  event.preventDefault();

  var nameField = document.getElementById("quote-name");
  var phoneField = document.getElementById("quote-phone");
  var townField = document.getElementById("quote-town");
  var serviceField = document.getElementById("quote-service");
  var problems = [];

  clearFieldError("quote-name");
  clearFieldError("quote-phone");
  clearFieldError("quote-town");
  clearFieldError("quote-service");
  errorSummary.hidden = true;
  errorList.innerHTML = "";
  formSuccess.hidden = true;

  if (nameField.value.trim() === "") {
    showFieldError("quote-name", "Error: Enter your name. Example: Jordan Lee.");
    problems.push("Name: Enter your name. Example: Jordan Lee.");
  }

  if (countDigits(phoneField.value) < 10) {
    showFieldError("quote-phone", "Error: Enter a 10-digit phone number, such as 631-555-0100.");
    problems.push("Phone: Enter a 10-digit phone number, such as 631-555-0100.");
  }

  if (townField.value.trim() === "") {
    showFieldError("quote-town", "Error: Enter your town. Example: Hauppauge.");
    problems.push("Town: Enter your town. Example: Hauppauge.");
  }

  if (serviceField.value === "") {
    showFieldError("quote-service", "Error: Choose roofing, plumbing, or HVAC.");
    problems.push("Service: Choose roofing, plumbing, or HVAC.");
  }

  if (problems.length > 0) {
    for (var p = 0; p < problems.length; p++) {
      var item = document.createElement("li");
      item.textContent = problems[p];
      errorList.appendChild(item);
    }
    errorSummary.hidden = false;
    errorSummary.focus();
    return;
  }

  formSuccess.hidden = false;
  quoteForm.reset();
  formSuccess.focus();
}

quoteForm.addEventListener("submit", showFormSuccess);
