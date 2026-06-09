//problem 1//

let studentName = [];
console.log(studentName);
//problem 2//

let rollnum = new Array();
console.log(rollnum);
//problem 3//

let string = ['iqra', 'sana', 'nida'];
console.log(string);
//problem 4//

let number = [2, 6, 7, 8, 10];
console.log(number);
//problem 5
let boolean = [true, false, true, false];
console.log(boolean);
//problem 6//
let mixedarray = ['ali', 6, true];
console.log(mixedarray);
//problem 7//

document.writeln("<h1> Qualification</h1>")
let Qualifications = ["SSC", "HSC", "BCS", "BS", "B.COM", "M.S", "M.Phil", "PhD"];
document.write(`<ol>
    <li>${Qualifications[0]}</li>
    <li>${Qualifications[1]}</li>
    <li>${Qualifications[2]}</li>
    <li>${Qualifications[3]}</li>
    <li>${Qualifications[4]}</li>
    <li>${Qualifications[5]}</li>
    <li>${Qualifications[6]}</li>
    <li>${Qualifications[7]}</li>
</ol>`);
//problem 8//
document.writeln("<h1>percentage</h1>")
let name = ["michael","john","tony"];
let score =[320,230,480];
let totalMarks =500;
document.write(`score of ${name[0]} is ${score[0]}.percentage: ${score[0] / totalMarks * 100})%`);
document.write(`score of ${name[1]} is ${score[1]}.percentage: ${score[1] / totalMarks * 100})%`);
document.write(`score of ${name[2]} is ${score[2]}.percentage: ${score[2] / totalMarks * 100})%`+"<br>");

//problem 9//
let colorsName =["red" , "orange" , "green"];
//problem 10//
// Student score
document.writeln("<h1> student score</h1>")
let scoresnum =[320,220,480,120];
document.write(`scores of students${scoresnum[0]}, ${scoresnum[1]},${scoresnum[2]} ,${scoresnum[3]}`+"<br>");
document.writeln( ` ordered score of ${scoresnum}`+"<br>");
//problem 11//
//cities list
document.writeln("<h1>city list</h1>")
let cities =["karachi","lahore","islamabad","quetta","peshawar"];
 let selectedCities = cities.slice(0,3);
 document.write("cities :" + cities +"<br>");
  document.write("selected Cities:" + selectedCities +"<br>");
  //Problem 12//
  // using joint method//
  document.writeln("<h1>Array:</h1>")
var arr = ["This", "is", "my","cat"]; 
let  result =arr.join(" ");
document.write(arr.join(" "));
 document.writeln("<h1>string:</h1>")
 var str = ["This", "is", "my","cat"]; 
document.write(arr.join(", "));
//problem 13//
document.write("<h1>device:</h1>")
let device =["keybord","mouse","printer","monitor"];
console.log(device);
device.shift();
console.log(device);
device.shift();
console.log(device);
device.shift();
console.log(device);
device.shift();
console.log(device);
//problem 14//
let lastdevice =["keybord","mouse","printer","monitor"]
console.log(lastdevice);
lastdevice.pop();
console.log(lastdevice);
lastdevice.pop();
console.log(lastdevice);
lastdevice.pop();
console.log(lastdevice);
lastdevice.pop();
console.log(lastdevice +"<br>");
//problem 15//
let phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<select>");
for(let i = 0; i < phones.length; i++) {
    document.write("<option>" + phones[i] + "</option>");
}
document.write("</select>");





