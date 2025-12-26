// Write a JavaScript program to get the current date.
// Expected Output :
// mm-dd-yyyy, mm/dd/yyyy or dd-mm-yyyy, dd/mm/yyyy

let currentDate = new Date()

let dd = currentDate.getDate()
let mm = currentDate.getMonth() + 1
let yyyy = currentDate.getFullYear()
if (dd < 10) {
    dd = '0' + dd
}
if (mm < 10) {
    mm = '0' + mm
}

console.log(`${mm}-${dd}-${yyyy}, ${mm}/${dd}/${yyyy} or ${dd}-${mm}-${yyyy}, ${dd}/${mm}/${yyyy}`)