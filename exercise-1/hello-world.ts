// Original code using var and traditional function
var user = "Jane User";

function greeter(person: string) {
    return "Hello, " + person;
}

console.log(greeter(user));

// ES6 rewrite using let, template literals, and arrow function
let firstName = "Jane";
let lastName = "User";

const greeterES6 = (first: string, last: string): string => `Hello, ${first} ${last}`;

console.log(greeterES6(firstName, lastName));
