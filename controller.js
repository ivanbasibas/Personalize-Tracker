import { expenses, Expense } from "./model.js";
import { view } from "./view.js";
import { element } from "./element.js";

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

  expenses.addExpense(
    new Expense(
      this.amount.value,
      this.category.value,
      this.description.value,
      this.date.value,
    ),
  );

  console.log(expenses.expenseList);
});
