//chapter 5 Q1//
var num = 2 
var num2 = 2 
var total = num + num2
document.write(" sum of  " + num + " and "   +  num2 + " is "  +  total +  "<br>");
//==== Q2 ====//
var subtract =  num - num2
document.write(" difference of  " + num + " and "   +  num2 + " is "  +  subtract +  "<br>");
var multiply = num * num2
document.write(" product of  " + num + " and "   +  num2 + " is "  +  multiply +  "<br>");
var divide= num / num2
document.write(" division of  " + num + " and "   +  num2 + " is "  +  divide +  "<br>");
var modulus =num % num2
document.write(" modulus of  " + num + " and "   +  num2 + " is "  +  modulus +  "<br>");
//==== Q3 ====//
var value
document.write( "Value after variable declaration is " + value  + "<br>" );
 value= 2
 document.write( "Initial value: " + value + "<br>");
 value++
 document.write("value after incriment is: " + value + "<br>");
 value= value+7
 document.write("value after addition is: "+ value+ "<br>");
value--
 document.write("value after decrement is: " + value + "<br>");
 var remainder= value%3
 document.write("the remainder is: " + remainder + "<br>");

 //==== Q4 ====//
 var ticket = 600
var total = ticket * 5
document.write(" Total cost to buy 5 tickets to a movie is " + total + "PKR <br>");

 //==== Q5 ====//
 document.write("<h3> Table of  2 </h3>");
document.write("2 x 1 = 2<br>");
document.write("2 x 2 = 4<br>");
document.write("2 x 3 = 6<br>");
document.write("2 x 4 = 8<br>");
document.write("2 x 5 = 10<br>");
document.write("2 x 6 = 12<br>");
document.write("2 x 7 = 14<br>");
document.write("2 x 8 = 16<br>");
document.write("2 x 9 = 18<br>");
document.write("2 x 10 = 20<br><br>");

//==== Q6 ====//
var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;
document.write(celsius + " °C is " + fahrenheit + " °F<br>");
var fahrenheit2 = 70;
var celsius2 = (fahrenheit2 - 32) * 5/9;
document.write(fahrenheit2 + " °F is " + celsius2 + " °C<br><br>");

//==== Q7 ====//
var item1= 650
 quantity_item1= 3
var item2= 100
 quantity_item2= 7
var shipping_charges= 100
document.write( "Price of item 1 is " + item1 + "<br>")
document.write( "quantity of item 1 is " + quantity_item1 + "<br>");
document.write( "Price of item 2 is " + item2 + "<br>")
document.write( "quantity of item 2 is " + quantity_item2 + "<br>");
document.write( "Shipping charges " + shipping_charges + "<br><br>");

//==== Q8 ====//
var total_marks= 650
var obtained= 360
var percentage= 55.38461538461538
document.write( "Total marks: " + total_marks + "<br>");
document.write( "Obtained marks: " + obtained + "<br>");
document.write( "Percentage: " + percentage + "%<br><br>");

//==== Q9 ====//
document.write("<h3>CURRENCY IN PKR</h3>");
var totalPKR = (10 * 104.80) + (25 * 28);
document.write("Total currency In PKR: " + totalPKR + "<br><br>");

//==== Q10 ====//
var variable=2
var result = ((variable+5)*10)/2;
document.write("Result: " + result + "<br><br>")

//==== Q11 ====//
document.write("<h3>Age Calculator</h3>");
var currentyear = 3062;
var birthyear = 1227;
document.write("Current year: " + currentyear + "<br>")
document.write("Birth year: " + birthyear + "<br>");
document.write("They are either " + (currentyear - birthyear - 1) + " or " + (currentyear - birthyear) + " year old.<br><br>");

//==== Q12 ====//
 var radius = 20;
var pi = 3.142;
var Circumference = 2 * pi * radius;
var area = pi * radius * radius;
document.write("radius of a circle is:"+ radius+ "<br>");
document.write("The Circumference is: " + Circumference + "<br>");
document.write("The area is: " + area + "<br><br>");

//==== Q13 ====//
var fav_Snack = "Choco Chips";
var current_age = 15
var max_age = 65
var Perday = 3
var totalSnack = (max_age - current_age) * 365 * Perday;
document.write("fav snack:"+ fav_Snack + "<br>");
document.write("current age:"+ current_age + "<br>");
document.write("Estimate maximum age:"+ max_age + "<br>");
document.write("Amounts of snacks per day:"+ Perday + "<br>");
document.write("You will need " + totalSnack + " to last you until the ripe old age of " + max_age + ".<br><br>");

//chapter 6-9 Q1//
var a=10
document.write("Result: <br>");
document.write("The Value of a is: " + a + "<br>");
document.write("------------------------------------</br>")
a++
document.write("The Value of a++ is: " + a + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a is: " + a + "<br>");
a++
document.write("Now the Value of a is: " + a + "<br><br>");
--a 
document.write("The Value of --a is: " + a + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The Value of a-- is: " + a + "<br>");
a--
document.write("Now the value of a is: " + a + "<br><br>");
 
//==== Q2 ====//
var a= 2 , b= 1
var result = --a - --b + ++b + b--;
document.write(" a is: " + a + "<br>");
document.write(" b is: " + b + "<br>");
document.write(" result is: " + result + "<br><br>")

//==== Q3 ====//
var username= prompt("enter your name")
document.write(username + " welcome to JS code! <br> Happy coding!<br><br>");

//==== Q5 ====//
var num= prompt( "enter the number you want the table of", 5);
document.write(num + " x 1 = " + (num * 1) + "<br>")
document.write(num + " x 2 = " + (num * 2) + "<br>")
document.write(num + " x 3 = " + (num * 3) + "<br>")
document.write(num + " x 4 = " + (num * 4) + "<br>")
document.write(num + " x 5 = " + (num * 5) + "<br>")
document.write(num + " x 6 = " + (num * 6) + "<br>")
document.write(num + " x 7 = " + (num * 7) + "<br>")
document.write(num + " x 8 = " + (num * 8) + "<br>")
document.write(num + " x 9 = " + (num * 9) + "<br>")
document.write(num + " x 10 = " + (num * 10) + "<br><br>");

//==== Q6 ====//
var sub = prompt("Enter your 1st subject!")
var sub2 = prompt("Enter your 2nd subject!")
var sub3 = prompt("Enter your 3rd subject!")
var total_for_each_sub = 100
var marks = +prompt("Enter Obtained Marks For " + sub);
var marks2 = +prompt("Enter Obtained Marks For " + sub2)
var marks3 = +prompt("Enter Obtained Marks For " + sub3);
var total_shi = marks + marks2 + marks3;
var totalmarks = total_for_each_sub * 3;
var percentage = (total_shi/totalmarks) * 100;
document.write("<table>");
document.write("<tr> <th> Subject </th> <th> TotalMarks </th> <th> Obtained Marks </th> <th> Percentage</th> </tr>");
document.write("<tr> <td>" + sub + " </td> <td>100</td> <td> " + marks + " </td> <td>" + marks + " %</td></tr>");
document.write("<tr> <td>" + sub2 + " </td> <td>100</td> <td> " + marks2 + " </td> <td>" + marks2 + " %</td></tr>");
document.write("<tr> <td>" + sub + " </td> <td>100</td> <td> " + marks3 + " </td> <td>" + marks3 + " %</td></tr>");
document.write("<tr><td></td><td><b>300</b></td><td><b>" + total_shi + " </b></td><td><b>" + percentage.toFixed(1) + "%</b></td></tr>");
document.write("</table>");
