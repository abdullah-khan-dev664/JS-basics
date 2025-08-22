// I created a JavaScript alert to show a pop-up message, and also used a console to display a message for Developers. 

// 01
// Baisc alerts
alert("Welcome to my Site!");
document.write("Hey, I am Muhammad Abdullah<br>");
document.write("I am a Student of SMIT <br> Saylani Mass IT Training");
alert("Message 01, You are so lucky to visited my Website because we have a lot a experience.");
alert("Message 02, What are you doing.");
var msg = "This my first Assignment";
console.log(msg);

// 02
// Variables for strings
var username;
var myName = "Muhammad Abdullah";
var message = "Hello World!";
alert(message);
var stdName = "Name : Muhammad Abdullah";
var city = "City : Karachi";
var institute = "Institute : SMIT";
alert(stdName);
alert(city);
alert(institute);
var pizza = "Pizza";
alert(
    pizza + "\n" +
    pizza.slice(0,-1) + "\n" +
    pizza.slice(0,-2) + "\n" +
    pizza.slice(0,-3) + "\n" +
    pizza.slice(0,-4)
);
var email = "example@gmail.com";
alert("My Email is " + email);

var book = "A Smarter way to learn javaScript";
alert (book);
document.write("Yah! I can write HTML content through JavaScript");
alert("▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬");

// 03
// Variables for numbers
var age = "I am 20 years old"
alert(age);
var visitedSite = "You have visited 15 times";
alert(visitedSite);
document.write("My Birth year is 1990 <br> data type of my declared variable<br>");
let visName = "Ali ";
let product = "T-Shirts ";
let quantity = "05 ";
document.write(visName+"ordered "+quantity+product+"on XYZ Clothing Store.");

// 04
// Legal and illegals
document.write("1. Declare 3 variables in one statement.<br>");
var a = "10", b = "20", c = "30";
document.write(a, b, c);
document.write("2. Declare 5 legal & 5 illegal variable names.<br>")

// legal names
// let userName;
// let total_amount;
// let $price;
// let age2;
// let _discount;

// illegal names
// let 2ndUser;      
// let user name;    
// let var;          
// let my-age;       
// let @price;       

document.write("<h1>Rules for naming JS Variables</h1>");

document.write("Variable names can only contain <b>letters</b>, <b>numbers</b>, <b>$</b> and <b>_</b>. For example: $my_1stVariable <br>");
document.write("Variables must begin with a <b>letter</b>, <b>$</b> or <b>_</b>. For example: $name, _name or name <br>");
document.write("Variable names are case <b>sensitive</b>.<br>");
document.write("Variable names should not be JS <b>keywords</b>.");
