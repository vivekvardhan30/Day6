function convert(){
    let principle=Number(document.getElementById("si").value);
    let rate=Number(document.getElementById("rate").value);
    let time=Number(document.getElementById("time").value);
    let res=(principle*time*rate)/100;
    let total=principle+res;
    document.getElementById("res").innerHTML="Simple Interest: $"+res+" per year";
    document.getElementById("total").innerHTML="Total: $"+total
}