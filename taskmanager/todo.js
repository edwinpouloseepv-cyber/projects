let tasks = [];
console.log(tasks);
let editindex = null;
console.log(editindex);
let newvalue = "";
let newdescription = {};
let inputvalue = {};

//let btn = document.getElementById("addbutton");
function buttons() {
  //add button
  let form = document.getElementById("tb");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log("addbutton clicked");
    if (editindex == null) {
      let tittle = document.getElementById("usertext").value;
      let description = document.getElementById("inputdescription").value;
      if (tittle.trim() === "" || description.trim() === "") {
        console.log("Enter any task");
        document.getElementById("alert").textContent = "Enter a valid task";
        alert();
        // let notify = document.getElementById("notify");
        // let para = document.createElement("p");
        // para.innerHTML = `<p id="alert">Enter a valid task</p>`;
        // notify.appendChild(para);
      } else {
        document.getElementById("alert").textContent = "";
        inputvalue[tittle] = description;
        console.log(inputvalue);
        tasks.push(inputvalue);
        console.log(tasks);
        storing();
        viewpart(tittle, description);
        clearafterfunction();
      }
    } else {
      editedvalue();
      storing();
      clearafterfunction();
      document.getElementById("addbutton").textContent = "ADD";
      editindex = null;
    }
  });

  //deletebutton
  let dlt = document.getElementById("taskbox");
  dlt.addEventListener("click", function (event) {
    if (event.target.classList.contains("delete")) {
      console.log("delete button clicked");
      del(event.target);
      clearafterfunction();
      checkInputs();
    }
  });

  //edit button
  let edt = document.getElementById("taskbox");
  edt.addEventListener("click", function (event) {
    if (event.target.classList.contains("edit")) {
      edit(event.target);
      document.getElementById("addbutton").textContent = "SAVE";
      console.log("edit button clicked");
      checkInputs();
    }
  });
}
buttons();

//view function
function viewpart(task, description) {
  let li = document.createElement("li");
  li.innerHTML = `<p class="text text1 ">${task}</p><p id="descrip" class="text text2" >${description}</p><div class="buttons"><button class="edit">Edit</button><button class="delete">Delete</button></div>`;
  let taskbox = document.getElementById("taskbox");
  taskbox.appendChild(li);
}
//delete function
function del(button) {
  let listblock = button.parentElement.parentElement;
  let taskbox = document.getElementById("taskbox");
  let index = Array.from(taskbox.children).indexOf(listblock);
  tasks.splice(index, 1);
  listblock.remove();
  storing();
  editindex = null;
  console.log(tasks);
}
//storing tasks to local storage
function storing() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  console.log("storing worked");
}
//getting that tasks from local stotage
function getitem() {
  tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  console.log("get item worked");
}
//view part that show the saved data
function reloadtasks() {
  tasks.forEach((obj) => {
    Object.entries(obj).forEach(([key, value]) => {
      console.log("reload tasks worked");
      viewpart(key, value);
    });
  });
}
getitem();
reloadtasks();
//edit function :put to the inputbox
function edit(button) {
  let listblock = button.parentElement.parentElement;
  let taskbox = document.getElementById("taskbox");
  let index = Array.from(taskbox.children).indexOf(listblock);
  let oldvalue = listblock.querySelector(".text").innerText;
  document.getElementById("usertext").value = oldvalue;
  let olddescription = listblock.querySelector(".text2").innerText;
  document.getElementById("inputdescription").value = olddescription;
  editindex = index;
}
//edit function:put back to the exact index
function editedvalue() {
  let editvalue = document.getElementById("usertext").value;
  let editdescription = document.getElementById("inputdescription").value;
  newdescription[editvalue] = editdescription;
  tasks.splice(editindex, 1, newdescription);
  newvalue = editvalue;
  let taskbox = document.getElementById("taskbox");
  let listblock = taskbox.children[editindex];
  listblock.querySelector(".text").innerText = newvalue;
  console.log(editvalue);
  console.log(tasks);
  listblock.querySelector(".text2").innerText = editdescription;
  console.log(editdescription);
  console.log(tasks);
}

//alert message : enter a valid task removes in 3 seconds
function alert() {
  setTimeout(function () {
    let alert = document.getElementById("alert");
    alert.textContent = "";
  }, 3000);
}

// let more = document.getElementsByClassName("text");
// console.log(more);

// more.forEach((text) => console.log(text));

// more.forEach((text) => {
//   text.addEventListener("click", function () {
//     if (text.classList.contains("open")) {
//       text.classList.remove("open");
//     } else {
//       text.classList.add("open");
//     }
//   });
// });
// onclick=this.classList.toggle("open")
// li.addEventListener("click", function (event) {
//   event.target.children[1].classList.toggle("open");
// });
// let li = document.getElementsByTagName("li");

let taskbox = document.getElementById("taskbox");

taskbox.addEventListener("click", function (event) {
  let li = event.target.closest("li");
  if (li && !event.target.closest("button")) {
    li.classList.toggle("open");
  }
});
//clearing the input boxes automatically afer functions
function clearafterfunction() {
  document.getElementById("usertext").value = "";
  document.getElementById("inputdescription").value = "";
}

let title = document.getElementById("usertext");
let description = document.getElementById("inputdescription");
let button = document.getElementById("addbutton");

function checkInputs() {
  if (title.value.trim() === "" || description.value.trim() === "") {
    button.disabled = true;
  } else {
    button.disabled = false;
  }
}
title.addEventListener("input", checkInputs);
description.addEventListener("input", checkInputs);
checkInputs();
