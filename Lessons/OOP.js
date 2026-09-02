const Person = function (firstName, lastName, birthday) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.birthday = birthday;

  this.fullName = function () {
    return this.firstName + " " + this.lastName;
  };
};

const ivan = new Person("Ivan", "Basibas");
console.log(ivan);

const hope = new Person("Hope", "Galula");
console.log(hope);

Person.sayHi = function () {
  console.log("Hello From the other side");
};

Person.sayHi();

Person.prototype.calcAge = function () {
  console.log(this.birthday - 2026);
};

console.dir(Person);

const h1 = document.querySelector("h1");
console.dir(h1);

class Expense {
  #amount;
  constructor(amount, category, date, description) {
    this.id = crypto.randomUUID();
    this.#amount = amount;
    this.category = category;
    this.date = date;
    this.description = description;
  }

  getFormattedAmount() {
    return Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
    }).format(this.#amount);
  }

  getInfo() {
    return `${this.category} - ${this.description} - ${this.getFormattedAmount()}`;
  }

  getAmount() {
    return this.#amount;
  }

  setAmount(amount) {
    if (amount < 0 || isNaN(amount)) {
      return false;
    }
    this.#amount = amount;
    return true;
  }

  isRecurring() {
    return false;
  }
}

const food = new Expense(500, "Food", new Date("2026-08-14"), "Lunch");

const coffee = new Expense(180, "Food", new Date("2026-08-14"), "Coffee");

const taxi = new Expense(300, "Transportation", new Date("2026-08-13"), "Taxi");

const groceries = new Expense(
  1200,
  "Food",
  new Date("2026-08-12"),
  "Groceries",
);

const movie = new Expense(
  450,
  "Entertainment",
  new Date("2026-08-10"),
  "Movie",
);

const bus = new Expense(80, "Transportation", new Date("2026-08-09"), "Bus");

const dinner = new Expense(650, "Food", new Date("2026-08-08"), "Dinner");

const game = new Expense(
  700,
  "Entertainment",
  new Date("2026-08-07"),
  "Video game",
);

const electricity = new Expense(
  2500,
  "Bills",
  new Date("2026-08-05"),
  "Electricity",
);

const internet = new Expense(1500, "Bills", new Date("2026-08-01"), "Internet");

class ExpenseManager {
  #allExpense = [];

  getTotal() {
    return this.#allExpense.reduce((acc, el) => acc + el.getAmount(), 0);
  }

  addExpense(expense) {
    this.#allExpense.push(expense);
  }

  getExpensesByCategory(category) {
    return this.#allExpense
      .filter((el) => el.category === category)
      .reduce((acc, el) => acc + el.getAmount(), 0);
  }

  removeExpense(id) {
    // if (!this.#allExpense.some((el) => el.id === id)) {
    //   return "No expense found with ID provided";
    // }
    // const removedEl = this.#allExpense.find((el) => el.id === id);
    // this.#allExpense = this.#allExpense.filter((el) => el.id !== id);
    // return removedEl;

    const idPresent = this.#allExpense.findIndex((el) => el.id === id);
    if (idPresent !== -1) {
      const removedEl = this.#allExpense.splice(idPresent, 1);
      return removedEl[0];
    }

    return "ERROR";
  }

  updateExpense(id, newAmount, newCategory, newDescription) {
    const element = this.#allExpense.find((el) => el.id === id);

    if (!element) return "Invalid Number";

    if (!element.setAmount(newAmount)) return;

    element.category = newCategory;
    element.description = newDescription;

    return element;
  }

  getSummary() {
    return this.#allExpense.reduce(
      (acc, el) => {
        acc.total += el.getAmount();
        acc.count++;
        if (!acc.categories[el.category]) {
          acc.categories[el.category] = 0;
        }
        acc.categories[el.category] += el.getAmount();
        return acc;
      },
      {
        total: 0,
        count: 0,
        categories: {},
      },
    );
  }

  getAverage() {
    const { total, count } = this.getSummary();
    return total / count;
  }

  getRecurringExpenses() {
    return this.#allExpense.filter((el) => el.isRecurring());
  }

  getRecurringTotal() {
    return this.getRecurringExpenses().reduce(
      (acc, el) => (acc += el.getAmount()),
      0,
    );
  }

  getHighestExpense() {
    return this.#allExpense.reduce((acc, el) => {
      if (acc.getAmount() < el.getAmount()) {
        acc = el;
      }
      return acc;
    });
  }

  getLowestExpense() {
    return this.#allExpense.reduce((acc, el) => {
      if (acc.getAmount() > el.getAmount()) {
        acc = el;
      }
      return acc;
    });
  }
}

const trackExpense = new ExpenseManager();

trackExpense.addExpense(food);
trackExpense.addExpense(coffee);
trackExpense.addExpense(taxi);
trackExpense.addExpense(groceries);
trackExpense.addExpense(movie);
trackExpense.addExpense(bus);
trackExpense.addExpense(dinner);
trackExpense.addExpense(game);
trackExpense.addExpense(electricity);
trackExpense.addExpense(internet);

console.log(trackExpense);
console.log(trackExpense.getTotal());
console.log(trackExpense.removeExpense(food.id));

console.log(trackExpense);
trackExpense.updateExpense(bus.id, 500, "Transportation", "Grab");
console.log(trackExpense);
console.log(trackExpense.getSummary());
console.log(trackExpense.getAverage());

class Budget {
  #limit;
  constructor(limit) {
    this.#limit = limit;
  }

  setLimit(limit) {
    if (isNaN(limit)) return "Input a valid Number";
    if (limit <= 0) return "Input must be more than 0";
    this.#limit = limit;
  }

  getRemainingBudget(manager) {
    return this.#limit - manager.getTotal();
  }

  isOverBudget(manager) {
    if (this.getRemainingBudget(manager) < 0) return true;
    else return false;
  }
}

const budget = new Budget(10000);

console.log(budget.isOverBudget(trackExpense));
console.log(budget.getRemainingBudget(trackExpense));

class CategoryBudget {
  #limit;
  constructor(category, limit) {
    this.#limit = limit;
    this.category = category;
  }

  getSpent(manager) {
    return manager.getExpensesByCategory(this.category);
  }

  getRemaining(manager) {
    return this.#limit - this.getSpent(manager);
  }

  isOverBudget(manager) {
    return this.getRemaining(manager) < 0;
  }

  setLimit(limit) {
    this.#limit = limit;
  }

  getStatus(manager) {
    return {
      category: this.category,
      limit: this.#limit,
      spent: this.getSpent(manager),
      remaining: this.getRemaining(manager),
      overBudget: this.isOverBudget(manager),
    };
  }
}
const foodBudget = new CategoryBudget("Food", 3000);
console.log(foodBudget.getSpent(trackExpense));
console.log(foodBudget.getRemaining(trackExpense));
console.log(foodBudget.isOverBudget(trackExpense));

class RecurringExpense extends Expense {
  #frequency;
  constructor(amount, category, date, description, frequency) {
    super(amount, category, date, description);
    this.#frequency = frequency;
  }

  getFrequency() {
    return this.#frequency;
  }

  isRecurring() {
    return true;
  }
}

const netflix = new RecurringExpense(
  549,
  "Entertainment",
  new Date("2026-08-15"),
  "Netflix",
  "monthly",
);

console.log(
  netflix.getAmount(),
  netflix.getInfo(),
  netflix.getFormattedAmount(),
);

trackExpense.addExpense(netflix);

console.log(trackExpense.getTotal());
console.log(trackExpense.getSummary());

console.log(trackExpense);

console.log(trackExpense.getRecurringExpenses());
console.log(trackExpense.getRecurringTotal());
console.log(trackExpense.getHighestExpense());
console.log(trackExpense.getLowestExpense());
