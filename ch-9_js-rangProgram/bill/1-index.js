document.getElementById("bill").addEventListener("submit", (e) => {
  e.preventDefault();

  let unit = document.getElementById("units").value;
  let result = document.getElementById("result");
  let bill = 0;

  if (unit <= 100) {
    bill = unit * 10;
  } 
  else if (unit <= 200) {
    bill = 100 * 10 + (unit - 100) * 20;
  } 
  else {
    bill = 100 * 10 + 100 * 20 + (unit - 200) * 30;
  }

  result.textContent =`total bill is ₹`+bill;
});
     