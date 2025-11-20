const form = document.querySelector("form");
const input = document.getElementById("list");
const groceryList = document.getElementById("grocery-list");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const value = input.value.trim();
    if (value === "") return;

    // Create <li>
    const li = document.createElement("li");
    li.innerHTML = `
        <span class="item-text">${value}</span>
        <div class="icon-group">
            <a href="#"><ion-icon name="create-outline" class="icons icon-edit"></ion-icon></a>
            <a href="#"><ion-icon name="trash-outline" class="icons icon-delete"></ion-icon></a>
        </div>
    `;

    groceryList.appendChild(li);
    input.value = "";
});

groceryList.addEventListener("click", function (e) {
    const clicked = e.target;

    // DELETE
    if (clicked.classList.contains("icon-delete")) {
        const li = clicked.closest("li");
        li.remove();
        return;
    }

    // EDIT (Retype in input)
    if (clicked.classList.contains("icon-edit")) {
        const li = clicked.closest("li");
        const textSpan = li.querySelector(".item-text");

        // Fill the main input with the existing text
        input.value = textSpan.textContent;

        // Remove the old item
        li.remove();

        // Focus input so user can retype
        input.focus();
    }
});

const clearBtn = document.getElementById("btn-clear");

clearBtn.addEventListener("click", function () {
    groceryList.innerHTML = ""; // remove all list items
});
