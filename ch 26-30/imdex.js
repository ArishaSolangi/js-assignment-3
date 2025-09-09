//JS_ASSIGNMENT_26-30

//----------------------01----------------------
/*
1. Write a program that takes a positive integer from user & display the following in your browser. 
a. number 
b. round off value of the number 
c. floor value of the number 
d. ceil value of the number
*/

// var user_num = +prompt("Enter any positive number");

// document.writeln(`Number: ${user_num} <br>`);
// document.writeln(`Round off value: ${Math.round(user_num)} <br>`);
// document.writeln(`floor value: ${Math.floor(user_num)} <br>`);
// document.writeln(`Ceil value: ${Math.ceil(user_num)} <br>`);


//-----------------------02-------------------------
/*
2. Write a program that takes a negative floating point number from user & display the following in your browser. 
a. number 
b. round off value of the number 
c. floor value of the number 
d. ceil value of the number
*/

// var user_num = +prompt("Enter any negative number");

// document.writeln(`Number: ${user_num} <br>`);
// document.writeln(`Round off value: ${Math.round(user_num)} <br>`);
// document.writeln(`floor value: ${Math.floor(user_num)} <br>`);
// document.writeln(`Ceil value: ${Math.ceil(user_num)} <br>`);


//-----------------------03----------------------------
/*
3. Write a program that displays the absolute value of a number. E.g. absolute value of -4 is 4 & absolute value of 5 is 5
*/

// var user_num = +prompt("Enter any number");

// document.writeln(`The absolute value of ${user_num} is ${Math.abs(user_num)} <br>`);


//-----------------------04------------------------------
/*
4. Write a program that simulates a dice using random() method of JS Math class. Display the value of dice in your browser.:
*/

// var dice = (Math.random()*6 + 1);
// document.writeln(`Random dice value: ${Math.floor(dice)}`);

//-----------------------05-----------------------------
/*
5. Write a program that simulates a coin toss using random() method of JS Math class. Display the value of coin in your browser
*/

// var coin = Math.floor((Math.random() * 2+1));
// if (coin === 2) {
//     document.writeln(`${coin} <br>`)
//     document.writeln(`Random coin value: Heads`);
// } else {
//     document.writeln(`${coin} <br>`)
//     document.writeln(`Random coin value: Tails`)
// }


//----------------------06----------------------------
/*
6. Write a program that shows a random number between 1 and 100 in your browser.
*/

// var randomNumber = Math.floor(Math.random() *100 +1);
// document.writeln(`Random numbers between 1 and 100 is ${randomNumber}`)


//----------------------07---------------------------
/*
7. Write a program that asks the user about his weight. Parse the user input and display his weight in your browser. Possible user inputs can be: 
a. 50 
b. 50kgs 
c. 50.2kgs 
d. 50.2kilograms
*/

// var user_weight = prompt("Enter your weight");
// document.writeln(`The weight of user is ${parseInt(user_weight)} kilograms`);


//----------------------08-------------------------
/*
8. Write a program that stores a random secret number from 1 to 10 in a variable. Ask the user to input a number between 1 and 10. If the user input equals the secret number, congratulate the user.
*/

// var user_input = +prompt("Guess the number between 1 to 10");
// var correct_answer = Math.floor(Math.random() *10 )+1;

// if (user_input === correct_answer){
//     document.writeln(`Congratulations.......<br>
//         System Number ${correct_answer} <br>
//         Your Guess ${user_input} <br>`);
// }else{
//     document.writeln(`Aww.. Try Again <br>
//         System Number ${correct_answer} <br>
//         Your Guess ${user_input} <br>`);
// }