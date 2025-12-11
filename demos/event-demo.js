// event demo.js(common JS)


const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("greet", msg=> console.log(msg));// on represents listen to the event
emitter.emit("greet", "Hello from Event Emitter!");// emit represents trigger the event
emitter.on("farewell", msg => console.log(msg));
emitter.emit("farewell", "Goodbye from Event Emitter!");