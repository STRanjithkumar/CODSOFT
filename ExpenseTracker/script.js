const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.getElementById("transactionForm");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const type = document.getElementById("type");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateUI() {

    list.innerHTML = "";

    let incomeTotal = 0;
    let expenseTotal = 0;

    transactions.forEach((item, index) => {

        if (item.type === "income") {
            incomeTotal += item.amount;
        } else {
            expenseTotal += item.amount;
        }

        const li = document.createElement("li");

        li.className =
            item.type === "income"
            ? "income-item"
            : "expense-item";

        li.innerHTML = `
            <span>${item.text} - ₹${item.amount}</span>
            <button class="deleteBtn">Delete</button>
        `;

        li.querySelector(".deleteBtn").addEventListener("click", () => {
            transactions.splice(index, 1);
            saveTransactions();
            updateUI();
        });

        list.appendChild(li);

    });

    income.textContent = "₹" + incomeTotal;
    expense.textContent = "₹" + expenseTotal;
    balance.textContent = "₹" + (incomeTotal - expenseTotal);
}

form.addEventListener("submit", function(e) {

    e.preventDefault();

    const description = text.value.trim();
    const value = Number(amount.value);

    if (description === "" || value <= 0) {
        alert("Please enter valid details.");
        return;
    }

    transactions.push({
        text: description,
        amount: value,
        type: type.value
    });

    saveTransactions();
    updateUI();

    form.reset();

});

updateUI();