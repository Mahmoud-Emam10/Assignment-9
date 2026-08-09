var fullName = document.getElementById("fullName");
var Phone = document.getElementById("Phone");
var email = document.getElementById("email");
var address = document.getElementById("address");
var group = document.getElementById("group");
var contactDisplay = document.getElementById("contactDisplay");
var selectgroup = document.getElementById("selectGroup");
var total = document.getElementById("total");
var favCheck = document.getElementById("favCheck");
var favDisplay = document.getElementById("favDisplay");
var favCount = document.getElementById("favCount");
var emergCheck = document.getElementById("emergCheck");
var emergDisplay = document.getElementById("emergDisplay");
var emergCount = document.getElementById("emergCount");
var updateBtn = document.getElementById("updateBtn");
var addBtn = document.getElementById("addBtn");
var searchContact = document.getElementById("searchContact");
var nameValidationMsg = document.getElementById("nameValidationMsg");
var phoneValidationMsg = document.getElementById("phoneValidationMsg");
var emailValidationMsg = document.getElementById("emailValidationMsg");
var list;

if (localStorage.getItem("list")) {
  list = JSON.parse(localStorage.getItem("list"));
  displayContact(list);
} else {
  list = [];
}
function getValue() {
  if(nameValidation() && phoneValidation() && emailValidation() && !duplNumber()){
    var contact = {
    fullName: fullName.value,
    Phone: Phone.value,
    email: email.value,
    address: address.value,
    group: group.value,
    isFav: favCheck.checked,
    isEmerg: emergCheck.checked,
  };
  list.push(contact);
  addAlert();
  displayContact(list);
  saveContact(list);
  clear();
  }else if(fullName.value == ""){
    Swal.fire({
    position: "center-center",
    icon: "error",
    title: "Missing Name",
    text: "Please enter a name for the contact!",
    showConfirmButton: false,
    timer: 1500,
  });
  }else if(!nameValidation()){
    Swal.fire({
    position: "center-center",
    icon: "error",
    title: "Invalid Name",
    text: "Name should contain only letters and spaces (2-50 characters)",
    showConfirmButton: false,
    timer: 1500,
  });
  }else if(Phone.value == ""){
    Swal.fire({
    position: "center-center",
    icon: "error",
    title: "Missing Phone",
    text: "Please enter a phone number!",
    showConfirmButton: false,
    timer: 1500,
  });
  }else if(!phoneValidation()){
    Swal.fire({
    position: "center-center",
    icon: "error",
    title: "Invalid Phone",
    text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
    showConfirmButton: false,
    timer: 1500,
  });
  }else if(duplNumber()){
    Swal.fire({
    position: "center-center",
    icon: "error",
    title: "Duplicate Phone Number",
    text: `A contact with this phone number already exists:${duplNumber().fullName} `,
    showConfirmButton: false,
    timer: 1500,
  });
  }else if(!emailValidation()){
    Swal.fire({
    position: "center-center",
    icon: "error",
    title: "Invalid Email",
    text: "Please enter a valid email address",
    showConfirmButton: false,
    timer: 1500,
  });
  }
 
}

function displayContact(list) {
  var box = "";
  var box2 = "";
  var box3 = "";
  var countFav = 0;
  var countEmerg = 0;
  if (list.length > 0) {
    for (var i = 0; i < list.length; i++) {
      var bgclass =
        list[i].group == "Friends"
          ? "p-bg"
          : "g-bg" || list[i].group == "Work"
            ? "bl-div2"
            : "g-bg";
      box += `
        <div class="col-12 col-sm-6">
              <div class="p-3 bg-white rounded-4 border border-1">
                <div class="d-flex column-gap-3">
                  <div class="bg-danger px-4 py-3 fs-5 rounded-4 fw-bold text-white h-content position-relative">
                  ${list[i].fullName[0].toUpperCase()}
                  ${list[i].isEmerg ? `<div class="position-absolute d-flex align-items-center justify-content-center heart-div small-text border border-2 border-white rounded-circle bg-danger text-white"><i class="fa-solid fa-heart-pulse"></i></div>` : ""}
                  ${list[i].isFav ? `<div class="position-absolute d-flex align-items-center justify-content-center star-div small-text border border-2 border-white rounded-circle bg-warning text-white"><i class="fa-solid fa-star"></i></div>` : ""}
                  </div>
                  <div>
                    <h3 class="fs-6 fw-bold">${list[i].fullName}</h3>
                    <div class="d-flex column-gap-2 align-items-center">
                      <div class="p-2 rounded-3 bl-div2 small-text"> <i class="fa-solid fa-phone"></i></div>
                      <div class="text-secondary small mb-0">${list[i].Phone}</div>
                    </div>
                    </div>
                </div>
                <div class="mt-2 d-flex column-gap-2 align-items-center">
                  <div class="p-2 rounded-3 p-bg small-text"><i class="fa-solid fa-envelope"></i></div>
                  <p class="text-secondary small mb-0">${list[i].email}</p>
                </div>
                <div class="mt-2 d-flex column-gap-2 align-items-center">
                  <div class="p-2 rounded-3 g-bg small-text"><i class="fa-solid fa-location-dot"></i></div>
                  <p class="text-secondary small mb-0">${list[i].address}</p>
                </div>
                <div class="d-flex column-gap-2">
                 ${list[i].group !== "Select a group" ? `<div id="selectgroup" class="p-2 rounded-3 ${bgclass} small-text mt-2 fw-medium">${list[i].group}</div>` : ""}
                <div class="p-2 rounded-3 r-bg3 small-text mt-2 fw-medium ${list[i].isEmerg ? "" : `invisible`}"><i class="fa-solid fa-heart-pulse"></i> Emergency</div>

                </div>
                <div class="d-flex mt-4 justify-content-between">
                  <div class="d-flex column-gap-2">
                     <a href=""> <div class="p-2 rounded-3 g-bg2 small"><i class="fa-solid fa-phone"></i></div></a>
                     <a href=""><div class="p-2 rounded-3 p-bg2 small"><i class="fa-solid fa-envelope"></i></div></a>
                  </div>
                  <div class="d-flex column-gap-2">
                     <button class="p-2 rounded-3 border-0 ${list[i].isFav ? `y-bg3` : `y-bg2`} small" onclick="toggleFav(${i})">${list[i].isFav ? `<i class="fa-solid fa-star"></i>` : `<i class="fa-regular fa-star"></i>`}</button>
                    <button class="p-2 rounded-3 ${list[i].isEmerg ? `r-bg3` : `r-bg2`} border-0 small" onclick="toggleEmerg(${i})">${list[i].isEmerg ? `<i class="fa-solid fa-heart-pulse"></i>` : `<i class="fa-regular fa-heart"></i>`}</button>
                    <button class="p-2 rounded-3 bl-bg border-0 text-dark-emphasis bg-transparent small" onclick="setModalToUpdate(${i})" data-bs-toggle="modal" data-bs-target="#exampleModal"><i class="fa-solid fa-pen"></i></button>
                    <button class="p-2 rounded-3 r-bg2 border-0 text-dark-emphasis bg-transparent small" onclick="deleteAlert(${i})"><i class="fa-solid fa-trash"></i></button>
                  </div>
                </div>
              </div>
            </div>
        `;
      contactDisplay.innerHTML = box;
      total.innerHTML = i + 1;
    }

    for (var i = 0; i < list.length; i++) {
      if (list[i].isFav == true) {
        countFav++;
        box2 += `
               <div class="fav-div p-2 rounded-3 d-flex column-gap-3 m-3">
                  <div class="bg-danger px-3 py-2 fs-6 rounded-3 fw-medium text-white h-content">${list[i].fullName[0].toUpperCase()}</div>
                  <div class="w-100 d-flex align-items-center justify-content-between">
                    <div>
                    <h4 class="fs-6 fw-bold mb-0">${list[i].fullName}</h4>
                    <div class="text-secondary small mb-0">${list[i].Phone}</div>
                    </div>
        
                      <div class="p-2 rounded-3 g-bg3 small"><i class="fa-solid fa-phone"></i></div>

                    </div>
                </div>
        `;
        favCount.innerHTML = countFav;
      }
    }
    if (box2 !== "") {
      favDisplay.innerHTML = box2;
    } else {
      favDisplay.innerHTML = `<p class="text-center text-secondary my-4">No favorites yet</p>`;
      favCount.innerHTML = 0;
    }

    for (var i = 0; i < list.length; i++) {
      if (list[i].isEmerg == true) {
        countEmerg++;
        box3 += `
               <div class="emerg-div p-2 rounded-3 d-flex column-gap-3 m-3">
                  <div class="bg-danger px-3 py-2 fs-6 rounded-3 fw-medium text-white h-content">${list[i].fullName[0].toUpperCase()}</div>
                  <div class="w-100 d-flex align-items-center justify-content-between">
                    <div>
                    <h4 class="fs-6 fw-bold mb-0">${list[i].fullName}</h4>
                    <div class="text-secondary small mb-0">${list[i].Phone}</div>
                    </div>
        
                      <div class="p-2 rounded-3 r-bg3 small"><i class="fa-solid fa-phone"></i></div>

                    </div>
                </div>
        `;
        emergCount.innerHTML = countEmerg;
      }
    }
    if (box3 !== "") {
      emergDisplay.innerHTML = box3;
    } else {
      emergDisplay.innerHTML = `<p class="text-center text-secondary my-4">No emergency contacts</p>`;
      emergCount.innerHTML = 0;
    }
  } else {
    box = `<div class="d-flex flex-column align-items-center justify-content-center h-100">
               <div class="no-contact mb-3 p-3 rounded-4 fs-4 bg-secondary-subtle text-secondary"><i class="fa-solid fa-address-book"></i></div>
                <p class="mb-1 text-dark-emphasis fw-medium">No contacts found</p>
                <p class="text-secondary small">Click "Add Contact" to get started</p>
            </div>`;
    contactDisplay.innerHTML = box;
    total.innerHTML = 0;
  }
}

function addAlert() {
  Swal.fire({
    position: "center-center",
    icon: "success",
    title: "Added",
    text: "Contact has been added successfully",
    showConfirmButton: false,
    timer: 1500,
  });
}

function deleteAlert(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete mahoud? This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#C62222",
    cancelButtonColor: "#606773",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      list.splice(index, 1);
      displayContact(list);
      saveContact(list);
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
    } else {
      displayContact(list);
    }
  });
}
function clear() {
  fullName.value = "";
  Phone.value = "";
  email.value = "";
  address.value = "";
  group.value = "";

  fullName.classList.remove("is-invalid", "is-valid");
  Phone.classList.remove("is-invalid", "is-valid");
  email.classList.remove("is-invalid", "is-valid");
}

function saveContact(list) {
  localStorage.setItem("list", JSON.stringify(list));
}
function toggleEmerg(index) {
  list[index].isEmerg = !list[index].isEmerg;
  saveContact(list);
  displayContact(list);
}

function toggleFav(index) {
  list[index].isFav = !list[index].isFav;
  saveContact(list);
  displayContact(list);
}

function setModalToUpdate(index) {
  fullName.value = list[index].fullName;
  Phone.value = list[index].Phone;
  email.value = list[index].email;
  address.value = list[index].address;
  group.value = list[index].group;
  favCheck.checked = list[index].isFav;
  emergCheck.checked = list[index].isEmerg;

  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
  updateBtn.setAttribute("data-index", index);
}

function updateContact() {
  var updateIndex = updateBtn.getAttribute("data-index");

  list[updateIndex].fullName = fullName.value;
  list[updateIndex].Phone = Phone.value;
  list[updateIndex].email = email.value;
  list[updateIndex].address = address.value;
  list[updateIndex].group = group.value;
  list[updateIndex].isFav = favCheck.value;
  list[updateIndex].isEmerg = emergCheck.value;

  displayContact(list);
  saveContact(list);
  addBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
}

function searchAllContacts() {
  var searchTerm = searchContact.value.toLowerCase();
  var searchList = [];

  for (var i = 0; i < list.length; i++) {
    if (
      list[i].fullName.toLowerCase().includes(searchTerm) ||
      list[i].Phone.includes(searchTerm) ||
      list[i].email.toLowerCase().includes(searchTerm)
    ) {
      searchList.push(list[i]);
    }
    displayContact(searchList);
  }
}

function nameValidation(){
  var regex = /^[a-zA-z ]{2,50}$/;

  if(regex.test(fullName.value)){
   nameValidationMsg.classList.replace("d-block", "d-none");
   fullName.classList.add("is-valid");
   fullName.classList.remove("is-invalid");

   return true;
  }else if(fullName.value == ""){
    nameValidationMsg.classList.replace("d-block", "d-none");
    fullName.classList.remove("is-invalid", "is-valid");
  }else{
   nameValidationMsg.classList.replace("d-none", "d-block");
   fullName.classList.add("is-invalid");
   fullName.classList.remove("is-valid");
   return false;
  }
}
function phoneValidation(){
  var regex = /^01[0125]\d{8}$/;

  if(regex.test(Phone.value)){
   phoneValidationMsg.classList.replace("d-block", "d-none");
   Phone.classList.add("is-valid");
   Phone.classList.remove("is-invalid");

   return true;
  }else if(Phone.value == ""){
    phoneValidationMsg.classList.replace("d-block", "d-none");
    Phone.classList.remove("is-invalid","is-valid");
  }else{
   phoneValidationMsg.classList.replace("d-none", "d-block");
   Phone.classList.add("is-invalid");
   Phone.classList.remove("is-valid");
   return false;
  }
}
function emailValidation(){
  var regex = /^01[0125]\d{8}$/;

  if(regex.test(email.value)){
   emailValidationMsg.classList.replace("d-block", "d-none");
   email.classList.add("is-valid");
   email.classList.remove("is-invalid");

   return true;
  }else if(email.value == ""){
    emailValidationMsg.classList.replace("d-block", "d-none");
    email.classList.remove("is-invalid","is-valid");
    return true;
  }else{
   emailValidationMsg.classList.replace("d-none", "d-block");
   email.classList.add("is-invalid");
   email.classList.remove("is-valid");
   return false;
  }
}
function duplNumber(){
  for(var i=0; i<list.length; i++){
    if(Phone.value  == list[i].Phone){
      return list[i];
    }
  }
  return false;
}