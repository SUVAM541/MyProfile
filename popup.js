window.addEventListener('DOMContentLoaded', function() {
  setTimeout(function() {
    var card = document.querySelector('.profile-card');
    if(card) card.classList.add('show');
  }, 3000);
});
