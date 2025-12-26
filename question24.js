// Write a JavaScript program to create a new string from a given string with the
// first character of the given string added at the front and back.

function addchar(str) {
    if (str.length == 0) {
        return str;
    }
    let firstChar = str[0]
    return firstChar + str + firstChar;
}
console.log(addchar("Hello"))
console.log(addchar("12221"))
console.log(addchar("a"))
console.log(addchar(""))