
class Dog {
  constructor(name, breed) {
    this.name = name;
    this.breed = breed;
  }

  bark() {
    return `${this.name} says Woof!`;
  }
}

const dog1 = new Dog("Buddy", "Golden Retriever");

console.log(dog1.name);  
console.log(dog1.breed);  
console.log(dog1.bark()); 
