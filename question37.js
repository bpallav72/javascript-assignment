// Write a JavaScript program to create new string with first 3 characters are in
// lower case from a given string. If the string length is less than 3 convert all the
// characters in upper case.

function convertString(str){
    if(str.length < 3){
        return str.toUpperCase()
    }
    else{
        let three = str.slice(0,3).toLowerCase()
        let rest = str.substring(3)
        return three + rest
    }
}

console.log(convertString("JAVaScript"))
console.log(convertString("php"))
console.log(convertString("NET"))
console.log(convertString("ph"))