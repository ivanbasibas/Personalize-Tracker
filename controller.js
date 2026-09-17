import { expenses } from "./model.js";
import { view } from "./view.js";
import { element } from "./element.js";
import { expenseIcons } from "./icon.js";

element.addExpenseButton.addEventListener("click", function () {
  view.renderModal(element.overlay, element.modalExpense);
});

element.overlay.addEventListener("click", function (e) {
  const target = e.target;
  if (!target.closest(".modal-expense")) {
    view.hideModal(element.overlay, element.modalExpense);
  }
});

element.form.addEventListener("click", function (e) {
  const target = e.target.closest(".cancel");
  if (!target) return;
  view.hideModal(element.overlay, element.modalExpense);
});

element.form.addEventListener("submit", function (e) {
  e.preventDefault();

  const amount = +this.amount.value;
  const category = this.category.value;
  const description = this.description.value;
  const date = this.date.value;

  const result = expenses.addExpense(amount, category, description, date);

  console.log(result);

  if (!result.success) {
    view.renderModalMsg(
      element.statusMsgContainer,
      element.statusMsg,
      result.msg,
      "negative",
    );
    return;
  }

  if (result.success) {
    view.renderModalMsg(
      element.statusMsgContainer,
      element.statusMsg,
      result.msg,
      "positive",
    );
  }

  view.renderValue(element.income, expenses.income);
  view.renderValue(element.expenseAmount, expenses.totalExpense());
  view.renderValue(element.budgetLeft, expenses.budgetLeft());
  view.renderValue(element.saving, expenses.savingsRate(), false);

  view.renderExpenses(expenses.expenseList, element.tableBody, expenseIcons);

  const list = expenses.expenseList;
  console.log(expenses.totalExpense());
  console.log(list);

  view.hideModal(element.overlay, element.modalExpense);
});

//For Action Button (EDIT/DELETE)
element.tableBody.addEventListener("click", function (e) {
  const clickedIcon = e.target.closest(".action-icon");

  if (!clickedIcon) return;

  const id = clickedIcon.dataset.expense;
  const action = clickedIcon.dataset.action;

  if (action === "delete") {
    const result = expenses.deleteExpense(id);

    if (result.success) {
      console.log(result);
    }
  }
});
