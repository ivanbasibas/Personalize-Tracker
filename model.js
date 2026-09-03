export class Expense {
  #amount;

  constructor(amount, category, description, date) {
    this.id = crypto.randomUUID();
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

class ExpenseManager {
  #expenseList = [];

  addExpense(expense) {
    this.#expenseList.push(expense);
  }

  get expenseList() {
    return this.#expenseList;
  }
}

export const expenses = new ExpenseManager();
