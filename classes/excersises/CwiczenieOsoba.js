// Definicja klasy Person
class Person {
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }

  introduce() {
    console.log(`Cześć, nazywam się ${this.firstName} ${this.lastName} i mam ${this.age} lat.`);
  }
}

// Tworzenie obiektów klasy Person
const person1 = new Person("Angelika", "Nowak", 22);
const person2 = new Person("Kamil", "Kowalski", 28);

// Wywołanie metody
person1.introduce();
person2.introduce();
