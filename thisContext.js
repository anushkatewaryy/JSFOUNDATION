const Person = {
    name : "Anushka",
    greet () {
        return `Hi, my name is ${this.name}`
    }
};
/* const greetFunction = Person.greet ------------> THIS LOOKS LIKE 
const greetFunction = function() {
    return `Hi, I am ${this.name}`;
}; So this points to nothing. Therefore, the output is Hi, I am undefined*/
const boundGreet = Person.greet.bind({name : "John"})
console.log(Person.greet());
console.log(boundGreet());

