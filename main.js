// DOM Elements
const descriptionInput = document.getElementById("Description1");
const amountInput = document.getElementById("amount1");
const typeSelect = document.getElementById("types1");
const addButton = document.getElementById("button-Add");
const resetButton = document.getElementById("button-reset");
const entryList = document.getElementById("entry-list");
const totalIncomeEl = document.getElementById("total-income");
const totalExpenseEl = document.getElementById("total-expence");
const netBalanceEl = document.getElementById("net-balance");
const filterRadios = document.getElementsByName("filter");
const footerMessage = document.getElementById("footer");

// Data Store
let entries = JSON.parse(localStorage.getItem("entries")) || [];

// 🔄 Render Entries
function renderEntries() {
  entryList.innerHTML = "";
  let filter = [...filterRadios].find(r => r.checked)?.value || "all";

  let filteredEntries = entries.filter(entry => {
    if (filter === "all") return true;
    return entry.type === filter;
  });

  if (filteredEntries.length === 0) {
    footerMessage.textContent = "No entries found";
  } else {
    footerMessage.textContent = "";
  }

  filteredEntries.forEach((entry, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${entry.description}</strong> - ₹${entry.amount} 
      <em>(${entry.type})</em>
      <button onclick="editEntry(${index})">Edit✏️</button>
      <button id="deletebtn" onclick="deleteEntry(${index})">Delete🗑️</button>
    `;
    entryList.appendChild(li);
  });



  updateSummary();
}

// 📊 Update Summary
function updateSummary() {
  let income = entries
    .filter(e => e.type === "income")
    .reduce((sum, e) => sum + e.amount, 0);
  let expense = entries
    .filter(e => e.type === "expense")
    .reduce((sum, e) => sum + e.amount, 0);
  let balance = income - expense;

  totalIncomeEl.innerHTML = income;
  totalExpenseEl.innerHTML = expense;
  netBalanceEl.innerHTML = balance;
}

// ➕ Add Entry
addButton.addEventListener("click", function (e) {
  e.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const type = typeSelect.value.toLowerCase();

  if (!description || isNaN(amount)) return;

  entries.push({ description, amount, type });
  saveEntries();
  renderEntries();
  resetForm();
});

// 🔄 Reset Form
resetButton.addEventListener("click", function (e) {
  e.preventDefault();
  resetForm();
});

function resetForm() {
  descriptionInput.value = "";
  amountInput.value = "";
  typeSelect.value = "Expense";
}

// ✏️ Edit Entry
function editEntry(index) {
  const entry = entries[index];
  descriptionInput.value = entry.description;
  amountInput.value = entry.amount;
  typeSelect.value = entry.type.charAt(0).toUpperCase() + entry.type.slice(1);

  // Remove the old entry before re-adding
  entries.splice(index, 1);
  saveEntries();
  renderEntries();
}

// 🗑️ Delete Entry
function deleteEntry(index) {
  entries.splice(index, 1);
  saveEntries();
  renderEntries();
}

// 💾 Save to Local Storage
function saveEntries() {
  localStorage.setItem("entries", JSON.stringify(entries));
}

// 🔍 Filter Change
filterRadios.forEach(radio => {
  radio.addEventListener("change", renderEntries);
});

// 🚀 Initial Render
renderEntries();
