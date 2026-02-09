document.addEventListener('DOMContentLoaded', () => {
  const imagens = document.querySelectorAll('.fotos');
  const centralizarSelecao = document.getElementById('centralizarSelecao');
  const modalImg = document.getElementById('fundo-imgImg');
  const modalTexto = document.getElementById('fundo-imgTexto');
  const modalLink = document.getElementById('img-links')

  imagens.forEach(img => {
    img.addEventListener('click', () => {
      modalImg.src = img.src;
      modalTexto.textContent = img.alt;
      modalLink.href = img.dataset.link
      centralizarSelecao.classList.add('ativo');
    });
  });

  centralizarSelecao.addEventListener('click', () => {
    centralizarSelecao.classList.remove('ativo');
  });
});
