// Write a JavaScript program to create a new string from a given string taking
// the last 3 characters and added at both the front and back. The string length
// must be 3 or more.

function addLastThree(str) {
    if (str.length < 3) {
        return str;
    }
    let lastThree = str.slice(-3)
    return lastThree + str + lastThree
}

console.log(addLastThree("Hello"))