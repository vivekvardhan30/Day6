function add() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    document.getElementById("result").innerHTML = "Result: " + (num1 + num2);
    document.getElementById("result").style.color = "red";
}

function sub() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    document.getElementById("result").innerHTML = "Result: " + (num1 - num2);
    document.getElementById("result").style.color = "red";
}

function mul() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    document.getElementById("result").innerHTML = "Result: " + (num1 * num2);
    document.getElementById("result").style.color = "red";
}

function division() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    document.getElementById("result").innerHTML = "Result: " + (num1 / num2);
    document.getElementById("result").style.color = "red";
}
