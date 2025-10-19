

// Klasa bazowa (rodzic)
class Animal {
    constructor(name) {
        this.name = name;
    }

    makeSound() {
        console.log("To zwierzę wydaje jakiś dźwięk.");
    }

    introduce() {
        console.log(`Jestem psem o imieniu ${this.name}.`);
    }
}

// Klasa dziedzicząca (dziecko)
class Dog extends Animal {
    constructor(name, color, breed) {
        // Wywołanie konstruktora rodzica (Animal)
        super(name);
        this.color = color;
        this.breed = breed;
    }

    // Nadpisanie metody makeSound()
    makeSound() {
        console.log("Hau hau! 🐶");
    }

    // Dodanie własnej metody
    showDetails() {
        console.log(`Mam na imię ${this.name}, jestem ${this.color} ${this.breed}.`);
    }
}

// Tworzenie obiektu klasy pochodnej
const myDog = new Dog("Burek", "brązowy", "jamnik");

// Wywołanie metod
myDog.introduce();   // odziedziczona z Animal
myDog.makeSound();   // nadpisana
myDog.showDetails(); // unikalna dla Dog
