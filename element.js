//get element
const getEl = function (classIdElement) {
  return document.querySelector(classIdElement);
};

/////////////////////////////////////////////////////////////////////////////////////////
//Elements
export const element = {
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
  actionContainer: getEl(".action-icon-container"),
  formButton: getEl(".add"),
};
