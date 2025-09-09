// JSS_ASSIGNMENT_SHEET_31-34

//---------------------01--------------------------
/*
1. Write a program that displays current date and time in
your browser.
*/

// var date = new Date();
// document.writeln(date);


//---------------------02--------------------------
/*
2. Write a program that alerts the current month in words.
For example December.
*/

var month = new Date();
var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
// var current_month = month.getMonth();
// document.writeln(`Current month ${months[current_month]}`);


//---------------------03--------------------------
/*
3. Write a program that alerts the first 3 letters of the current
day, for example if today is Sunday then alert will show
Sun. */

// var days = new Date();
// var day_names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
// var day = days.getDay();
// document.writeln(`Today is ${day_names[day].slice(0,3)}`);


//---------------------04-------------------------
/*
4. Write a program that displays a message “It’s Fun day” if
its Saturday or Sunday today.
*/

// var message = new Date();
// var day_names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
// var day = message.getDay();
// var funDay = day_names[day];

// if (funDay.toLowerCase() === "sat" || funDay.toLowerCase() === "sun"){
//     alert("It's Fun day");
// }else{
//     alert("It’s not a Fun day. It's time to work, work and work...");
// }


//---------------------05--------------------------
/*
5. Write a program that shows the message “First fifteen
days of the month” if the date is less than 16th of the month
else shows “Last days of the month”.
*/

// var date = new Date();
// var day = date.getDate()
// if (day < 15){
//     alert("First fifteen days of the month");
// }else{
//     alert("Last days of the month");
// }


//---------------------06---------------------------
/*
6. Write a program that determines the minutes since
midnight, Jan. 1, 1970 and assigns it to a variable that
hasn't been declared beforehand. Use any variable you like
to represent the Date object.
*/

// var now = new Date();
// var milli_seconds_Since1970 = now.getTime();
// var minutes_Since1970 = milli_seconds_Since1970 / (1000 * 60);
// document.writeln(`Current Date: ${now} <br>
//     Milliseconds since midnight Jan 1, 1970: ${milli_seconds_Since1970} <br>
//     Minutes since midnight Jan 1, 1970: ${minutes_Since1970}<br> 
//     `);


//----------------------07-------------------------
/*
7. Write a program that tests whether it's before noon and
alert “Its AM” else “its PM”.
*/

// var hour = new Date();
// var isNoon = hour.getHours();
// if (isNoon < 12){
//     alert("It's AM");
// }else{
//     alert("It's PM");
// }


// -----------------------08-----------------------
/*
8. Write a program that creates a Date object for the last day
of the last month of 2020 and assigns it to variable named
laterDate.
*/

// var laterDate =  new Date("December 31, 2024");
// document.writeln("Later Date: " + laterDate);


//------------------------09-----------------------
/*
9. Create a date object of the starting date of this Ramadan
and alert the number of days past since 1st Ramadan?
Note: 1st Ramadan was on June 18, 2015
*/

//nh horha


//------------------------10------------------------
/*
10. Write a program that displays in your browser the
seconds that elapsed between the reference date and the
beginning of 2015.
*/

// var begning_of_2024 = new Date("January 1,2015");
// var today = new Date("August 18, 2025");

// var difference = today.getTime() - begning_of_2024.getTime();
// var seconds = difference / (1000 * 60);
// document.writeln("on refernce date " + new Date() + " " + seconds + " seconds had passed since beginning of 2015");


//-----------------------11-------------------------
/*
11. Create a Date object for the current date and time.
Extract the hours, reset the date object an hour ahead and
finally display the date object in your browser.
*/

// var now = new Date();
// document.writeln("Current date " + now);
// now = new Date("August 18, 2025 19:19:53");
// document.writeln("1 hour ago " + now);


//-----------------------12-------------------------
/*
12. Write a program that creates a date object and show the
date in an alert box that is reset to 100 years back?
*/

// var now = new Date('August 18, 2024 19:29:21');
// document.writeln("Current date " + now);
// var _100_years_back = new Date('August 18, 1025 19:29:21');
// document.writeln("100 Years Back" + _100_years_back);


//-----------------------13-----------------------
/*
13. Write a program to ask the user about his age. Calculate
and show his birth year in your browser.
*/

// var user_birth_year = +prompt("Write your birth year");
// var current_year = new Date().getFullYear();

// var diff = current_year - user_birth_year;
// document.writeln(`
//     Your Age: ${diff}<br>
//     Your birth year: ${user_birth_year}`);


//----------------------14----------------------- 
/*
14. Write a program to generate your K-Electric bill in your
browser. All the amounts should be rounded off to 2
decimal places. Display the following fields:
a. Customer Name
b. Current Month
c. Number of units
d. Charges per unit
e. Net Amount Payable (within Due Date)
f. Late Payment Surcharge
g. Gross Amount Payable (after Due Date)
Where,

Net Amount Payable (within Due Date) = Number of units * Charges per unit
& Gross Amount Payable (after Due Date) = Net Amount + Late Payment Surcharge
*/


var customer_name = prompt("Enter your name");
var current_month = month.getMonth();

var number_of_units = 410;
var charges_unit = 16;
var late_fee_charges = 350;

var net_amount = number_of_units * charges_unit;
var gross_amount = net_amount + late_fee_charges;

document.writeln(`
    Customer Name: ${customer_name} <br>
    Current Month: ${months[current_month]} <br>
    Number of Units: ${number_of_units} <br>
    Charge per Units: ${charges_unit} <br>
    Net Amount Payable (within Due date): ${net_amount} <br>
    Gross Amount Payable (after Due Date): ${gross_amount}<br>`);