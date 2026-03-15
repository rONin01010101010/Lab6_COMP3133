// Original code using var and traditional function
var user = "Jane User";
function greeter(person) {
    return "Hello, " + person;
}
console.log(greeter(user));
// ES6 rewrite using let, template literals, and arrow function
var firstName = "Jane";
var lastName = "User";
var greeterES6 = function (first, last) { return "Hello, ".concat(first, " ").concat(last); };
console.log(greeterES6(firstName, lastName));
