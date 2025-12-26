// Write a JavaScript program to remove a character at the specified position of
// a given string and return the new string.

let removeChar = (str, pos) => {
    // return str.slice(0, pos) + str.slice(pos + 1);
    return str.substring(0, pos) + str.substring(pos + 1);
}

console.log(removeChar("Javascript", 3))
console.log(removeChar("Python", 1))
console.log(removeChar("ReactJS", 0))
console.log(removeChar("NextJS", 2))