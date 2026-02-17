// Get references to DOM elements
const descInput = document.getElementById("desc");
const amountInput = document.getElementById("amount");
const categorySelect = document.getElementById("category");
const expenseTable = document.querySelector("#expenseTable tbody");
const totalSpan = document.getElementById("total");

// Load expenses from localStorage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
updateTable();

// Add new expense
function addExpense() {
    const desc = descInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categorySelect.value;

    if(desc === "" || isNaN(amount) || amount <= 0) {
        alert("Please enter valid description and amount!");
        return;
    }

    const expense = { desc, category, amount };
    expenses.push(expense);

    // Save to localStorage
    localStorage.setItem("expenses", JSON.stringify(expenses));

    // Update table and total
    updateTable();

    // Clear inputs
    descInput.value = "";
    amountInput.value = "";
}

// Delete expense
function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    updateTable();
}

// Update table and total
function updateTable() {
    expenseTable.innerHTML = "";
    let total = 0;

    expenses.forEach((exp, index) => {
        total += exp.amount;
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${exp.desc}</td>
            <td>${exp.category}</td>
            <td>$${exp.amount.toFixed(2)}</td>
            <td><button class="delete-btn" onclick="deleteExpense(${index})">Delete</button></td>
        `;

        expenseTable.appendChild(row);
    });

    totalSpan.textContent = total.toFixed(2);
}