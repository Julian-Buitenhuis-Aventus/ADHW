// Contactformulier: het formulier verstuurt nog niks, dus we laten alleen een melding zien
var formulier = document.getElementById('contactformulier');

if (formulier) {
    formulier.addEventListener('submit', function (event) {
        event.preventDefault();
        alert('Bedankt voor je bericht! (Het formulier werkt nog niet echt.)');
        formulier.reset();
    });
}
