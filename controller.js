import { ExpenseManager } from "./model.js";
import { view } from "./view.js";
import { element } from "./element.js";

element.addExpenseButton.addEventListener("click", function () {
  view.renderModal(element.overlay, element.modalExpense);
});
