// Write a JavaScript program to check whether a string "Script" presents at 5th
// (index 4) position in a given string, if "Script" presents in the string return the
// string without "Script" otherwise return the original one.

function checkScript(str) {
    if (str.substring(4, 10) === "Script") {
        return str.slice(0, 4) + str.slice(10);
    }
    else {
        return str
    }
}
console.log(checkScript("javaScript"))
console.log(checkScript("typeScript"))
console.log(checkScript("javaScripting"))
console.log(checkScript("ReactJScripting"))