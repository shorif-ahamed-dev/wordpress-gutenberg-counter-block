/******/ (() => { // webpackBootstrap
/*!***************************************!*\
  !*** ./src/gutenberg-counter/view.js ***!
  \***************************************/
/* eslint-disable no-console */
console.log("Hello World! (from create-block-gutenberg-counter block)");
/* eslint-enable no-console */
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter-wrapper");
  counters.forEach(counterWrapper => {
    const valueEl = counterWrapper.querySelector(".counter-value");
    const minusBtn = counterWrapper.querySelector(".counter-minus");
    const plusBtn = counterWrapper.querySelector(".counter-plus");
    let value = parseInt(valueEl.textContent);
    minusBtn.addEventListener("click", () => {
      value--;
      valueEl.textContent = value;
    });
    plusBtn.addEventListener("click", () => {
      value++;
      valueEl.textContent = value;
    });
  });
});
/******/ })()
;
//# sourceMappingURL=view.js.map