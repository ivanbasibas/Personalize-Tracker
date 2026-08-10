"use strict";
import { expenseIcons } from "./icon.js";
import { renderChart, renderChart2 } from "./chart.js";

//get element
const getEl = function (classIdElement) {
  return document.querySelector(classIdElement);
};

/////////////////////////////////////////////////////////////////////////////////////////
//Elements
const element = {
  expenseAmount: getEl(".total-figure"),
  addExpenseButton: getEl("#addExpense"),
  overlay: getEl(".modal-overlay"),
  income: getEl(".income-figure"),
  saving: getEl(".savings-figure"),
  budgetLeft: getEl(".budget-figure"),
  budgetTitle: getEl(".budget-title"),
  modalExpense: getEl(".modal-expense"),
  modalConfirm: getEl(".modal-confirmation"),
  confirmationCancel: getEl(".confirm-cancel"),
  confirmationButtonContainer: getEl(".confirmation-button-container"),
  tableBody: getEl("tbody"),
  expenseButtonContainer: getEl(".form-button-container"),
  statusMsg: getEl(".status-msg"),
  statusMsgContainer: getEl(".status-msg-container"),
  form: getEl(".form"),
  remainingBudget: getEl(".remaining-budget"),
  curExpenseAmount: getEl(".expense-amount"),
  budgetAfter: getEl(".budget-after"),
};

const global = {
  locale: "en-PH",
};

class Expense {
  constructor() {
    this.expense = JSON.parse(localStorage.getItem("expenses")) || [];
  }
}

const expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const exValue = {};

//Make overlay and modal visible
element.addExpenseButton.addEventListener("click", function (e) {
  e.preventDefault();
  element.overlay.classList.remove("hidden");
  element.modalExpense.classList.remove("hidden");
  document.body.classList.add("no-scroll");
});

///////////////////////////////////////////////////////////////////////
//FUNCTIONS

//formatDate
const formatDate = function (date) {
  if (typeof date !== "number") {
    date = new Date(date);
  }

  return Intl.DateTimeFormat(global.locale, {
    month: "short",
    year: "numeric",
    day: "2-digit",
  }).format(date);
};

//format Amount
const formatAmount = function (amount, withSign = false) {
  if (!amount === "number") {
    amount = +amount;
  }

  const amountAbs = Math.abs(amount);

  let formattedAmount;

  if (withSign === true) {
    formattedAmount = Intl.NumberFormat(global.locale, {
      style: "currency",
      currency: "PHP",
    }).format(amountAbs);
  }

  if (withSign === false) {
    formattedAmount = Intl.NumberFormat(global.locale).format(amountAbs);
  }

  return formattedAmount;
};

//Generate Random Number
const generateUniqueNumber = function (expenses) {
  let generatedNumber;
  do {
    generatedNumber = Math.floor(Math.random() * 100000 + 1);
  } while (expenses.some((expense) => expense.id === generatedNumber));

  return generatedNumber;
};

//Make overlay and modal hidden
const hideModal = function () {
  element.overlay.classList.add("hidden");
  document.body.classList.remove("no-scroll");
};

const closeModal = function () {
  element.overlay.addEventListener("click", function (e) {
    if (e.target.classList.contains("modal-overlay")) {
      hideModal();
    }
  });
};
closeModal();

const toggleConfirmModal = function () {
  element.modalExpense.classList.toggle("hidden");
  element.modalConfirm.classList.toggle("hidden");
};

//msg color
const msgRed = function (el) {
  el.classList.remove("positive");
  el.classList.add("negative");
};

const msgGreen = function (el) {
  el.classList.remove("negative");
  el.classList.add("positive");
};

const addExpense = function (
  id,
  iconIndex,
  amount,
  category,
  description,
  date,
) {
  expenses.push({
    id: id,
    icon: iconIndex,
    amount: amount,
    category: category,
    description: description,
    date: date,
  });

  localStorage.setItem("expenses", JSON.stringify(expenses));
};

//Total Expense Computation
const totalExpense = function () {
  return Math.abs(expenses.reduce((acc, expense) => acc + expense.amount, 0));
};

//Total Income
const totalIncome = 15000;

//Budget Left computation
const budgetLeft = function () {
  return totalIncome - totalExpense();
};

//Savings Rate
const savingsRate = function () {
  return Math.floor((budgetLeft() / totalIncome) * 100);
};

//UPDATE DASHBOARD
const updateDashboard = function () {
  element.expenseAmount.textContent = formatAmount(totalExpense(), true);
  element.budgetLeft.textContent = formatAmount(budgetLeft(), true);
  element.saving.textContent = `${savingsRate()}%`;
  element.income.textContent = formatAmount(totalIncome, true);

  if (budgetLeft() < 0) {
    element.budgetLeft.classList.add("negative");
    element.budgetTitle.textContent = "Budget Deficit";
    element.budgetTitle.classList.add("negative");
  }

  if (savingsRate() < 0) {
    element.saving.classList.add("negative");
  }
};

updateDashboard();

const renderExpense = function () {
  element.tableBody.innerHTML = "";
  expenses.forEach((expense) => {
    const html = `<tr class="expense-body-column">
                  <td>
                    ${expenseIcons[expense.icon]}
                    <span>${expense.category}</span>
                  </td>
                  <td>${expense.description}</td>
                  <td>${expense.date}</td>
                  <td class="negative">${formatAmount(expense.amount)}</td>
                  <td class="action-icon-container no-right-pad">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="action-icon">
                    <path fill-rule="evenodd" d="M11.013 2.513a1.75 1.75 0 0 1 2.475 2.474L6.226 12.25a2.751 2.751 0 0 1-.892.596l-2.047.848a.75.75 0 0 1-.98-.98l.848-2.047a2.75 2.75 0 0 1 .596-.892l7.262-7.261Z" clip-rule="evenodd" />
                    </svg>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="action-icon">
                      <path fill-rule="evenodd" d="M5 3.25V4H2.75a.75.75 0 0 0 0 1.5h.3l.815 8.15A1.5 1.5 0 0 0 5.357 15h5.285a1.5 1.5 0 0 0 1.493-1.35l.815-8.15h.3a.75.75 0 0 0 0-1.5H11v-.75A2.25 2.25 0 0 0 8.75 1h-1.5A2.25 2.25 0 0 0 5 3.25Zm2.25-.75a.75.75 0 0 0-.75.75V4h3v-.75a.75.75 0 0 0-.75-.75h-1.5ZM6.05 6a.75.75 0 0 1 .787.713l.275 5.5a.75.75 0 0 1-1.498.075l-.275-5.5A.75.75 0 0 1 6.05 6Zm3.9 0a.75.75 0 0 1 .712.787l-.275 5.5a.75.75 0 0 1-1.498-.075l.275-5.5a.75.75 0 0 1 .786-.711Z" clip-rule="evenodd" />
                    </svg>
                  </td>
                </tr>
                `;

    element.tableBody.insertAdjacentHTML("beforeend", html);
  });
};

renderExpense();

//Render Message function
const renderStatus = function (msg, color) {
  if (color === "green") {
    msgGreen(element.statusMsg);
  }
  if (color === "red") {
    msgRed(element.statusMsg);
  }
  element.statusMsg.textContent = msg;
  element.statusMsgContainer.classList.remove("invisible");
  setTimeout(() => {
    element.statusMsgContainer.classList.add("invisible");
  }, 2500);
};

const addExpenseSuccessful = function () {
  addExpense(
    generateUniqueNumber(expenses),
    exValue.iconIndex,
    exValue.amount,
    exValue.category,
    exValue.description,
    exValue.date,
    exValue.id,
  );

  renderExpense();
  updateDashboard();
  setTimeout(hideModal, 1000);
  element.form.reset();
  renderChart(expenses);
  renderChart2(expenses);
  renderStatus("Added", "green");
};

element.expenseButtonContainer.addEventListener("click", function (e) {
  e.preventDefault();

  const buttonClicked = e.target.closest(".form-button");

  if (!buttonClicked) return;

  if (buttonClicked.classList.contains("cancel")) {
    hideModal();
  }

  if (buttonClicked.classList.contains("add")) {
    const iconOptions = [
      "Food and Drinking",
      "Transportation",
      "Shopping",
      "Bill and Utilities",
      "Entertainnment",
      "Others",
    ];
    const form = e.target.closest(".form");
    exValue.category = form.category.value;
    exValue.iconIndex = iconOptions.indexOf(exValue.category);
    exValue.amount = -+form.amount.value;
    exValue.description = form.description.value;
    exValue.date = form.date.value;

    if (
      !exValue.category ||
      !exValue.amount ||
      !exValue.description ||
      !exValue.date
    ) {
      renderStatus("Invalid Input", "red");
      return;
    }

    if (Math.abs(exValue.amount) > budgetLeft()) {
      element.remainingBudget.textContent = budgetLeft();
      element.curExpenseAmount.textContent = Math.abs(exValue.amount);
      element.budgetAfter.textContent = budgetLeft() - Math.abs(exValue.amount);
      toggleConfirmModal();
      return;
    }

    addExpenseSuccessful();

    form.reset();
  }
});

//Canceling the confirmation modal
element.confirmationButtonContainer.addEventListener("click", function (e) {
  const clicked = e.target.closest(".confirmation-button");
  if (!clicked) return;

  if (clicked.classList.contains("confirm-cancel")) toggleConfirmModal();
  if (clicked.classList.contains("confirm-add")) {
    addExpenseSuccessful();
    element.modalConfirm.classList.add("hidden");
  }
});

renderChart(expenses);
renderChart2(expenses);
