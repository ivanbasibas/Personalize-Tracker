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
};
