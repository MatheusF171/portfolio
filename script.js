// FORMULÁRIO: valida os campos e abre o e-mail com a mensagem pronta
const formulario = document.getElementById('formulario');
const aviso = document.getElementById('aviso');

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  // .trim() remove espaços do começo e do fim do texto
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();
  const emailValido = /^\S+@\S+\.\S+$/.test(email); // formato: texto@texto.texto

  if (nome === '') {
    mostrarAviso('Preencha o seu nome.', 'erro');
  } else if (!emailValido) {
    mostrarAviso('Digite um e-mail válido.', 'erro');
  } else if (mensagem === '') {
    mostrarAviso('Escreva uma mensagem.', 'erro');
  } else {
    // "mailto" abre o e-mail do visitante com a mensagem já escrita
    const texto = encodeURIComponent(mensagem + '\n\n' + nome + ' - ' + email);
    location.href = 'mailto:matheusfellipe1712@gmail.com?subject=Contato pelo portfólio&body=' + texto;
    mostrarAviso('Seu e-mail vai abrir com a mensagem pronta. É só enviar por lá.', 'ok');
  }
});

// Mostra o texto do aviso com a cor certa (classe "erro" = vermelho, "ok" = verde)
function mostrarAviso(texto, tipo) {
  aviso.textContent = texto;
  aviso.className = tipo;
}
