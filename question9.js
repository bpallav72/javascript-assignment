// Write a JavaScript program to calculate days left until next Christmas.

let today = new Date()
let currentYear = today.getFullYear()
let christmasDate = new Date(currentYear, 11, 25)

if (today > christmasDate) {
    christmasDate = new Date(currentYear + 1, 11, 25)
}

let diff = christmasDate - today

let daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24))

console.log(`Days left until next Christmas: ${daysLeft}`)