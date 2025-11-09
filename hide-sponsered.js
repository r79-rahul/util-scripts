// Hide Sponsered Products - Amazon

const spansWithText = Array.from(document.querySelectorAll('[data-component-type="s-search-result"] span.a-color-secondary'))
  .filter(span => span.textContent.trim() === 'Sponsored');

spansWithText.forEach((el) => {
    el.closest('.AdHolder').style.display = 'none';
});
