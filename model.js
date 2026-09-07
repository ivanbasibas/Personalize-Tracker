class Expense {
  #amount;
  #category;
  #description;
  #date;

  constructor(amount, category, description, date) {
    this.id = crypto.randomUUID();
    this.amount = amount;
    this.category = category;
    this.description = description;
    this.date = date;
  }

  get amount() {
    return this.#amount;
  }

  set amount(amount) {
    if (typeof amount !== "number" || Number.isNaN(amount)) {
      throw new Error("Amount must be number");
    }

    if (amount <= 0) {
      throw new Error("Amount must be me greater than o");
    }

    this.#amount = amount;
  }

  set category(category) {
    if (!category) {
      throw new Error("Category should have a value");
    }
    this.#category = category;
  }

  set description(description) {
    if (!description) {
      throw new Error("Description should have a value");
    }

    this.#description = description;
  }

  set date(date) {
    if (!date) throw new Error("Date should have a value");
  }
}

class ExpenseManager {
  #expenseList = [];
  #income = 16000;

  addExpense(amount, category, description, date) {
    console.log(amount, category, description, date);

    if (!description) {
      return {
        msg: "Description should have a value",
        success: false,
      };
    }

    if (!date) {
      return {
        msg: "Date should have a value",
        success: false,
      };
    }

    try {
      this.#expenseList.push(new Expense(amount, category, description, date));
    } catch (err) {
      return {
        msg: err.message,
        success: false,
      };
    }

    return {
      msg: "Succesfully Added",
      success: true,
    };
  }

  get expenseList() {
    return structuredClone(this.#expenseList);
  }

  totalExpense() {
    return this.#expenseList.reduce((acc, el) => acc + el.amount, 0);
  }

  get income() {
    return this.#income;
  }

  budgetLeft() {
    return this.income - this.totalExpense();
  }

  savingsRate() {
    return Math.floor((this.budgetLeft() / this.income) * 100);
  }
}

export const expenses = new ExpenseManager();
