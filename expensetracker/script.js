const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const addBtn = document.getElementById("addBtn");

const transactionList = document.getElementById("transactionList");

const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");

let transactions =
  JSON.parse(localStorage.getItem("transactions")) || [];

// Display Transactions
function renderTransactions() {
  transactionList.innerHTML = "";

  transactions.forEach((transaction, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>
        ${transaction.description} - ₱${transaction.amount}
        (${transaction.type})
      </span>
      <button onclick="deleteTransaction(${index})">
        Delete
      </button>
    `;

    transactionList.appendChild(li);
  });

  updateSummary();
}

// Update Income, Expense, Balance
function updateSummary() {
  let income = 0;
  let expense = 0;

  transactions.forEach((transaction) => {
    if (transaction.type === "income") {
      income += Number(transaction.amount);
    } else {
      expense += Number(transaction.amount);
    }
  });

  const balance = income - expense;

  incomeEl.textContent = `₱${income}`;
  expenseEl.textContent = `₱${expense}`;
  balanceEl.textContent = `₱${balance}`;
}

// Save to Local Storage
function saveTransactions() {
  localStorage.setItem(
    "transactions",
    JSON.stringify(transactions)
  );
}

// Add Transaction
addBtn.addEventListener("click", () => {
  const description = descriptionInput.value.trim();
  const amount = amountInput.value;

  if (description === "" || amount === "") {
    alert("Please fill all fields.");
    return;
  }

  transactions.push({
    description: description,
    amount: Number(amount),
    type: typeInput.value,
  });

  saveTransactions();
  renderTransactions();

  descriptionInput.value = "";
  amountInput.value = "";
});

// Delete Transaction
function deleteTransaction(index) {
  transactions.splice(index, 1);

  saveTransactions();
  renderTransactions();
}

// Load Data
renderTransactions();