

// 1. Dodanie nowego elementu przy ładowaniu strony
const newDiv = document.createElement('div');
newDiv.textContent = "To jest mój pierwszy nowy element";
newDiv.style.marginTop = "20px";
newDiv.style.fontWeight = "bold";
document.body.appendChild(newDiv);

// 2. Zmiana koloru paragrafu
const firstParagraph = document.querySelector('p');
if (firstParagraph) {
  firstParagraph.style.color = 'blue';
}

// 3. 
// Pobierz paragraf nr 2
const secondParagraph = document.querySelectorAll('p')[1];

// Pobierz przycisk
const button = document.getElementById('changeColorBtn');

// Dodaj nasłuchiwanie kliknięcia
button.addEventListener('click', () => {
  // Zmiana koloru przycisku po kliknięciu
  button.style.backgroundColor = 'green';
  button.style.color = 'white';

  // (Dla sprawdzenia) wypisz w konsoli treść drugiego paragrafu
  console.log("Drugi paragraf mówi:", secondParagraph.textContent);
});

