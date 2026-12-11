let studentName = "Thomas"
let score = 77

console.log("Student name is" + ' ' + studentName)
console.log("Student score is" + " " + score)

if (score <=0){
    console.log("Score is not valid")
}else if (score >= 75) { 
        console.log("Grade is A");
}else if (score >= 60) {
    console.log("Grade is B");
}else if (score >= 50) {
    console.log("Grade is C");
}else if (score >= 40) {
    console.log("Grade is F");
}else {
    console.log("Grade is F")
}
