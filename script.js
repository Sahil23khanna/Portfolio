
function closeNavbar() {
  const navbar = document.querySelector('.navbar-collapse');
  if (navbar.classList.contains('show')) {
    new bootstrap.Collapse(navbar).hide();
  }
}


// Contact Form LocalStorage Logic
let dataArr = JSON.parse(localStorage.getItem("dataArr")) || [];
let inputFields = document.querySelectorAll(".inputField");
let submitBtn = document.querySelector(".submitBtn");

submitBtn.addEventListener("click", () => {
  let name = inputFields[0].value.trim();
  let email = inputFields[1].value.trim();
  let message = inputFields[2].value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Please fill out all fields before submitting!");
    return;
  }

  // Push the data into array
  dataArr.push({ name, email, message });

  // Store into localStorage
  localStorage.setItem("dataArr", JSON.stringify(dataArr));

  // Clear fields after submission
  inputFields.forEach(field => field.value = "");

  /*  alert("Thank you! Your message has been saved locally."); */
  console.log(dataArr);
});





