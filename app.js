// CHAPTERS 26 to 30: 

// Q1
document.writeln("<h2>Question 1</h2>");
var a = prompt("Enter a positive number", "3.45214");
var num1 = parseFloat(a);
document.writeln("number: " + num1 + "<br>");
document.writeln("round off value: " + Math.round(num1) + "<br>");
document.writeln("floor value: " + Math.floor(num1) + "<br>");
document.writeln("ceil value: " + Math.ceil(num1) + "<br><br>");

// Q2
document.writeln("<h2>Question 2</h2>");
var b = prompt("Enter a negative number", "-2.673");
var num2 = parseFloat(b);
document.writeln("number: " + num2 + "<br>");
document.writeln("round off value: " + Math.round(num2) + "<br>");
document.writeln("floor value: " + Math.floor(num2) + "<br>");
document.writeln("ceil value: " + Math.ceil(num2) + "<br><br>");

// Q3
document.writeln("<h2>Question 3</h2>");
var c = -4;
var d = Math.abs(c);
document.writeln("The absolute value of " + c + " is " + d + "<br><br>");

// Q4
document.writeln("<h2>Question 4</h2>");
var dice = prompt("Enter dice value (1 to 6):");
alert("You entered dice value: " + dice);
document.writeln("random dice value: " + dice + "<br><br>");

// Q5
document.writeln("<h2>Question 5</h2>");
var coin = prompt("Enter 1 for Tails or 2 for Heads:");
var coinText = (coin == "2") ? "Heads" : "Tails";
alert("Random coin value: " + coinText);
if (coin == "2") {
    document.writeln(coin + "<br>random coin value: Heads<br><br>");
} else {
    document.writeln(coin + "<br>random coin value: Tails<br><br>");
}

// Q6
document.writeln("<h2>Question 6</h2>");
var randomNum = prompt("Enter a random number between 1 and 100:");
alert("The number you chose is: " + randomNum);
document.writeln("random number between 1 and 100: " + randomNum + "<br><br>");

// Q7
document.writeln("<h2>Question 7</h2>");
var h = prompt("Enter your weight in kilograms");
var weight = parseFloat(h);
document.writeln("The weight of user is " + weight + " kilograms<br><br>");

// Q8
document.writeln("<h2>Question 8</h2>");
var i = Math.random() * 10;
var secret = Math.floor(i) + 1;
var user = prompt("Enter a number between 1 and 10");
if (user == secret) {
    alert("Congratulations!");
} else {
    alert("Try again!");
}



// CHAPTERS 31 to 34: 
// Q1
document.writeln("<h2>Question 1</h2>");
var a = new Date();
document.writeln(a + "<br><br>");

// Q2
document.writeln("<h2>Question 2</h2>");
var m_names = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var b = new Date();
var currentMonth = m_names[b.getMonth()];
alert("Current month: " + currentMonth);
document.writeln("Current month: " + currentMonth + "<br><br>");

// Q3
document.writeln("<h2>Question 3</h2>");
var d_names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var c = new Date();
var currentDay = d_names[c.getDay()];
alert("Today is " + currentDay);
document.writeln("Today is " + currentDay + "<br><br>");

// Q4
document.writeln("<h2>Question 4</h2>");
var dayInput = prompt("Enter day name (e.g., Saturday):");
alert("You entered: " + dayInput);
if (dayInput.toLowerCase() === "saturday" || dayInput.toLowerCase() === "sunday") {
    document.writeln("It's Fun day<br><br>");
} else {
    document.writeln("It's a working day<br><br>");
}

// Q5
document.writeln("<h2>Question 5</h2>");
var dateInput = prompt("Enter date of the month (1-31):");
alert("You entered date: " + dateInput);
if (parseInt(dateInput) < 16) {
    document.writeln("First fifteen days of the month<br><br>");
} else {
    document.writeln("Last days of the month<br><br>");
}

// Q6
document.writeln("<h2>Question 6</h2>");
var f = new Date();
var ms = f.getTime();
var mins = ms / (1000 * 60);
document.writeln("Current Date: " + f + "<br>");
document.writeln("Elapsed milliseconds since January 1, 1970: " + ms + "<br>");
document.writeln("Elapsed minutes since January 1, 1970: " + mins + "<br><br>");

// Q7
document.writeln("<h2>Question 7</h2>");
var g = new Date();
var hour = g.getHours();
if (hour < 12) {
    alert("Its AM");
} else {
    alert("Its PM");
}

// Q8
document.writeln("<h2>Question 8</h2>");
var laterDate = new Date("December 31, 2020");
document.writeln("Later date: " + laterDate + "<br><br>");

// Q9
document.writeln("<h2>Question 9</h2>");
var h = new Date("June 18, 2015");
var i = new Date();
var diff = i.getTime() - h.getTime();
var days = Math.floor(diff / (1000 * 60 * 60 * 24));
alert(days + " days have passed since 1st Ramadan, 2015");
document.writeln(days + " days have passed since 1st Ramadan, 2015<br><br>");

// Q10
document.writeln("<h2>Question 10</h2>");
var j = new Date("Jan 01, 2015");
var k = new Date("Dec 05, 2015 22:50:16");
var sec = (k.getTime() - j.getTime()) / 1000;
document.writeln("On reference date " + k + ", " + sec + " seconds had passed since beginning of 2015<br><br>");

// Q11
document.writeln("<h2>Question 11</h2>");
var l = new Date();
document.writeln("current date: " + l + "<br>");
l.setHours(l.getHours() - 1);
document.writeln("1 hour ago, it was " + l + "<br><br>");

// Q12
document.writeln("<h2>Question 12</h2>");
var currD = new Date();
var oldD = new Date();
oldD.setFullYear(currD.getFullYear() - 100);
alert("Current date: " + currD);
alert("100 years back, it was " + oldD);
document.writeln("Current date: " + currD + "<br>");
document.writeln("100 years back, it was " + oldD + "<br><br>");

// Q13
document.writeln("<h2>Question 13</h2>");
var myAge = prompt("Enter your age:");
var birthYear = 2026 - myAge;
document.writeln("Your age is " + myAge + "<br>");
document.writeln("Your birth year is " + birthYear + "<br><br>");

// Q14
document.writeln("<h2>Question 14</h2>");
var cName = prompt("Enter Customer Name:");
var bMonth = prompt("Enter Month:");
var bUnits = prompt("Enter Number of Units:");
var uprice = 16;
var netA = bUnits * uprice;
var surcharge = 350;
var grossA = netA + surcharge;

document.writeln("<h1>K-Electric Bill</h1>");
document.writeln("Customer Name: <b>" + cName + "</b><br>");
document.writeln("Month: <b>" + bMonth + "</b><br>");
document.writeln("Number of units: <b>" + bUnits + "</b><br>");
document.writeln("Charges per unit: <b>" + uprice + "</b><br><br>");
document.writeln("Net Amount Payable (within Due Date): <b>" + netA + "</b><br>");
document.writeln("Late payment surcharge: <b>" + surcharge + "</b><br>");
document.writeln("Gross Amount Payable (after Due Date): <b>" + grossA + "</b><br>");


// CHAPTERS 38 to 42:

// // Q1
document.writeln("<h2>Question 1</h2>");
function power(a, b) {
    var x = a ** b;
    alert("Calculating Power: " + a + " raised to " + b + " is " + x);
    document.writeln("Result: " + x + "<br><br>");
}
power(2, 4);

// Q2 
document.writeln("<h2>Question 2</h2>");

function checkYear() {
    var y = Number(prompt("Enter year:"));

    if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) {
        alert("Leap Year");
    } else {
        alert("Not a Leap Year");
    }
}

checkYear();

// Q3
document.writeln("<h2>Question 3</h2>");
function getS(a, b, c) {
    return (a + b + c) / 2;
}
function area() {
    var a = prompt("Triangle Side A:", "5");
    var b = prompt("Triangle Side B:", "6");
    var c = prompt("Triangle Side C:", "7");
    var s = getS(Number(a), Number(b), Number(c));
    var res = Math.sqrt(s * (s - a) * (s - b) * (s - c));
    alert("The Area of Triangle is: " + res);
    document.writeln("Triangle Area: " + res + "<br><br>");
}
area();

// Q4
document.writeln("<h2>Question 4</h2>");
function avg(a, b, c) { return (a + b + c) / 3; }
function per(a, b, c) { return ((a + b + c) / 300) * 100; }
function main() {
    var s1 = Number(prompt("Enter Subject 1 Marks:"));
    var s2 = Number(prompt("Enter Subject 2 Marks:"));
    var s3 = Number(prompt("Enter Subject 3 Marks:"));
    var average = avg(s1, s2, s3);
    var percentage = per(s1, s2, s3);
    alert("Average: " + average + "\nPercentage: " + percentage + "%");
    document.writeln("Avg: " + average + "<br>");
    document.writeln("Per: " + percentage + "%<br><br>");
}
main();

// Q5
document.writeln("<h2>Question 5</h2>");
function findChar(str, c) {
    for (var i = 0; i < str.length; i++) {
        if (str[i] == c) {
            alert("Character '" + c + "' found at index: " + i);
            return i;
        }
    }
}
var index = findChar("pakistan", "k");
document.writeln("Index: " + index + "<br><br>");

// Q6
document.writeln("<h2>Question 6</h2>");
function noVowels(text) {
    var final = text.replace(/[aeiou]/g, "");
    document.writeln("New text: " + final + "<br><br>");
}

// Q7
document.writeln("<h2>Question 7</h2>");
function countV(txt) {
    var count = 0;
    for (var i = 0; i < txt.length - 1; i++) {
        var a = txt[i].toLowerCase();
        var b = txt[i + 1].toLowerCase();
        if ("aeiou".includes(a) && "aeiou".includes(b)) {
            count++;
        }
    }
    alert("Total vowel pairs found: " + count);
    document.writeln("Vowel pairs: " + count + "<br><br>");
}
countV("read application");

// Q8
document.writeln("<h2>Question 8</h2>");
var distance = prompt("Enter distance in KM:");
function m(k) {
    var res = k * 1000;
    alert(k + " KM in Meters: " + res);
    document.writeln(res + " m<br>");
}
function ft(k) {
    var res = k * 3281;
    alert(k + " KM in Feet: " + res);
    document.writeln(res + " ft<br>");
}
m(distance); ft(distance);

// Q9
document.writeln("<h2>Question 9</h2>");
var hrs = prompt("Enter worked hours for Overtime check:");
if (hrs > 40) {
    var pay = (hrs - 40) * 12;
    alert("Your Overtime Pay is: Rs. " + pay);
    document.writeln("Overtime: " + pay + "<br><br>");
} else {
    alert("No overtime pay for hours less than 40.");
}

// Q10
document.writeln("<h2>Question 10</h2>");
var amount = prompt("Amount for cashier (e.g. 470):");
var h = Math.floor(amount / 100);
var f = Math.floor((amount % 100) / 50);
var t = Math.floor(((amount % 100) % 50) / 10);
alert("Notes breakdown:\n100s: " + h + "\n50s: " + f + "\n10s: " + t);
document.writeln("Notes: 100s=" + h + ", 50s=" + f + ", 10s=" + t);