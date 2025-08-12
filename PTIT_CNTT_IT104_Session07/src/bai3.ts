abstract class Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  abstract makeNoise(): void;
  abstract printName(): void;
}
class Cat extends Animal {
  makeNoise(): void {
    console.log("meo meo");
  }
  printName(): void {
    console.log(this.name);
  }
}
class Dog extends Animal {
  makeNoise(): void {
    console.log("gau gau");
  }
  printName(): void {
    console.log(this.name);
  }
}
const cat = new Cat("Tom");
const dog = new Dog("Jack");
cat.makeNoise();
cat.printName();
dog.makeNoise();
dog.printName();
