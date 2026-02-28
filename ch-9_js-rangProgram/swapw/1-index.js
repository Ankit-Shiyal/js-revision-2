document.getElementById("bill").addEventListener("submit", function (e) {
  e.preventDefault(); 

  let num1 = document.getElementById("num1").value;
  let num2 = document.getElementById("num2").value;

  let result = document.getElementById("result");
  
  result.innerHTML += "num1 before swapping: " + num1 + "<br>";
  result.innerHTML += "num2 before swapping: " + num2 + "<br>";

  let temp = num1;
  num1 = num2;
  num2 = temp;

    result.innerHTML += "num1 after swapping: " + num1 + "<br>";
  result.innerHTML += "num2 after swapping: " + num2;
});
