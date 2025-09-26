function updateTotalAmount() {
    const incomeAmounts = incomes.map((income) => income.amount);
    const expenseAmounts = expenses.map((expense) => expense.amount);

    totalIncome = incomeAmounts.reduce((bal, value) => (bal += parseInt(value)), 0);
    totalExpenses = expenseAmounts.reduce((bal, value) => (bal += parseInt(value)), 0);

    const totalBalance = totalIncome - totalExpenses;

    totalIncomeElement.textContent = totalIncome;
    totalExpenseElement.textContent = totalExpenses;
    balanceAmountElement.textContent = totalBalance;
}

const incomeAmountInput = document.querySelector('#income-amount');
const incomeSourceInput = document.querySelector('#income-source');
const addIncomeButton = document.querySelector('#add-income-button');

const expenseNameInput = document.querySelector('#expense-name');
const expenseAmountInput = document.querySelector('#expense-amount');
const addExpenseButton = document.querySelector('#add-expense-button');

const totalIncomeElement = document.querySelector('#total-income-amount');
const totalExpenseElement = document.querySelector('#total-expense-amount');
const balanceAmountElement = document.querySelector('#balance-amount');

const incomeList = document.querySelector('#income-list');
const expenseList = document.querySelector('#expense-list');

const localStorageIncomes = JSON.parse(localStorage.getItem("incomes"));
let incomes = localStorage.getItem("incomes") !== null ? localStorageIncomes : [];

const localStorageExpenses = JSON.parse(localStorage.getItem("expenses"));
let expenses = localStorage.getItem("expenses") !== null ? localStorageExpenses : [];

addIncomeButton.addEventListener('click', () => {
    const incomeAmount = incomeAmountInput.value;
    const incomeSource = incomeSourceInput.value;

    if (incomeAmount && incomeSource) {
        const income = {
            id: generateID(),
            amount: incomeAmount,
            source: incomeSource,
        };

        incomes.push(income);
        updateLocalStorage();
        updateTotalAmount();
        listCreator('income', income.amount, income.source, income.id);

        incomeAmountInput.value = '';
        incomeSourceInput.value = '';
    }
})

addExpenseButton.addEventListener('click', () => {
    const expenseName = expenseNameInput.value;
    const expenseAmount = expenseAmountInput.value;

    if (expenseName && expenseAmount) {
        const expense = {
            id: generateID(),
            name: expenseName,
            amount: expenseAmount,
        };

        incomes.push(expense);
        updateLocalStorage();
        updateTotalAmount();
        listCreator('expense', expense.name, expense.amount, expense.id);

        expenseNameInput.value = '';
        expenseAmountInput.value = '';
    }
})