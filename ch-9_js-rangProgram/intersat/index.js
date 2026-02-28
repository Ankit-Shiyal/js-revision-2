document.getElementById("bill").addEventListener("submit", (e) => {
  e.preventDefault();

  let p = Number(document.getElementById("principal").value);
  let r = Number(document.getElementById("rate").value);
  let n = Number(document.getElementById("time").value);

  let interest = (p * n * r) / 100;

  document.getElementById("result").innerHTML =
    "Simple Interest = ₹" + interest;
});
