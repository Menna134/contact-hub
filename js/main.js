//variables
const fullNameInput = document.getElementById("fullName");
const phoneNumberInput = document.getElementById("phoneNumber");
const emailAddressInput = document.getElementById("emailAddress");
const addressInput = document.getElementById("address");
const groupInput = document.getElementById("group");
const notesInput = document.getElementById("notes");
const isFav = document.getElementById("isFavorite");
const isEmergency = document.getElementById("isEmergency");
const saveContactBtn = document.getElementById("saveContactBtn");
const updateContactBtn = document.getElementById("updateContactBtn");
const contactsData = JSON.parse(localStorage.getItem("contacts")) || [];
const searchInput = document.getElementById("searchInput");

let updatedIndex ; 

//events
saveContactBtn.addEventListener('click', () => {
    addNewContact();
});

updateContactBtn.addEventListener('click', () => {
    updateContact();
});

searchInput.addEventListener('input', () => {
    searchContacts(); 
});


//functions
function addNewContact() {

    const newContact = {
        fullName: fullNameInput.value,
        phone: phoneNumberInput.value,
        email: emailAddressInput.value,
        address: addressInput.value,
        group: groupInput.value,
        notes: notesInput.value,
        isFav: isFav.checked,
        isEmergency: isEmergency.checked,
    };

    contactsData.push(newContact);
    localStorage.setItem("contacts", JSON.stringify(contactsData));
    
    clearData();
    hideModel();

    Swal.fire({
        title: "Contact Added successfully!",
        text: `${newContact.fullName} added to the list`,
        icon: "success",
        timer: 1000,
        showConfirmButton: false
    });

    if (searchInput.value !== "") {
        searchContacts();
    } else {
        displayContacts();
    }
}

function clearData() {
    fullNameInput.value = "";
    phoneNumberInput.value = "";
    emailAddressInput.value = '';
    addressInput.value = '';
    groupInput.value = '';
    notesInput.value = '';
    isFav.checked = false;
    isEmergency.checked = false;
    
    const modalTitle = document.getElementById("contactModalLabel");
    if (modalTitle) modalTitle.innerHTML = "Add new Contact";
    
    saveContactBtn.classList.remove("d-none");
    saveContactBtn.classList.add("d-block");
    updateContactBtn.classList.remove("d-block");
    updateContactBtn.classList.add("d-none");
}

function hideModel() {
    const myModel = document.getElementById('contactModal');
    const instance = bootstrap.Modal.getInstance(myModel);
    if (instance) instance.hide();
}

function showModel() {
    clearData();
    const myModel = document.getElementById('contactModal');
    const instance = bootstrap.Modal.getOrCreateInstance(myModel);
    instance.show();
}

function displayContacts() {
    let allContacts = ``;
    let favCounter = 0;
    let emergancyCounter = 0;
    let favContacts = '';
    let emergContacts = '';

    for (let i = 0; i < contactsData.length; i++) {
        const avatar = generateAvatar(contactsData[i].fullName);

        if (contactsData[i].isFav) {
            favCounter++;
            favContacts += `
                <div class="sidebar-contact-card d-flex align-items-center gap-2 p-2 bg-light rounded-3 mb-2">
                    <div class="sidebar-contact-avatar rounded-circle d-flex align-items-center justify-content-center text-white fw-bold" style="background: ${avatar.color}; width:35px; height:35px; font-size:12px;">
                        ${avatar.name}
                    </div>
                    <div class="sidebar-contact-info flex-grow-1">
                        <h6 class="mb-0 fw-bold">${contactsData[i].fullName}</h6>
                        <p class="mb-0 text-muted small">${contactsData[i].phone}</p>
                    </div>
                    <a href="tel:${contactsData[i].phone}" class="btn btn-sm btn-outline-warning rounded-circle">
                        <i class="fas fa-phone"></i>
                    </a>
                </div>
            `;
        }

        if (contactsData[i].isEmergency) {
            emergancyCounter++;
            emergContacts += `
                <div class="sidebar-contact-card d-flex align-items-center gap-2 p-2 bg-light rounded-3 mb-2">
                    <div class="sidebar-contact-avatar rounded-circle d-flex align-items-center justify-content-center text-white fw-bold" style="background: ${avatar.color}; width:35px; height:35px; font-size:12px;">
                        ${avatar.name}
                    </div>
                    <div class="sidebar-contact-info flex-grow-1">
                        <h6 class="mb-0 fw-bold">${contactsData[i].fullName}</h6>
                        <p class="mb-0 text-muted small">${contactsData[i].phone}</p>
                    </div>
                    <a href="tel:${contactsData[i].phone}" class="btn btn-sm btn-outline-danger rounded-circle">
                        <i class="fas fa-phone"></i>
                    </a>
                </div>
            `;
        }

        allContacts += `
        <div class="col-md-6">   
            <div class="contact-card border p-3 rounded-3 bg-white shadow-sm">
                <div class="contact-header d-flex align-items-center gap-3 mb-3">
                    <div class="contact-avatar rounded-circle d-flex align-items-center justify-content-center text-white fw-bold fs-4"
                        style="background: ${avatar.color}; width: 55px; height: 55px;">
                        ${avatar.name}
                    </div>
                    <div class="contact-title-group">
                        <h5 class="mb-0 fw-bold">${contactsData[i].fullName}</h5>
                        <span class="badge bg-secondary small">${contactsData[i].group || 'General'}</span>
                    </div>
                </div>
                <div class="contact-details mb-3">
                    <div class="contact-detail phone small mb-1">
                        <i class="fas fa-phone text-muted me-2"></i><span>${contactsData[i].phone}</span>
                    </div>
                    <div class="contact-detail email small mb-1">
                        <i class="fas fa-envelope text-muted me-2"></i><span>${contactsData[i].email || 'No Email'}</span>
                    </div>
                    <div class="contact-detail address small">
                        <i class="fas fa-map-marker-alt text-muted me-2"></i><span>${contactsData[i].address || 'No Address'}</span>
                    </div>
                </div>
                <div class="contact-actions d-flex gap-2 border-top pt-2">
                    <a href="tel:${contactsData[i].phone}" class="btn btn-sm btn-light text-primary" title="Call"><i class="fas fa-phone"></i></a>
                    <button class="btn btn-sm btn-light text-warning" onclick="toggleContactFav(${i})"><i class="fas fa-star"></i></button>
                    <button class="btn btn-sm btn-light text-danger" onclick="toggleContactEmergency(${i})"><i class="fas fa-heartbeat"></i></button>
                    <button class="btn btn-sm btn-light text-info" onclick="setUpdateData(${i})" data-bs-toggle="modal" data-bs-target="#contactModal" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-light text-danger ms-auto" onclick="deleteContact(${i})" title="Delete"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        </div>`;
    }
    
    document.getElementById("rowData").innerHTML = allContacts;
    document.getElementById("totalContacts").innerHTML = contactsData.length;
    document.getElementById("favoriteContacts").innerHTML = favCounter;
    document.getElementById("emergencyContacts").innerHTML = emergancyCounter;
    document.getElementById("favoritesList").innerHTML = favContacts;
    
    const eList = document.getElementById("emergencyList");
    if (eList) eList.innerHTML = emergContacts;
}

displayContacts();

function generateAvatar(fullName) {
    return {
        
        color: randomColor(fullName), 
        name: fullName ? fullName.trim().split(" ").map((word) => word[0]).slice(0, 2).join("").toUpperCase() : "??",
    };
}

function randomColor(fullName) {
    const colors = ["#6366f1", "#3b82f6", "#f97316", "#ef4444", "#ec4899", "#eab308", "#10b981"];
    
    const nameLength = fullName ? fullName.length : 0; 
    return colors[nameLength % colors.length];
}

function deleteContact(index) {
    Swal.fire({
        title: "Are you sure?",
        text: "This Contact Will Be Deleted!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: "Deleted!",
                text: `The Contact ${contactsData[index].fullName} Has Been Deleted.`,
                icon: "success",
                timer: 1000,
                showConfirmButton: false,
            });
            contactsData.splice(index, 1);
            localStorage.setItem("contacts", JSON.stringify(contactsData));
            if (searchInput.value !== "") {
                searchContacts();
            } else {
                displayContacts();
            }
        }
    });
}

function setUpdateData(index) {
    
    fullNameInput.value = contactsData[index].fullName;
    phoneNumberInput.value = contactsData[index].phone; 
    emailAddressInput.value = contactsData[index].email ; 
    addressInput.value = contactsData[index].address ;
    notesInput.value = contactsData[index].notes ;
    groupInput.value = contactsData[index].group ;
    isFav.checked = contactsData[index].isFav;
    isEmergency.checked = contactsData[index].isEmergency;   
    
    updatedIndex = index;
    
    document.getElementById("contactModalLabel").innerHTML = "Edit Contact";
    saveContactBtn.classList.replace("d-block", "d-none");
    updateContactBtn.classList.replace("d-none", "d-block");
}

function updateContact() {

    const newContact = {
        fullName: fullNameInput.value,
        phone: phoneNumberInput.value, 
        email: emailAddressInput.value,
        address: addressInput.value,
        notes: notesInput.value,
        group: groupInput.value,
        isFav: isFav.checked,
        isEmergency: isEmergency.checked,
    };
    
    contactsData.splice(updatedIndex, 1, newContact);
    localStorage.setItem("contacts", JSON.stringify(contactsData));
    
    if (searchInput.value !== "") {
        searchContacts();
    } else {
        displayContacts();
    }
    
    Swal.fire({
        title: "Contact Updated Successfully!",
        text: `${newContact.fullName} updated successfully!`,
        icon: "success",
        timer: 1000,
        showConfirmButton: false,
    });

    hideModel();
    clearData();
}

function searchContacts() {

    let serachTerm = searchInput.value.trim().toLowerCase();
    let serachedConteacts = ``;

    for (let i = 0; i < contactsData.length; i++) {
        if (
            contactsData[i].fullName.toLowerCase().includes(serachTerm) ||
            contactsData[i].phone.toLowerCase().includes(serachTerm) ||
            (contactsData[i].email && contactsData[i].email.toLowerCase().includes(serachTerm))
        ) {
            const avatar = generateAvatar(contactsData[i].fullName);

            serachedConteacts += `
            <div class="col-md-6">   
                <div class="contact-card border p-3 rounded-3 bg-white shadow-sm">
                    <div class="contact-header d-flex align-items-center gap-3 mb-3">
                        <div class="contact-avatar rounded-circle d-flex align-items-center justify-content-center text-white fw-bold fs-4"
                            style="background: ${avatar.color}; width: 55px; height: 55px;">
                            ${avatar.name}
                        </div>
                        <div class="contact-title-group">
                            <h5 class="mb-0 fw-bold">${contactsData[i].fullName}</h5>
                            <span class="badge bg-secondary small">${contactsData[i].group || 'General'}</span>
                        </div>
                    </div>
                    <div class="contact-details mb-3">
                        <div class="contact-detail phone small mb-1">
                            <i class="fas fa-phone text-muted me-2"></i><span>${contactsData[i].phone}</span>
                        </div>
                        <div class="contact-detail email small mb-1">
                            <i class="fas fa-envelope text-muted me-2"></i><span>${contactsData[i].email || 'No Email'}</span>
                        </div>
                        <div class="contact-detail address small">
                            <i class="fas fa-map-marker-alt text-muted me-2"></i><span>${contactsData[i].address || 'No Address'}</span>
                        </div>
                    </div>
                    <div class="contact-actions d-flex gap-2 border-top pt-2">
                        <a href="tel:${contactsData[i].phone}" class="btn btn-sm btn-light text-primary" title="Call"><i class="fas fa-phone"></i></a>
                        <button class="btn btn-sm btn-light text-warning" onclick="toggleContactFav(${i})"><i class="fas fa-star"></i></button>
                        <button class="btn btn-sm btn-light text-danger" onclick="toggleContactEmergency(${i})"><i class="fas fa-heartbeat"></i></button>
                        <button class="btn btn-sm btn-light text-info" onclick="setUpdateData(${i})" data-bs-toggle="modal" data-bs-target="#contactModal" title="Edit"><i class="fas fa-edit"></i></button>
                        <button class="btn btn-sm btn-light text-danger ms-auto" onclick="deleteContact(${i})" title="Delete"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            </div>`;
        }
    }
    document.getElementById("rowData").innerHTML = serachedConteacts;
}

function toggleContactFav(index) {
    contactsData[index].isFav = !contactsData[index].isFav;
    localStorage.setItem("contacts", JSON.stringify(contactsData));
    displayContacts();
}

function toggleContactEmergency(index) {
    contactsData[index].isEmergency = !contactsData[index].isEmergency;
    localStorage.setItem("contacts", JSON.stringify(contactsData));
    displayContacts();
}