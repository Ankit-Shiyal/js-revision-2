
document.getElementById("form").addEventListener("submit",(e)=>{

    e.preventDefault();
    let marks = document.getElementById("marks").value;

    let result = document.getElementById("result");

    switch (true) {
  case (marks >= 90):
    result.textContent = "You have achieved A grade";
    break;

  case (marks >= 70):
    result.textContent = "You have achieved B grade";
    break;

  case (marks >= 50):
    result.textContent = "You have achieved C grade";
    break;

  case (marks >= 35):
    result.textContent = "You have achieved D grade";
    break;

  default:
    result.textContent = "You have failed this exam";
}



})