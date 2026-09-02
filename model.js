class Expense {
  #amount;

  constructor(icon, amount, category, description, date) {
    this.id = crypto.randomUUID();
    this.icon = icon;
    this.#amount = amount;
    this.category = category;
    this.description = description;
    this.date = date;
  }

  get amount() {
    return this.#amount;
  }

  set amount(amount) {
    this.#amount = amount;
  }
}

export class ExpenseManager {
  #expenseList = [];

  addExpense(expenseList) {
    this.#expenseList.push(expenseList);
  }

  getExpenseList() {
    return this.#expenseList;
  }
}
