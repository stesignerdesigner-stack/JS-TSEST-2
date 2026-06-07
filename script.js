// TASK 1

function stringOperation(){

    var str = document.getElementById("text").value;

    var upperCase = str.toUpperCase();
    var count = str.length;
    var replace = str.replaceAll(" ","_");

    document.getElementById("result1").innerHTML =
    "Uppercase : " + upperCase +
    "<br>Characters : " + count +
    "<br>Replace Spaces : " + replace;
}


// TASK 2

function factorial(){

    var num = +document.getElementById("num").value;

    var fact = 1;

    for(var i = num; i >= 1; i--){

        fact = fact * i;

    }

    document.getElementById("result2").innerHTML =
    "Factorial of " + num + " = " + fact;

}


// TASK 3

function roundNumber(){

    var num = +document.getElementById("decimal").value;

    var nearest = Math.round(num);

    var twoDecimal = num.toFixed(2);

    document.getElementById("result3").innerHTML =
    "Nearest Integer : " + nearest +
    "<br>Rounded to 2 Decimal Places : " + twoDecimal;

}