document.addEventListener("DOMContentLoaded", () => {
  console.log("script loaded");

  const incidentForm = document.getElementById("incidentForm");
  if (incidentForm) {
    incidentForm.addEventListener("submit", e => {
      e.preventDefault();
      alert("Incident report submitted successfully!");
    });
  }

  const photoBtn = document.getElementById("photoBtn");
  if (photoBtn) {
    photoBtn.addEventListener("click", () => {
      alert("Photo/Video capture feature coming soon!");
    });
  }

  function attachHotlineEvents(entry) {
    const editBtn = entry.querySelector(".edit-btn");
    const deleteBtn = entry.querySelector(".delete-btn");
    const saveBtn = entry.querySelector(".save-btn");

    if (editBtn) {
      editBtn.onclick = () => {
        const link = entry.querySelector("a");
        if (!link) return;
        const currentNumber = link.textContent.replace(/\D/g, "");
        entry.innerHTML = `
          <input type="number" value="${currentNumber}" />
          <button class="save-btn">Save</button>
          <button class="delete-btn">Delete</button>
        `;
        attachHotlineEvents(entry);
      };
    }

    if (deleteBtn) {
      deleteBtn.onclick = () => {
        if (confirm("Delete this hotline?")) {
          entry.remove();
        }
      };
    }

    if (saveBtn) {
      saveBtn.onclick = () => {
        const input = entry.querySelector("input[type='number']");
        if (input) {
          const newNumber = input.value;
          entry.innerHTML = `
            <p><a href="tel:${newNumber}">${newNumber}</a></p>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
            <button class="save-btn">Save</button>
          `;
          attachHotlineEvents(entry);
        }
      };
    }
  }

  document.querySelectorAll(".hotline-entry").forEach(entry => {
    attachHotlineEvents(entry);
  });

  document.querySelectorAll(".add-hotline-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const parentCard = btn.closest(".hotline-card");
      const newEntry = document.createElement("div");
      newEntry.className = "hotline-entry";
      newEntry.innerHTML = `
        <input type="number" placeholder="Enter hotline number" />
        <button class="save-btn">Save</button>
        <button class="delete-btn">Delete</button>
      `;
      parentCard.insertBefore(newEntry, btn);
      attachHotlineEvents(newEntry);
    });
  });

  function attachEvacEvents(item) {
    const editBtn = item.querySelector(".edit-btn");
    const deleteBtn = item.querySelector(".delete-btn");
    const saveBtn = item.querySelector(".save-btn");

    if (editBtn) {
      editBtn.onclick = () => {
        const inputs = item.querySelectorAll("input");
        inputs.forEach(input => input.removeAttribute("readonly"));
      };
    }

    if (deleteBtn) {
      deleteBtn.onclick = () => {
        if (confirm("Delete this evacuation center?")) {
          item.remove();
        }
      };
    }

    if (saveBtn) {
      saveBtn.onclick = () => {
        const inputs = item.querySelectorAll("input");
        const name = inputs[0].value;
        const number = inputs[1].value;
        inputs.forEach(input => input.setAttribute("readonly", true));
        item.innerHTML = `
          <img src="icons/Building.png" alt="Building icon">
          <input type="text" value="${name}" readonly>
          — <input type="number" value="${number}" readonly>
          <button class="edit-btn">Edit</button>
          <button class="delete-btn">Delete</button>
          <button class="save-btn">Save</button>
        `;
        attachEvacEvents(item);
      };
    }
  }

  document.querySelectorAll(".evacuation-item").forEach(item => {
    attachEvacEvents(item);
  });

  const addEvacBtn = document.querySelector(".add-evac-btn");
  if (addEvacBtn) {
    addEvacBtn.addEventListener("click", () => {
      const evacCard = addEvacBtn.closest(".evacuation-card");
      const newItem = document.createElement("div");
      newItem.className = "evacuation-item";
      newItem.innerHTML = `
        <img src="icons/Building.png" alt="Building icon">
        <input type="text" placeholder="Center Name">
        — <input type="number" placeholder="Phone Number">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
        <button class="save-btn">Save</button>
      `;
      evacCard.insertBefore(newItem, addEvacBtn);
      attachEvacEvents(newItem);
    });
  }

  // --- CONTACTS ---
  function attachContactEvents(entry) {
    const editBtn = entry.querySelector(".edit-btn");
    const deleteBtn = entry.querySelector(".delete-btn");
    const saveBtn = entry.querySelector(".save-btn");

    if (editBtn) {
      editBtn.onclick = () => {
        const link = entry.querySelector("a");
        if (!link) return;
        const currentText = link.textContent;
        const currentHref = link.getAttribute("href");
        entry.innerHTML = `
          <input type="text" value="${currentText}" />
          <input type="url" value="${currentHref}" />
          <button class="save-btn">Save</button>
          <button class="delete-btn">Delete</button>
        `;
        attachContactEvents(entry);
      };
    }

    if (deleteBtn) {
      deleteBtn.onclick = () => {
        if (confirm("Delete this contact?")) {
          entry.remove();
        }
      };
    }

    if (saveBtn) {
      saveBtn.onclick = () => {
        const nameInput = entry.querySelector("input[type='text']");
        const urlInput = entry.querySelector("input[type='url']");
        if (nameInput && urlInput) {
          const newName = nameInput.value;
          const newUrl = urlInput.value;
          entry.innerHTML = `
            <p><a href="${newUrl}" target="_blank">${newName}</a></p>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
            <button class="save-btn">Save</button>
          `;
          attachContactEvents(entry);
        }
      };
    }
  }

  document.querySelectorAll(".contact-entry").forEach(entry => {
    attachContactEvents(entry);
  });

  const addContactBtn = document.querySelector(".add-contact-btn");
  if (addContactBtn) {
    addContactBtn.addEventListener("click", () => {
      const contactsCard = addContactBtn.closest(".contacts-card");
      const newEntry = document.createElement("div");
      newEntry.className = "contact-entry";
      newEntry.innerHTML = `
        <input type="text" placeholder="Contact Name" />
        <input type="url" placeholder="Contact URL" />
        <button class="save-btn">Save</button>
        <button class="delete-btn">Delete</button>
      `;
      contactsCard.insertBefore(newEntry, addContactBtn);
      attachContactEvents(newEntry);
    });
  }

  // --- BARANGAY ---
  function attachBarangayEvents(item) {
    const editBtn = item.querySelector(".edit-btn");
    const deleteBtn = item.querySelector(".delete-btn");
    const saveBtn = item.querySelector(".save-btn");

    if (editBtn) {
      editBtn.onclick = () => {
        const inputs = item.querySelectorAll("input");
        inputs.forEach(input => input.removeAttribute("readonly"));
      };
    }

    if (deleteBtn) {
      deleteBtn.onclick = () => {
        if (confirm("Delete this barangay number?")) {
          item.remove();
        }
      };
    }

    if (saveBtn) {
      saveBtn.onclick = () => {
        const inputs = item.querySelectorAll("input");
        const name = inputs[0].value;
        const number = inputs[1].value;
        inputs.forEach(input => input.setAttribute("readonly", true));
        item.innerHTML = `
          <input type="text" value="${name}" readonly>
          — <input type="number" value="${number}" readonly>
          <button class="edit-btn">Edit</button>
          <button class="delete-btn">Delete</button>
          <button class="save-btn">Save</button>
        `;
        attachBarangayEvents(item);
      };
    }
  }

  document.querySelectorAll(".barangay-entry").forEach(item => {
    attachBarangayEvents(item);
  });

 
const addBarangayBtn = document.querySelector(".add-barangay-btn");
  if (addBarangayBtn) {
    addBarangayBtn.addEventListener("click", () => {
      const barangayBox = addBarangayBtn.closest(".barangay-box");
      const newItem = document.createElement("div");
      newItem.className = "barangay-entry";
      newItem.innerHTML = `
        <input type="text" placeholder="Barangay Name">
        — <input type="number" placeholder="Phone Number">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
        <button class="save-btn">Save</button>
      `;
      barangayBox.insertBefore(newItem, addBarangayBtn);
      attachBarangayEvents(newItem);
    });
  }
});