
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const form = document.getElementById("transactionForm");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const date = document.getElementById("date");

const list = document.getElementById("transactionList");
const filter = document.getElementById("filter");

date.value = new Date().toLocaleDateString("en-CA");

function saveData() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function addTransaction(event) {
    event.preventDefault();

    if (description.value.trim() === "" || amount.value <= 0 || !date.value) {
        alert("Please enter valid details");
        return;
    }

    let transaction = {
        id: Date.now(),
        description: description.value.trim(),
        amount: Number(amount.value),
        type: type.value,
        date: date.value
    };

    transactions.push(transaction);

    saveData();
    showTransactions();

    form.reset();
    date.value = new Date().toLocaleDateString("en-CA");
}

function showTransactions() {
    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(function(item) {
        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }
    });

    document.getElementById("totalIncome").innerText = "₹" + income.toFixed(2);
    document.getElementById("totalExpense").innerText = "₹" + expense.toFixed(2);
    document.getElementById("balance").innerText = "₹" + (income - expense).toFixed(2);

    let selected = filter.value;
    let found = 0;

    transactions.forEach(function(item) {

        if (selected === "all" || selected === item.type) {

            found++;

            let row = document.createElement("tr");

            row.innerHTML = `
                <td>${item.description}</td>
                <td>${item.type}</td>
                <td>${item.date}</td>
                <td>₹${item.amount.toFixed(2)}</td>
                <td>
                    <button class="delete-btn" onclick="deleteTransaction(${item.id})">
                        Delete
                    </button>
                </td>
            `;

            list.appendChild(row);
        }
    });

    document.getElementById("emptyMessage").style.display =
        found === 0 ? "block" : "none";
}

function deleteTransaction(id) {
    transactions = transactions.filter(function(item) {
        return item.id !== id;
    });

    saveData();
    showTransactions();
}

form.addEventListener("submit", addTransaction);

filter.addEventListener("change", showTransactions);

showTransactions();
