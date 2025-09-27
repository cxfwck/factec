const btnToggle = document.getElementById('btnToggleInfo');
const extraInfo = document.getElementById('extraInfo');
const btnGoPage = document.getElementById('btnGoPage');

btnToggle.addEventListener('click', () => {
  if (extraInfo.classList.contains('hidden')) {
    extraInfo.classList.remove('hidden');
    btnToggle.textContent = 'Esconder informações';
  } else {
    extraInfo.classList.add('hidden');
    btnToggle.textContent = 'Clique aqui para mais informações';
  }
});

btnGoPage.addEventListener('click', () => {
  window.location.href = './Outros/index.html';
});
