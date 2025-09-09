function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function envoyerMessage(event) {
  event.preventDefault();
  alert("Merci");
}
