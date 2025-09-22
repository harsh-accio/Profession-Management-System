let people = [];

document.getElementById("btn-submit").addEventListener("click", () => {
    const name = document.getElementById("name").value;
    const profession = document.getElementById("profession").value;
    const age = document.getElementById("age").value;

    const err_message = document.querySelector(".err");
      const success = document.querySelector('.success');
    if (!name || !profession || !age) {
        err_message.style.display = "block";
        success.style.display="none";

        return;
    } else {
        err_message.style.display = "none";
        success.style.display="block";
    }

    people.push({ name, profession, age });
    renderPeople();
     // Clear inputs
 

// Show success message
success.innerHTML = `<p style="color: green; margin-left: 40px;
  width: 500px;
  padding: 12px 12px;
  font-size: 30px;
  margin-top: 20px; ">Success: Message Added</p>`;
// success.style.display = "block";

    document.getElementById("name").value = "";
    document.getElementById("profession").value = "";
    document.getElementById("age").value = "";
});

function renderPeople() {
    const list_container = document.querySelector(".list_container");
    list_container.innerHTML = "";

    if (people.length === 0) {
        document.querySelector('.data_not_found').style.display = "block";
        return;
    } else {
        document.querySelector('.data_not_found').style.display = "none";
    }

    people.forEach((person, index) => {
        // Parent container
        const parent = document.createElement('div');
        parent.classList.add("person_entry");
        parent.style.display = "flex"; // for side-by-side layout
        parent.style.alignItems = "center";
        parent.style.marginBottom = "10px";
        parent.style.gap = "10px";

        // Details box
        const detailsBox = document.createElement('div');
        detailsBox.classList.add("list_item");
        detailsBox.innerHTML = `
            <span> ${person.name}</span>
            <span> ${person.profession}</span>
            <span> ${person.age}</span>
        `;
        detailsBox.style.border = "1px solid #ccc";
        detailsBox.style.padding = "30px";
        detailsBox.style.borderRadius = "40px";
        detailsBox.style.display = "flex";
        detailsBox.style.gap = "70px";

        // Delete button
        const deleteBox = document.createElement('div');
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete_btn");
        deleteBtn.addEventListener("click", () => {
            people.splice(index, 1);
            renderPeople();
        });
        deleteBox.appendChild(deleteBtn);

        // Append both to parent
        parent.appendChild(detailsBox);
        parent.appendChild(deleteBox);

        // Append parent to list container
        list_container.appendChild(parent);
    });
}
