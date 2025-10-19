// Klasa bazowa — napój
class Drink {
  constructor(name, temperature) {
    this.name = name;
    this.temperature = temperature;
  }

  serve() {
    console.log(`Podaję ${this.name} w temperaturze ${this.temperature}°C ☕`);
  }

  describe() {
    return `${this.name} (${this.temperature}°C)`;
  }
}

// Klasa pochodna — kawa
class Coffee extends Drink {
  constructor(name, temperature, milkType) {
    super(name, temperature);
    this.milkType = milkType;
  }

  serve() {
    console.log(`Parzę aromatyczną kawę ${this.name} z ${this.milkType} mlekiem ☕`);
  }

  addSugar(spoons) {
    console.log(`Dodano ${spoons} łyżecz${spoons === 1 ? 'kę' : 'ki'} cukru.`);
  }
}

// Klasa pochodna — herbata
class Tea extends Drink {
  constructor(name, temperature, flavor) {
    super(name, temperature);
    this.flavor = flavor;
  }

  serve() {
    console.log(`Zaparzam ${this.flavor} herbatę (${this.name}) 🍵`);
  }

  addHoney() {
    console.log(`Dodano łyżkę miodu do herbaty ${this.name} 🍯`);
  }
}

// Klasa pochodna — koktajl
class Smoothie extends Drink {
  constructor(name, temperature, ingredients) {
    super(name, temperature);
    this.ingredients = ingredients;
  }

  blend() {
    console.log(`Miksuję składniki: ${this.ingredients.join(', ')} 🌀`);
  }

  serve() {
    console.log(`Podaję zimny koktajl ${this.name} z ${this.ingredients.length} składników 🥤`);
  }
}

// --- TEST ---
const cappuccino = new Coffee("Cappuccino", 65, "owsianym");
const greenTea = new Tea("Sencha", 80, "zieloną");
const berrySmoothie = new Smoothie("Jagodowy Raj", 6, ["jagody", "banan", "jogurt"]);

cappuccino.serve();
cappuccino.addSugar(2);

greenTea.serve();
greenTea.addHoney();

berrySmoothie.blend();
berrySmoothie.serve();
