document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();

  let salary =Number( document.getElementById("Salary").value);
  let HRA = Number(document.getElementById("HRA").value);
  let DA = Number(document.getElementById("DA").value);
  let TA = Number(document.getElementById("TA").value);

  let totalSalary = salary * (1 + (HRA + DA + TA) / 100);

  document.getElementById("result").innerHTML =
    "Total Salary = ₹" + totalSalary;
});
