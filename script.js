const filters = document.querySelector('.filters');
const buttons = filters.querySelectorAll('button');
const cards = document.querySelectorAll('.card');
const status = document.querySelector('#filter-status');

filters.hidden = false;

filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  buttons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button === selected));
  });

  let count = 0;
  cards.forEach((card) => {
    card.hidden = selected.dataset.filter !== 'all'
      && card.dataset.platform !== selected.dataset.filter;
    if (!card.hidden) count++;
  });

  status.textContent = `Моделей в каталоге: ${count}`;
});

const form = document.querySelector('.request-form');
const consoleField = document.querySelector('#console');
const daysField = document.querySelector('#days');
const result = document.querySelector('#request-result');
const priceFormat = new Intl.NumberFormat('ru-RU');

form.hidden = false;

document.querySelectorAll('[data-console]').forEach((link) => {
  link.addEventListener('click', () => {
    consoleField.value = link.dataset.console;
    result.textContent = '';
  });
});

form.addEventListener('input', () => {
  result.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const model = consoleField.selectedOptions[0];
  const total = Number(model.dataset.price) * daysField.valueAsNumber;
  result.textContent = `${model.textContent} — ${priceFormat.format(total)} ₽ за выбранный срок.`;
});

const contactDialog = document.querySelector('#contact-dialog');
const openContact = document.querySelector('.contact-open');
const closeContact = contactDialog.querySelector('.contact-close');
const contactForm = contactDialog.querySelector('.contact-form');
const contactResult = contactDialog.querySelector('.contact-result');

if (typeof contactDialog.showModal === 'function') {
  openContact.hidden = false;
  openContact.addEventListener('click', () => contactDialog.showModal());
}

closeContact.addEventListener('click', () => contactDialog.close());

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  contactResult.textContent = 'Поля заполнены. Заявка не отправлена.';
});

contactForm.addEventListener('input', () => {
  contactResult.textContent = '';
});

contactDialog.addEventListener('close', () => {
  contactForm.reset();
  contactResult.textContent = '';
});
