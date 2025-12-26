// Write a JavaScript program to create a new string adding "Py" in front of a given string. 
// If the given string begins with "Py" then return the original string.

function addPy(str) {
    if (str.startsWith("Py"))
        return str;
    else
        return "Py" + str
}

console.log(addPy("Pyasa"))
console.log(addPy("ali"))
console.log(addPy("Python"))
console.log(addPy("java"))