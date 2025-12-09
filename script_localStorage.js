const input = document.getElementById('talabaInput');
const btn = document.getElementById('saveBtn');
const nameArea = document.getElementById('displayName');

// Agar localStorage bo'sh bo'lsa, ismni yozamiz
if (!localStorage.getItem('username')) {
  localStorage.setItem('username', 'Sabrina');
}

// Endi localStorage dan ismni chiqaramiz
const savedName = localStorage.getItem('username');
nameArea.textContent = savedName;

// Saqlash tugmasi bosilganda yangilash
btn.addEventListener('click', () => {
  const name = input.value.trim();
  if (name !== '') {
    localStorage.setItem('username', name);
    nameArea.textContent = name;
  }
});
