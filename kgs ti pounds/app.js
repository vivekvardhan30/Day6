function convert() {
  let kgs = Number(document.getElementById("kgs").value);
  let pounds = kgs * 2.20462;
  document.getElementById("res").innerHTML = "Result: " + pounds + " Pounds";
}
