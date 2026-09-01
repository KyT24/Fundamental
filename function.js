//declarative
function greeting() {
    console.log("Hello World");
}
greeting();

//expresstion
const welcome = function() {
    console.log("welcome, user!");
}
welcome();

//arrow
const text = () => {
    console.log("this is arrow function");
}
text();

//params and arguments
function greeting (username, hobby = 'coding', address = 'jakarta') {
    console.log(`Hello, ${username}! Your hobby is ${hobby} and you live in ${address}.`);
}

greeting('defryan', 'coding', 'BSD');
greeting('ian' , '', 'BSD');
greeting('undefined' , 'bola', 'undefined');

//function scope (function with return)
function printout() {
    const templateMessage = 'Hello, this is a function scope';
    const bebas = 'abc12345';

    return { templateMessage, bebas };

}

const {bebas,templateMessage} = printout();
console.log(bebas);
console.log(templateMessage);
