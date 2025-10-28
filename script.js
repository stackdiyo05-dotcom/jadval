// Barcha ruxsatlar ro‘yxati
const allPermissions = ["Read", "Write", "Edit", "Delete", "Export", "Import", "Settings"];

// Har bir foydalanuvchiga berilgan ruxsatlar
const userPermissions = {
  "Ali": ["Read", "Write"],
  "Diyora": ["Read", "Edit", "Delete"],
  "Javohir": []
};

// Elementlarni olish
const userSelect = document.getElementById("user");
const availableList = document.getElementById("available");
const assignedList = document.getElementById("assigned");

// Boshlang‘ich holatda yuklash
renderPermissions();

// Foydalanuvchini o‘zgartirganda qayta chizish
userSelect.addEventListener("change", renderPermissions);
// git main 
function renderPermissions() {
  // skdfjgsrljflklkjdgr
  const user = userSelect.value;
  const assigned = userPermissions[user];
  const available = allPermissions.filter(p => !assigned.includes(p));

  renderList(availableList, available, "available");
  renderList(assignedList, assigned, "assigned");
}

function renderList(container, items, type) {
  container.innerHTML = "";
  if (items.length === 0) {
    container.innerHTML = "<li class='no-items'>Bo‘sh</li>";
    return;
  }

  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;

    const btn = document.createElement("button");
    if (type === "available") {
      btn.textContent = "➕ Qo‘shish";
      btn.addEventListener("click", () => assignPermission(item));
    } else {
      btn.textContent = "➖ Olib tashlash";
      btn.style.background = "#dc3545";
      btn.addEventListener("click", () => removePermission(item));
    }

    li.appendChild(btn);
    container.appendChild(li);
  });
}

function assignPermission(permission) {
  const user = userSelect.value;
  if (!userPermissions[user].includes(permission)) {
    userPermissions[user].push(permission);
  }
  renderPermissions();
}

function removePermission(permission) {
  const user = userSelect.value;
  userPermissions[user] = userPermissions[user].filter(p => p !== permission);
  renderPermissions();
}
