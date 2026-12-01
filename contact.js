const form = document.querySelector('#contact-form');
const confirmButton = document.querySelector('#confirm-button');
const confirmation = document.querySelector('#confirmation');
const fields = ['name', 'email', 'topic', 'message'];

for (const id of ['name', 'message']) {
  const field = document.getElementById(id);
  field.addEventListener('input', () => {
    field.setCustomValidity(field.value && !field.value.trim()
      ? '空白だけでなく、内容を入力してください。'
      : '');
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  for (const id of fields) {
    const field = document.getElementById(id);
    document.getElementById('result-' + id).textContent = field.value.trim();
  }
  confirmation.hidden = false;
  document.querySelector('#confirmation-title').focus();
});

document.querySelector('#edit-button').addEventListener('click', () => {
  confirmation.hidden = true;
  document.querySelector('#name').focus();
});

confirmButton.type = 'submit';
confirmButton.disabled = false;
