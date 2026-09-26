import { element } from "./element.js";

export const view = {
  renderModal: function (overlayElement, modalElement) {
    overlayElement.classList.remove("hidden");
    modalElement.classList.remove("hidden");
    document.body.classList.add("no-scroll");
  },

  hideModal: function (overlayElement, modalElement) {
    overlayElement.classList.add("hidden");
    modalElement.classList.add("hidden");
    document.body.classList.remove("no-scroll");
  },

  renderModalMsg: function (elementCon, elementMsg, msg, msgClass) {
    elementCon.classList.remove("invisible");
    elementMsg.classList.remove("negative", "positive");
    elementMsg.classList.add(msgClass);
    elementMsg.textContent = msg;
  },

  formatValue: function (value) {
    return Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
    }).format(value);
  },

  renderValue: function (el, value, format = true) {
    if (format) {
      el.textContent = this.formatValue(value);
      return;
    }

    el.textContent = `${value}%`;
  },

  renderExpenses: function (expenses, parentEl, icons) {
    parentEl.innerHTML = "";
    expenses.forEach((expense) => {
      const html = `<tr class="expense-body-column">
                        <td>
                          ${icons[1]}
                          <span>${expense.category}</span>
                        </td>
                        <td>${expense.description}</td>
                        <td>${expense.date}</td>
                        <td class="negative">${this.formatValue(expense.amount)}</td>
                        <td class="action-icon-container no-right-pad">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="action-icon" data-expense="${expense.id}" data-action="edit">
                          <path fill-rule="evenodd" d="M11.013 2.513a1.75 1.75 0 0 1 2.475 2.474L6.226 12.25a2.751 2.751 0 0 1-.892.596l-2.047.848a.75.75 0 0 1-.98-.98l.848-2.047a2.75 2.75 0 0 1 .596-.892l7.262-7.261Z" clip-rule="evenodd" />
                          </svg>
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="action-icon" data-expense="${expense.id}" data-action="delete">
                            <path fill-rule="evenodd" d="M5 3.25V4H2.75a.75.75 0 0 0 0 1.5h.3l.815 8.15A1.5 1.5 0 0 0 5.357 15h5.285a1.5 1.5 0 0 0 1.493-1.35l.815-8.15h.3a.75.75 0 0 0 0-1.5H11v-.75A2.25 2.25 0 0 0 8.75 1h-1.5A2.25 2.25 0 0 0 5 3.25Zm2.25-.75a.75.75 0 0 0-.75.75V4h3v-.75a.75.75 0 0 0-.75-.75h-1.5ZM6.05 6a.75.75 0 0 1 .787.713l.275 5.5a.75.75 0 0 1-1.498.075l-.275-5.5A.75.75 0 0 1 6.05 6Zm3.9 0a.75.75 0 0 1 .712.787l-.275 5.5a.75.75 0 0 1-1.498-.075l.275-5.5a.75.75 0 0 1 .786-.711Z" clip-rule="evenodd" />
                          </svg>
                        </td>
                    </tr>`;
      parentEl.insertAdjacentHTML("beforeend", html);
    });
  },

  renderEditModal: function (overlayElement, modalElement, selectedExpense) {
    element.formButton.textContent = "Edit";
    element.formButton.classList.remove("icon-positive");
    element.formButton.classList.add("icon-neutral");
    element.form.amount.value = selectedExpense.amount;
    element.form.category.value = selectedExpense.category;
    element.form.description.value = selectedExpense.description;
    element.form.date.value = selectedExpense.date;
    this.renderModal(overlayElement, modalElement);
  },
};
