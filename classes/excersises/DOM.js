// 1. Pobranie elementu i zapisanie do zmiennej
const button = document.querySelector('.hero__btns > a:nth-child(1)');

// 2. Sprawdzenie, co zostało pobrane
console.log(button);

// 3. (Opcjonalnie) zmiana stylu przycisku
button.style.backgroundColor = '#001affff';
button.style.color = '#fff';
button.style.borderRadius = '10px';
button.style.padding = '12px 24px';
