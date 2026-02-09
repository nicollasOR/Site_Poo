// document.addEventListener('DOMContentLoaded', () =>{
//     const img = document.querySelectorAll('img');
//     const classesImg = document.getElementById('classe');
//     const herancaImg = document.getElementById('heranca');
//     const porlimorfismoImg = document.getElementById('polimorfismo');
//     const encapsulamentoImg = document.getElementById('encapsulamento');
//     const abstracaoImg = document.getElementById('abstracao');
    

//   function centralizarClick(img) {
//     img.addEventListener('click', () => {
//       alert('oi');
//       console.log('clicou na imagem');
//     });
//   }

//   centralizarClick(classesImg);
//   centralizarClick(herancaImg);
//   centralizarClick(polimorfismoImg);
//   centralizarClick(encapsulamentoImg);
//   centralizarClick(abstracaoImg);

// })


document.addEventListener('DOMContentLoaded', () => {
  const imagens = document.querySelectorAll('.fotos');

  imagens.forEach(img => {
    img.addEventListener('click', () => {
      imagens.forEach(i => i.classList.remove('ativa'));
      img.classList.add('ativa');
      console.log(`clicou em ${img.id}`);
    });
  });
});
