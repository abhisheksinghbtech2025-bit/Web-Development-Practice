/*Qs1. Prompt the user to enter their full name. Generate a username for them based on the input.
Start username with @, followed by their full name and ending with the fullname length.

then print the uppecase of the string, and replace i with o
eg: user name =“shradhakhapra”
, username should be “@shradhakhapra13”
*/
let str=prompt("Enter Your Name");
let spe="@";
spe=spe.concat(str);
let len=str.length;
spe=spe+len;
console.log(spe);

spe=spe.toUpperCase();
spe=spe.replace('I','o');
console.log(spe);


