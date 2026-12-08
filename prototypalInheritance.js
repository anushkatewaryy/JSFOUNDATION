function Person (name) {
    this.name = name
}
Person.prototype.greet = function() {
    console.log(`Hello, my name is ${this.name}`);
    
}
let anushka = new Person ("anushka")
anushka.greet()
