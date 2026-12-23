/*Problem Statement. Write a code which can give grades to students according to their scores:
90-100, A
70-89, B
60-69, C
50-59, D
0-49, F
*/

let gr= prompt("Enter Score: ");
if(gr>=90 && gr<=100)
    console.log("grade: A");
else if(gr>=70 && gr<=89)
    console.log("grade: B");
else if(gr>=60 && gr<=69)
    console.log("grade: C");
else if(gr>=50 && gr<=59)
    console.log("grade: D");
else if(gr>=0 && gr<=49)
    console.log("grade: F");
else
    console.log("invalid input");

