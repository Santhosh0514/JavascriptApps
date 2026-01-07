// validation logic
function validation() {
  // request data gathering logic
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;
  const mobile = document.getElementById("mobile").value;
  const dob = document.getElementById("dob").value;
  const address = document.getElementById("address").value;
  const qualification = document.getElementById("qualification").value;
  const resume = document.getElementById("resume").value;
  const skills = document.getElementById("skills");

  const gender = document.getElementsByName("gender");
  const shift = document.getElementsByName("shift");
  let regx = /^[0-9]{10}$/;

  // validation logic
  if (username == "") {
    alert("please enter username");
    return false;
  }

  if (password == "") {
    alert("please enter password");
    return false;
  }

  if (password.length < 8 || password.length > 12) {
    alert("password min 8 and max 12 characters");
    return false;
  }

  if (confirm == "") {
    alert("please confirm password");
    return false;
  }

  if (password != confirm) {
    alert("passwords not matching");
    return false;
  }

  if (mobile == "") {
    alert("please enter mobile number");
    return false;
  }

  if (!regx.test(mobile)) {
    alert("mobile number should be 10 digits");
    return false;
  }

  if (dob == "") {
    alert("please select date of birth");
    return false;
  }

  if (address == "") {
    alert("please enter address");
    return false;
  }

  if (qualification == "Select") {
    alert("please select qualification");
    return false;
  }

  if (resume == "") {
    alert("please upload resume");
    return false;
  }
  let shiftSelected = false;
  for (let s of shift) {
    if (s.checked) {
      shiftSelected = true;
    }
  }

  if (!shiftSelected) {
    alert("please select preferred shift");
    return false;
  }
  let skillSelected = false;
  for (let i = 0; i < skills.options.length; i++) {
    if (skills.options[i].selected) {
      skillSelected = true;
    }
  }

  if (!skillSelected) {
    alert("please select at least one skill");
    return false;
  }
  let genderSelected = false;
  for (let g of gender) {
    if (g.checked) {
      genderSelected = true;
    }
  }

  if (!genderSelected) {
    alert("please select gender");
    return false;
  }

  return true;
}
