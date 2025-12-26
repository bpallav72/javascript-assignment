// Write a JavaScript program to check the total marks of a student in various
// examinations. The student will get A+ grade if the total marks are in the range
// 89..100 inclusive, if the examination is "Final-exam." the student will get A+ grade
// and total marks must be greater than or equal to 90. Return true if the student get
// A+ grade or false otherwise.


function checGrade(exam, totalMarks) {
    if (exam === "Final-exam") {
        return totalMarks >= 90
    }
    else{
        return totalMarks>=89 && totalMarks<=100
    }
}
console.log(checGrade("Test", 92))
console.log(checGrade("Test", 77))
console.log(checGrade("Mid-term", 95))
console.log(checGrade("Mid-term", 82))
console.log(checGrade("Final-exam", 92))
console.log(checGrade("Final-exam", 82))
console.log(checGrade("Final-exam", 96))