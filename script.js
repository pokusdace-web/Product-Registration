document.addEventListener("DOMContentLoaded", () => {
    fetchApiCategories();
    loadStoredData();
});

function fetchApiCategories() {
    const roleSelect = document.getElementById("user-role");

    fetch("https://fakestoreapi.com")
        .then(response => response.json())
        .then(categories => {
            roleSelect.innerHTML = '<option value="">-- Select Category --</option>';
            categories.forEach(cat => {
                const opt = document.createElement("option");
                opt.value = cat.toUpperCase();
                opt.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
                roleSelect.appendChild(opt);
            });
        })
        .catch(err => {
            console.error("API failed to load", err);
            roleSelect.innerHTML = '<option value="GENERAL">General Goods</option>';
        });
}

function handleFormSubmit(event) {
    event.preventDefault();

    const profile = {
        name: document.getElementById("user-name").value,
        age: document.getElementById("user-age").value,
        race: document.getElementById("user-race").value,
        colour: document.getElementById("user-color").value,
        role: document.getElementById("user-role").value
    };

    let currentList = JSON.parse(localStorage.getItem("userProfiles")) || [];
    currentList.push(profile);
    localStorage.setItem("userProfiles", JSON.stringify(currentList));

    appendTableRow(profile);
    changePageBackground(profile.colour);

    document.getElementById("profile-form").reset();
}

function appendTableRow(profile) {
    const tableBody = document.querySelector("#data-table tbody");
    const newRow = document.createElement("tr");

    newRow.addEventListener("click", () => {
        const selectedColor = newRow.cells[3].textContent.trim();
        changePageBackground(selectedColor);
    });

    newRow.innerHTML = `
        <td>${profile.name}</td>
        <td>${profile.age}</td>
        <td>${profile.race}</td>
        <td style="font-weight:bold; color:${profile.colour}">${profile.colour}</td>
        <td>${profile.role}</td>
    `;

    tableBody.appendChild(newRow);
}

function changePageBackground(hexColor) {
    document.body.style.backgroundColor = hexColor;
    localStorage.setItem("savedBgColor", hexColor);
}

function loadStoredData() {
    const storedProfiles = JSON.parse(localStorage.getItem("userProfiles")) || [];
    storedProfiles.forEach(profile => appendTableRow(profile));

    const savedBg = localStorage.getItem("savedBgColor");
    if (savedBg) {
        document.body.style.backgroundColor = savedBg;
    }

    const isDark = localStorage.getItem("darkModeActive") === "true";
    if (isDark) {
        document.body.classList.add("dark-theme");
    }
}

function toggleTheme() {
    const isDarkNow = document.body.classList.toggle("dark-theme");
    localStorage.setItem("darkModeActive", isDarkNow);
}
