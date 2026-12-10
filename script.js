
const menuToggle = document.getElementById('menuToggle');
const navigation = document.getElementById('navigation');

// Мобильное меню
menuToggle.addEventListener('click', () => {
  navigation.classList.toggle('open');

  const isOpen = navigation.classList.contains('open');
  menuToggle.textContent = isOpen ? '✕' : '☰';
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Закрытие меню после перехода
navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuToggle.textContent = '☰';
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Запрет выбора прошедшей даты
const dateInput = document.getElementById('guestDate');
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split('T')[0];

dateInput.min = localToday;

// Демонстрационная форма бронирования
const bookingForm = document.getElementById('bookingForm');
const formMessage = document.getElementById('formMessage');

bookingForm.addEventListener('submit', event => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) return;

  const name = document.getElementById('guestName').value.trim();

  formMessage.textContent =
    `Спасибо, ${name}! Форма работает, но это демонстрационный проект. Заявка ресторану не отправлена.`;

  bookingForm.reset();
  dateInput.min = localToday;
});
