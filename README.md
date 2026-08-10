In the first method we have to use a callback function to handle the asynchronous operation.
firstly we will create a function called delayedGreeting that accepts name and callback as parameters.
then we will use setTimeout inside the function and set the delay to 1000 milliseconds.
inside the setTimeout callback, we will create the greeting message using the given name.
after waiting for one second, we will call the callback function and pass "hi"+name as the argument.
finally, the callback function will receive the message and print it to the console.
the time complexity is o(1) apart from the asynchronous waiting time.

In the second method we have to use a promise to handle the asynchronous operation.
firstly we will create the delayedGreeting function that accepts the name as a parameter.
then the function will return a new Promise.
inside the promise, we will use setTimeout with a delay of 1000 milliseconds.
after one second, we will call resolve and pass the greeting message "hi"+name.
the promise will then be handled using .then.
the .then callback will receive the resolved message and print it to the console.
promises make it easier to chain multiple asynchronous operations and help prevent deeply nested callback structures.
the time complexity is o(1) apart from the asynchronous waiting time.

In the third method we have to use async/await with a promise.
firstly we will create the same promise-based delayedGreeting function.
then we will create an async function.
inside the async function, we will use await to wait for the promise returned by delayedGreeting().
after one second, the promise will resolve with "hi Ali".
the resolved value will be stored in a variable called msg.
finally, we will print msg to the console.
async/await makes asynchronous code easier to read because it looks similar to normal sequential code.
the time complexity is o(1) apart from the asynchronous waiting time.
