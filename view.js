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
};
