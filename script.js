let count = 0;

function simulateLogin() {
  const username = document.getElementById("fsUsername").value.trim();
  const password = document.getElementById("fsPassword").value.trim();
  const result = document.getElementById("fsResult");

  if (username === "" || password === "") {
    result.innerHTML = '<span class="error-text">Frontend validation:</span> Username and password are required before the request can continue.';
    return;
  }

  if (username === "student" && password === "pass123") {
    result.innerHTML = '<span class="success-text">Success:</span> Frontend sent the request, backend validated the input, database found the user, and the response returned successfully.';
  } else {
    result.innerHTML = '<span class="error-text">Error:</span> Backend checked the database, but the login details did not match a stored user.';
  }
}

function showHtmlForm(event) {
  event.preventDefault();
  const name = document.getElementById("htmlName").value.trim();
  const topic = document.getElementById("htmlTopic").value;
  const reason = document.getElementById("htmlReason").value.trim();
  const result = document.getElementById("htmlFormResult");

  if (name === "") {
    result.innerHTML = '<span class="error-text">Please enter a student name.</span>';
    return;
  }

  result.innerHTML = `<span class="success-text">HTML form submitted:</span> ${name} selected ${topic}. ${reason ? "Reason: " + reason : ""}`;
}

function toggleCssPreview() {
  const card = document.getElementById("cssPreview");
  card.classList.toggle("alt");
}

function increaseCounter() {
  count = count + 1;
  document.getElementById("counterValue").textContent = count;
}

function resetCounter() {
  count = 0;
  document.getElementById("counterValue").textContent = count;
}

function validateJsForm(event) {
  event.preventDefault();
  const name = document.getElementById("jsName").value.trim();
  const email = document.getElementById("jsEmail").value.trim();
  const result = document.getElementById("jsValidationResult");

  if (name === "" || email === "") {
    result.innerHTML = '<span class="error-text">Validation failed:</span> Name and email are required.';
    return;
  }

  if (!email.includes("@")) {
    result.innerHTML = '<span class="error-text">Validation failed:</span> Email must contain @.';
    return;
  }

  result.innerHTML = `<span class="success-text">Validation successful:</span> Thank you ${name}. Your email address has been accepted.`;
}

function addTask() {
  const input = document.getElementById("taskInput");
  const list = document.getElementById("taskList");
  const value = input.value.trim();

  if (value === "") {
    input.focus();
    return;
  }

  const item = document.createElement("li");
  item.textContent = value;
  list.appendChild(item);
  input.value = "";
}
