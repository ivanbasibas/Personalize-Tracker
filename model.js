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

  get category() {
    return this.#category;
  }

  get description() {
    return this.#description;
  }

  get date() {
    return this.#date;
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

    this.#date = date;
  }
}

class ExpenseManager {
  #expenseList = [];
  #income = 16000;

  addExpense(amount, category, description, date) {
    console.log(amount, category, description, date);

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
    return this.#expenseList.reduce((acc, el) => {
      acc.push({
        id: el.id,
        amount: el.amount,
        category: el.category,
        description: el.description,
        date: el.date,
      });
      return acc;
    }, []);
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

  deleteExpense(id) {
    const indexId = this.#expenseList.findIndex((el) => el.id === id);

    if (indexId === -1)
      return {
        success: false,
        msg: "Invalid Expense",
      };

    this.#expenseList.splice(indexId, 1);

    return {
      success: true,
      msg: "Expense is deleted",
    };
  }

  selectedExpense(id) {
    return this.#expenseList.find((expense) => expense.id === id);
  }

  updateExpense(id, amount, category, description, date) {
    const targetExpense = this.selectedExpense(id);

    if (!targetExpense) {
      return {
        success: false,
        msg: "No Expense found",
      };
    }

    try {
      new Expense(amount, category, description, date);
    } catch (err) {
      return {
        success: false,
        msg: err.message,
      };
    }

    targetExpense.amount = amount;
    targetExpense.category = category;
    targetExpense.date = date;
    targetExpense.description = description;

    return {
      success: true,
      msg: "Expense was succesfully updated",
    };
  }
}

export const expenses = new ExpenseManager();

export class Status {
  mode = "add";
}
