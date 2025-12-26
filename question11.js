// 11. Write a JavaScript program to convert temperatures to and from Celsius, Fahrenheit.
// [ Formula : c/5 = (f-32)/9 [ where c = temperature in Celsius and f = temperature in Fahrenheit ]
// Expected Output :
// 60°C is 140 °F
// 45°F is 7.222222222222222°C

let c = 60;
let f = 45;

let Fahrenheit = (c * 9 / 5) + 32
let Celsius = (f - 32) * 5 / 9

console.log(`${c}°C is ${Fahrenheit} °F`);
console.log(`${f}°F is ${Celsius}°C`);
