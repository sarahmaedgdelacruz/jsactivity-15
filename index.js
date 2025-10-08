// // Create a function named executeCallback
function sayHello() {
    return "Hello, World!";
}

function addNumbers() {
    return 5 + 3;
}

function executeCallback(callback) {
    return callback();
}

// gumawa ako ng function called executeCallback function then meron itong isang parameter which is ang callback. Inside this function ininvoke ko yung passed function, so kung ano man ang ireturn ng pinasang function, yun din ang result ng executedCallback.
function myName() {
    return "Sarah";
}

console.log(executeCallback(sayHello)); 
console.log(executeCallback(addNumbers)); 
console.log(executeCallback(myName));
// The function should accept one parameter: a callback function

// // Inside executeCallback, call the passed function

// // Return the result of the callback function




const greetJohn = createGreeter("John");
greetJohn(); // Should output: "Hello, John!"

const greetMary = createGreeter("Mary");
greetMary(); // Should output: "Hello, Mary!"

const greetSarah = createGreeter("Sarah");
greetSarah(); // Should output: "Hello, Sarah!"

// Create a function named createGreeter
function createGreeter(name) {
    return function() {
        console.log("Hello " + name + "!")
    }

}

// gumawa ako ng function called createGreeter function then meron itong isang parameter which is name. Inside this function nagreturn ako ng new function na magcoconsole ng message, so kapag ininvoke yung return function magcoconsole yung greeting message.

// The function should accept one parameter: a name (string)

// createGreeter should return a new function

// The returned function should display a greeting message using the name 

// Execute the returned function to show it works