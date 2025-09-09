//JS_ASSIGNMENT_SHEET_21-25


//----------------------01------------------------
/*
1. Write a program that takes two user inputs for first and last name using prompt and merge them in a new variable titled fullName. Greet the user using his full name.
*/

// var firstName = prompt("Enter your first name");
// var lastName = prompt("Enter your last name");

// var fullName = firstName + lastName;
// alert("Welcome, " + fullName);


//----------------------02------------------------
/*
2. Write a program to take a user input about his favorite mobile phone model. Find and display the length of user input in your browser
*/
// var user_fav_mob_models = prompt("Enter your favorite mobile phone model");
// document.writeln(`My favourite phone is: ${user_fav_mob_models}<br> 
//     Length of String: ${user_fav_mob_models.length}<br>`);


//----------------------03------------------------
/*
3. Write a program to find the index of letter “n” in the word “Pakistani” and display the result in your browser .
*/

// var word = "Pakistani";
// var index = word.indexOf('n');
// document.writeln(`String: ${word}<br>
//     Index of 'n' ${index}<br>`);


//----------------------04------------------------
/*
4. Write a program to find the last index of letter “l” in the word “Hello World” and display the result in your browser.
*/

// var word = "Hello World";
// var index = word.lastIndexOf('l');
// document.writeln(`String: ${word}<br>
//     Index of 'l' ${index}<br>`);

//----------------------05------------------------
/*
5. Write a program to find the character at 3rd index in the word “Pakistani” and display the result in your browser.
*/

// var word =  "Pakistani";
// var index = word.charAt(3);
// document.writeln(`String: ${word}<br>
//     character at index 3: ${index}<br>`);

//----------------------06------------------------
/*
1. Write a program that takes two user inputs for first and last name using prompt and merge them in a new variable titled fullName. Greet the user using his full name.
*/

// var firstName = prompt("Enter your first name");
// var lastName = prompt("Enter your last name");

// var fullName = firstName.concat(lastName);
// alert("Welcome, " + fullName);


//----------------------07-------------------------
/*
7. Write a program to replace the “Hyder” to “Islam” in the word “Hyderabad” and display the result in your browser.
*/
// var word = "Hyderabad";
// var after_replace = word.replace("Hyder", "Islam");

// document.writeln(`City: ${word}<br>
//     After Replacement: ${after_replace}<br>`);


//----------------------08--------------------------
/*
8. Write a program to replace all occurrences of “and” in the string with “&” and display the result in your browser. var message = “Ali and Sami are best friends. They play cricket and football together.”;
*/

// var message = "Ali and Sami are best friends. They play cricket and football together.";
// var replace = message.replace(/and/g , "&");

// document.writeln(`The message was: ${message}<br>
//     After Replacement: ${replace}<br>`);

//---------------------09---------------------------
/*
9. Write a program that converts a string “472” to a number 472. Display the values & types in your browser.
*/

// var str = "472";
// document.writeln(`Value: ${str}<br>
//     Type: ${typeof str}<br>`);
// var num = Number(str);
// document.writeln(`Value: ${num}<br>
//     Type: ${typeof num}<br>`);


//---------------------10---------------------------
/*
10. Write a program that takes user input. Convert and show the input in capital letters.
*/
// var user_input = prompt("Enter Anything you want to write");
// document.writeln(`User input: ${user_input}<br>
//     Uppercase: ${user_input.toUpperCase()}<br>`);


//---------------------11--------------------------
/*
11. Write a program that takes user input. Convert and show the input in title case.
*/

// var user_input = prompt("Enter Anything you want to write");
// var words = user_input.split(" ");
// var result = "";
// for(var i = 0; i < words.length; i++){
//     var word = words[i];
//     result +=
//     word.charAt(0).toUpperCase() + word.slice(1) + " "
// }
// document.writeln(`User input: ${user_input}<br>
//     Title Case: ${result}<br>`);


//----------------------12------------------------
/*
12. Write a program that converts the variable num to string. var num = 35.36 ; Remove the dot to display “3536” display in your browser.
*/

// var num = 35.36;
// var result = (num*100);
// document.writeln(`Number: ${num}<br>
//     Result: ${result}<br>`);


//----------------------13-------------------------
/*
13. Write a program to take user input and store username in a variable. If the username contains any special symbol among [@ . , !], prompt the user to enter a valid username. For character codes of [@ .
Note: 
ASCII code of ! is 33 
ASCII code of , is 44 
ASCII code of . is 46 
ASCII code of @ is 64
*/

// var user_input = prompt("Enter your name...");
// var flag = false;

// for (var i = 0; i < user_input.length; i++){
//     if(
//         user_input[i] === String.fromCharCode(33) ||
//         user_input[i] === String.fromCharCode(44) ||
//         user_input[i] === String.fromCharCode(46) ||
//         user_input[i] === String.fromCharCode(64) 
//     ){
//         flag = true;
//         alert("Enter a valid username. Don't use any special character")
//     }
// }
// if(flag === false){
//      document.writeln(user_input);
// }


//------------------------14------------------------
/*
14. You have an array A = [cake”, “apple pie”, “cookie”, “chips”, “patties”] Write a program to enable “search by user input” in an array. After searching, prompt the user whether the given item is found in the list or not. Note: Perform case insensitive search. Whether the user enters cookie, Cookie, COOKIE or coOkIE, program should inform about its availability. Example:
*/

// var items = ["cake", "apple pie", "cookie", "chips", "patties"];
// var user_search = prompt("Enter your favourite item ...");
// var flag = false;

// for(var i = 0; i <user_search.length; i++){
//     if(user_search.toLowerCase() === items[i]){
//         flag = true;
//         document.writeln(`${user_search} is available at index ${i} in our bakery`)
//     }
// }
// if(flag === false){
//      document.writeln(`Sorry, ${user_search} is not available in our bakery`);
// }


//-----------------------15-----------------------------
/*
Page 7 of 9
15. Write a program to take password as an input from user. The password must qualify these requirements: a. It should contain alphabets and numbers b. It should not start with a number c. It must at least 6 characters long If the password does not meet above requirements, prompt the user to enter a valid password. For character codes of a-z, A-Z & 0-9, refer to ASCII table at the end of this document.
*/

//nh arha

//----------------------16-----------------------
/*
16. Write a program to convert the following string to an array using string split method. var university = “University of Karachi”; Display the elements of array in your browser.
*/

// var str = "UNIVERSITY OF KARACHI";
// for(var i = 0; i < str.length; i++){
//     document.writeln(`&nbsp; &nbsp;${str[i]} <br>`);
// }


//-----------------------17----------------------------
/*
17. Write a program to display the last character of a user input.
*/

// var user_input = prompt("Write anything");
// document.writeln(`User Input: ${user_input}<br>
//     Last character of input: ${user_input.charAt(user_input.length-1)}`);


//-----------------------18------------------------
/*
18. You have a string “The quick brown fox jumps over the lazy dog”. Write a program to count number of occurrences of word “the” in given string.
*/

var str = "The quick brown fox jumps over the lazy dog";