// // Question # 1

// var city = prompt("Enter city name")

// if(city == "Karachi"){
//     document.write("Welcome to city of lights")
// }

// Question # 2

// var gender = prompt("Enter your gender")

// if(gender == "male"){
//     document.write("Good Morning Sir")
// }
// else if(gender == "female"){
//     document.write("Good Morning Ma'am")
// }

// // Question # 3

// var color = prompt("Enter color of road traffic signal")

// if(color == "Red"){
//     document.write("Must Stop")
// }
// else if(color == "Yellow"){
//     document.write("Ready to move")
// }
// else if(color == "Green"){
//     document.write("Move now")
// }

// // Question # 4

// var fuel = prompt("Enter remaining fuel in car (in litres)")

// if(fuel < 0.25){
//     document.write("Please refill the fuel in your car")
// }

// // Question # 5

// var a = 4
// if(++a == 5){
//     document.write("given condition for variable a is true <br>")
// }

// var b = 82
// if(b++ == 83){
//     document.write("given condition for variable b is true <br>")
// }

// var c = 12
// if(c++ == 13){
//     document.write("condition 1 is true <br>")
// }
// if(c == 13){
//     document.write("condition 2 is true <br>")
// }
// if(++c < 14){
//     document.write("condition 3 is true <br>")
// }
// if(c == 14){
//     document.write("condition 4 is true <br>")
// }

// var materialCost = 20000
// var laborCost = 2000
// var totalCost = materialCost + laborCost
// if(totalCost == laborCost + materialCost){
//     document.write("The cost equals <br>")
// }

// if(true){
//     document.write("True <br>")
// }
// if(false){
//     document.write("False <br>")
// }

// if("car" < "cat"){
//     document.write("car is smaller than cat <br>")
// }

// // Question # 6

// var subject1 = prompt("Enter marks obtained in subject 1")
// var subject2 = prompt("Enter marks obtained in subject 2")
// var subject3 = prompt("Enter marks obtained in subject 3")
// var totalMarks = prompt("Enter total marks")

// var marksObtained = +subject1 + +subject2 + +subject3
// var percentage = (marksObtained / totalMarks) * 100

// var grade
// var remarks

// if(percentage >= 80){
//     grade = "A-one"
//     remarks = "Excellent"
// }
// else if(percentage >= 70){
//     grade = "A"
//     remarks = "Good"
// }
// else if(percentage >= 60){
//     grade = "B"
//     remarks = "You need to improve"
// }
// else{
//     grade = "Fail"
//     remarks = "Sorry"
// }

// document.write(
//     `<h1>Marks Sheet</h1>
//     Total marks : ${totalMarks} <br>
//     Marks obtained : ${marksObtained} <br>
//     Percentage : ${percentage}% <br>
//     Grade : ${grade} <br>
//     Remarks : ${remarks} <br>`
// )

// // Question # 7

// var myNum = 7
// var yourNum = prompt("Guess the secret number (1 to 10)")

// if(yourNum == myNum){
//     document.write("Bingo! Correct answer")
// }
// else if(yourNum == 6){
//     document.write("Close enough to the correct answer")
// }
// else if(yourNum == 8){
//     document.write("Close enough to the correct answer")
// }

// // Question # 8

// var num = prompt("Enter a number")

// if(num % 3 == 0){
//     document.write("Number is divisible by 3")
// }

// // Question # 9

// var number = prompt("Enter a number")

// if(number % 2 == 0){
//     document.write("Even number")
// }
// else{
//     document.write("Odd number")
// }

// // Question # 10

// var temp = prompt("Enter temperature")

// if(temp > 40){
//     document.write("It is too hot outside.")
// }
// else if(temp > 30){
//     document.write("The Weather today is Normal.")
// }
// else if(temp > 20){
//     document.write("Today's Weather is cool.")
// }
// else if(temp > 10){
//     document.write("OMG! Today's weather is so Cool.")
// }

// // Question # 11

// var firstNum = prompt("Enter first number")
// var secondNum = prompt("Enter second number")
// var operation = prompt("Enter operation (+, -, *, /, %)")

// if(operation == "+"){
//     document.write(+firstNum + +secondNum)
// }
// else if(operation == "-"){
//     document.write(firstNum - secondNum)
// }
// else if(operation == "*"){
//     document.write(firstNum * secondNum)
// }
// else if(operation == "/"){
//     document.write(firstNum / secondNum)
// }
// else if(operation == "%"){
//     document.write(firstNum % secondNum)
// }