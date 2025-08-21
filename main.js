const itemInput = document.getElementById('itemInput');
const itemList = document.getElementById('itemList');

function addItem() {
    const text = itemInput.value.trim();
    if (text === "") return;

    const li = document.createElement("li");
    li.className = "flex justify-between items-center bg-gray-50 px-3 py-2 rounded-md shadow";

    li.innerHTML = `
        <span class="text-gray-700">${text}</span>
        <div class="space-x-2">
          <button class="text-sm text-blue-600 hover:underline" onclick="editItem(this)">Edit</button>
          <button class="text-sm text-red-600 hover:underline" onclick="deleteItem(this)">Delete</button>
        </div>
      `;

    itemList.appendChild(li);
    itemInput.value = "";
}

function deleteItem(button) {
    button.parentElement.parentElement.remove();
}

function editItem(button) {
    const li = button.parentElement.parentElement;
    const span = li.querySelector("span");
    const oldText = span.textContent;

    span.outerHTML = `
        <input type="text" value="${oldText}" 
          class="border rounded px-2 py-1 w-40 focus:outline-none focus:ring focus:ring-blue-300" />
      `;

    button.textContent = "Save";
    button.setAttribute("onclick", "saveItem(this)");
}

function saveItem(button) {
    const li = button.parentElement.parentElement;
    const input = li.querySelector("input");
    const newText = input.value.trim();

    input.outerHTML = `<span class="text-gray-700">${newText}</span>`;
    button.textContent = "Edit";
    button.setAttribute("onclick", "editItem(this)");
};
