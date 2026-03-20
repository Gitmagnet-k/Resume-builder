// LIVE PREVIEW
document.addEventListener("input", show);

function show() {
  document.getElementById("pname").innerText =
    document.getElementById("name").value;

  document.getElementById("pemail").innerText =
    document.getElementById("email").value;

  document.getElementById("pphone").innerText =
    document.getElementById("phone").value;

  document.getElementById("pskills").innerText =
    document.getElementById("skills").value;

  document.getElementById("pabout").innerText =
    document.getElementById("about").value;

  document.getElementById("phobbies").innerText =
    document.getElementById("hobbies").value;

  updateEdu();
  updateExp();
}

// ADD EDUCATION
function addEdu() {
  var div = document.createElement("div");
  div.innerHTML =
    '<input class="edu" placeholder="Degree"> <button onclick="this.parentElement.remove()">Remove</button>';
  document.getElementById("eduSection").appendChild(div);
}

// UPDATE EDUCATION
function updateEdu() {
  var list = document.getElementById("pedu");
  list.innerHTML = "";

  var edu = document.getElementsByClassName("edu");

  for (var i = 0; i < edu.length; i++) {
    var li = document.createElement("li");
    li.innerText = edu[i].value;
    list.appendChild(li);
  }
}

// ADD EXPERIENCE
function addExp() {
  var div = document.createElement("div");
  div.innerHTML =
    '<input class="exp" placeholder="Job"> <button onclick="this.parentElement.remove()">Remove</button>';
  document.getElementById("expSection").appendChild(div);
}

// UPDATE EXPERIENCE
function updateExp() {
  var list = document.getElementById("pexp");
  list.innerHTML = "";

  var exp = document.getElementsByClassName("exp");

  for (var i = 0; i < exp.length; i++) {
    var li = document.createElement("li");
    li.innerText = exp[i].value;
    list.appendChild(li);
  }
}

// 📄 DOWNLOAD PDF
async function download() {
  const { jsPDF } = window.jspdf;

  var name = document.getElementById("name").value;
  var dob = prompt("Enter your Birth Year:");

  if (!name || !dob) {
    alert("Enter details first!");
    return;
  }

  var password = name + dob;

  const doc = new jsPDF();

  doc.text("RESUME", 10, 10);
  doc.text("Name: " + name, 10, 20);
  doc.text("Email: " + document.getElementById("email").value, 10, 30);
  doc.text("Phone: " + document.getElementById("phone").value, 10, 40);

  doc.text("Skills: " + document.getElementById("skills").value, 10, 50);
  doc.text("About: " + document.getElementById("about").value, 10, 60);
  doc.text("Hobbies: " + document.getElementById("hobbies").value, 10, 70);

  doc.save("resume.pdf");

  alert("Your PDF password is: " + password);
}
