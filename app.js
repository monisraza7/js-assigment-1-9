//chapter 1
// write a script to greet:
alert("hi")

// write a script to display following:
alert("Error! Please enter a valid password.")
alert("Welcome to JS Land...\nHappy coding!")

//chapter 2
//1.
var username;
var myName = "Monis Raza";

//2
var message;
message = "Hello world";

//show message through alert
alert(message);

//3: write script to save studet bio data
var studentName = "Monis Raza";
var studentAge = "17";
var studentCourse = "smit";

//4: show bio data in alert box
alert("Student Name : " + " " + studentName)
alert("Student Age : " + " " + studentAge)
alert("Student Course : " + " " + studentCourse)

// 5: display following
var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP";

alert(pizza)

//6: declare variable email
var email = "monisraza@gmail.com";

//showing in alert
alert("My email address is" + " " + email);

//7:
var book = "A smarter way to learn js";

alert("i am trying to learn the book" + " " + book);

//8: writing html content through Js:
document.write("<h1>i can write html content through JS</h1>")

//9: show string
var show = "-------------";
alert(show)

//chapter 3:
//1:
document.write("<br>");

var age = "17";
alert("i am " + age + " years old");
document.write("<br>");

//2:
document.write("<br>");

var visit = 14;
alert("You have visited this site " + visit + " times!");

//3:
document.write("<br>");

var birthYear = 2008;
document.write("My birth year is" + " " + birthYear);
document.write("<br>");


//4: 
document.write("<br>");

var visitorName = prompt("your name?");
console.log(visitorName);

var productTitle = prompt("product title?");
console.log(productTitle);

var quantity = prompt("quantity?");
console.log(quantity);

document.write("<br>");

document.write(visitorName + " " + "ordered " + quantity + " " + productTitle + " from xyz clothing store.");


//chapter 4:

//1: 3 variables in one statements
document.write("<br>");

var a = 1, b = 2, c = 3;
document.write("<br>");


// 2: legal variables
document.write("<br>");

var _name;
var color;
var age17;
var $99;
var hello_world;
document.write("<br>");

// illegal variables

// var .name;
// var age-18;
// var 5august;
// var var;
// var  "  " ;

// 3: rules of naming varibles
document.write("<br>");

document.write("<h1>Rules for naming JS variables : </h1>");
document.write("<br>");

document.write("Variable name contains numbers, $ and _. For example : $my_1stvariable")
document.write("<br>");

document.write("Variable name must begin with a letter,  $ or _. For example: $name, _name or name");
document.write("<br>");

document.write("Variable names are case sensitive");
document.write("<br>");

document.write("Variable names should not be JS keywords");
document.write("<br>");
document.write("<br>");

// // chapter 5 :
// //1: a program that takes two vallues and add them in new variables
document.write("<br>");

var num1 = prompt("Wite first number")
var num2 = prompt("Write second number")

num1 = Number(num1);
num2 = Number(num2);
var sum = num1 + num2; 
document.write("Sum of " + num1 + " and " + num2 + " is " + sum);
document.write("<br>");

//2:
//subtraction:
document.write("<br>");

var num1 = prompt("Wite first number")
var num2 = prompt("Write second number")
num1 = Number(num1);
num2 = Number(num2);
var subtract = num1 - num2; 
document.write("Subtraction of " + num1 + " and " + num2 + " is " + subtract);
document.write("<br>");

//multiplacation:
document.write("<br>");

var num1 = prompt("Wite first number")
var num2 = prompt("Write second number")
num1 = Number(num1);
num2 = Number(num2);
var multiply = num1 * num2; 
document.write("multiplacation of " + num1 + " and " + num2 + " is " + multiply);
document.write("<br>");

//division:
document.write("<br>");

var num1 = prompt("Wite first number")
var num2 = prompt("Write second number")
num1 = Number(num1);
num2 = Number(num2);
var divide = num1 / num2; 
document.write("division of " + num1 + " and " + num2 + " is " + divide);
document.write("<br>");


//3:
document.write("<br>");

var val = prompt("Enter a value");
document.write("Value after variable declaration is " + val);
document.write("<br>");

document.write("initial value = " + val);
document.write("<br>");


document.write("Value after increament is " + ++val + "<br>");

val = Number(val);
var sum = val + 7;
document.write("Value after addition is " + sum + "<br>");

document.write("Value after decreament is " + --sum + "<br>");
document.write("The remainder is " + 0);
document.write("<br>");


//4:
document.write("<br>");

var price = prompt("enter ticket price?");
var qty = prompt("how many tickets?");

var total = price * qty;
document.write("<br>");
document.write("<br>");

document.write("The cost of buying " + qty + " tickets to a movie is " + total + "PKR" )
document.write("<br>");


//5: tables
document.write("<br>");
document.write("Table of 6 : " + "<br>")
var tbl = 6;
document.write(tbl + "x" + "1" + "=" + tbl*1 + "<br>")
document.write(tbl + "x" + "2" + "=" + tbl*2 + "<br>")
document.write(tbl + "x" + "3" + "=" + tbl*3 + "<br>")
document.write(tbl + "x" + "4" + "=" + tbl*4 + "<br>")
document.write(tbl + "x" + "5" + "=" + tbl*5 + "<br>")
document.write(tbl + "x" + "6" + "=" + tbl*6 + "<br>")
document.write(tbl + "x" + "7" + "=" + tbl*7 + "<br>")
document.write(tbl + "x" + "8" + "=" + tbl*8 + "<br>")
document.write(tbl + "x" + "9" + "=" + tbl*9 + "<br>")
document.write(tbl + "x" + "10" + "=" + tbl*10 + "<br>")
document.write("<br>");
document.write("<br>");

//6: temperature
//celcius to farenheit
document.write("<br>");

var celsius = prompt("enter temperature in celsius");
var farenheit = (celsius * 9 / 5) + 32;
document.write("The temperature in farenheit is " + farenheit);
document.write("<br>");


//farenheit to celcius
document.write("<br>");
var faren = prompt("enter temperature in farenheit")
var cel = (faren - 32) * 5 / 9;
document.write("The temperature in celcius is " + cel);
document.write("<br>");


//chapter 6:
//1
var a = prompt("give a number")
value = Number(a)
document.write("Result : <br> The value of a is: " + a  )
document.write("<br>");
document.write("........................................")
document.write("<br>");

document.write("The value of ++a is :" +  ++a)
document.write("<br>");

document.write("Now the value of a is: "  + a);
document.write("<br><br>");

document.write("The value of a++ is :" +  a)
document.write("<br>");
document.write("Now the value of a is: "  + ++a + "<br>");
document.write("<br>");

document.write("The value of --a is :" +  --a);
document.write("<br>");

document.write("Now the value of a is: " + a);
document.write("<br>");
document.write("<br>");

document.write("The value of a-- is :" +  a)
document.write("<br>");
document.write("Now the value of a is: "  + --a + "<br>");


document.write("a = 2<br>");
document.write("b = 1<br><br>");

document.write("Stage 1:<br>");
var a = 2, b = 1;
document.write("--a = " + (--a) + "<br>");
document.write("a = " + a + ", b = " + b + "<br><br>");

document.write("Stage 2:<br>");
a = 2; b = 1;
document.write("--a - --b = " + (--a - --b) + "<br>");
document.write("a = " + a + ", b = " + b + "<br><br>");

document.write("Stage 3:<br>");
a = 2; b = 1;
document.write("--a - --b + ++b = " + (--a - --b + ++b) + "<br>");
document.write("a = " + a + ", b = " + b + "<br><br>");

document.write("Stage 4:<br>");
a = 2; b = 1;
var result = --a - --b + ++b + b--;
document.write("Result = " + result + "<br>");
document.write("a = " + a + "<br>");
document.write("b = " + b + "<br>");















