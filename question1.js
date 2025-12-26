// Write a JavaScript program to display the current day and time in the following format.
// Sample Output : Today is : Tuesday.
// Current time is : 10 PM : 30 : 38

let date = new Date()

let day = date.getDay()
let dayname;
switch (day) {
    case 0:
        dayname = "sunday"
        break;
    case 1:
        dayname = "Monday"
        break;
    case 2:
        dayname = "Tuesday"
        break;
    case 3:
        dayname = "wednesday"
        break;
    case 4:
        dayname = "Thrusday"
        break;
    case 5:
        dayname = "Friday"
        break;
    case 6:
        dayname = "Saturday"
        break;

}

let hour = date.getHours()
let minute = date.getMinutes()
let second = date.getSeconds()

let period = hour >= 12 ? "PM" : "AM"
hour = hour > 12 ? hour - 12 : hour;
hour = hour === 0 ? 12 : hour

console.log(`Today is : ${dayname}.`)
console.log(`Current time is : ${hour} ${period} : ${minute} : ${second}`)