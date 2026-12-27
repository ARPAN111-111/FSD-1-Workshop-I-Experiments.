const EventEmitter = require('events');

// Custom EventEmitter
const myEmitter = new EventEmitter();

myEmitter.on('greet', (name) => {
  console.log(\Hello, \!\);
});

myEmitter.on('exit', (code) => {
  console.log(\Exit event received with code \.\);
});

myEmitter.emit('greet', 'Student');
myEmitter.emit('exit', 0);

// Simulate DOM-like button click
const buttonEmitter = new EventEmitter();
buttonEmitter.on('click', () => console.log('Listener 1: button clicked'));
buttonEmitter.on('click', () => console.log('Listener 2: update interface'));
buttonEmitter.emit('click');

// Event Loop Visualization
console.log('1. Synchronous start');

setTimeout(() => {
  console.log('3. setTimeout callback');
}, 0);

setImmediate(() => {
  console.log('4. setImmediate callback');
});

process.nextTick(() => {
  console.log('2. process.nextTick callback');
});

console.log('5. Synchronous end');
