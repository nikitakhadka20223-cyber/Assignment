// Get elements
const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");
const ageValue = document.getElementById("ageValue");
const checkbox = document.getElementById("checkbox");
const radios = document.getElementsByName("course");

// Show age value live
ageInput.addEventListener("input", () => {
  ageValue.textContent = ageInput.value;
});

// Form validation
form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop form from submitting

  let valid = true;

  // Name validation
  if (nameInput.value.trim() === "") {
    setError(nameInput, "Name is required");
    valid = false;
  } else {
    setSuccess(nameInput);
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (emailInput.value.trim() === "") {
    setError(emailInput, "Email is required");
    valid = false;
  } else if (!emailInput.value.match(emailPattern)) {
    setError(emailInput, "Enter a valid email");
    valid = false;
  } else {
    setSuccess(emailInput);
  }

  // Course validation
  let courseSelected = false;
  for (let radio of radios) {
    if (radio.checked) {
      courseSelected = true;
      break;
    }
  }
  if (!courseSelected) {
    alert("Please select a course");
    valid = false;
  }

  // Checkbox validation
  if (!checkbox.checked) {
    setError(checkbox, "You must agree to terms");
    valid = false;
  } else {
    setSuccess(checkbox);
  }

  if (valid) {
    alert("✅ Form submitted successfully!");
    form.reset();
    ageValue.textContent = "18"; // reset age display
  } else {
    alert("⚠️ Please fill in all required fields.");
  }
});

// Helper functions
function setError(input, message) {
  const formControl = input.parentElement;
  const small = formControl.querySelector("small");
  if (small) {
    small.innerText = message;
    small.style.color = "red";
  }
  input.style.border = "2px solid red";
}

function setSuccess(input) {
  const formControl = input.parentElement;
  const small = formControl.querySelector("small");
  if (small) {
    small.innerText = "";
  }
  input.style.border = "2px solid green";
}
