// Fetch random user
async function fetchUser() {
    const response = await fetch("https://randomuser.me/api/");
    const data = await response.json();
    const user = data.results[0];

    displayUser(user);
}

// Display fetched user
function displayUser(user) {
    const card = document.getElementById("userCard");

    const fullName = `${user.name.first} ${user.name.last}`;

    card.innerHTML = `
        <img src="${user.picture.large}" alt="User Picture">
        <h2>${fullName}</h2>
        <p><strong>Gender:</strong> ${user.gender}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Country:</strong> ${user.location.country}</p>
    `;
}

// Filter by name input (real-time)
document.getElementById("searchInput").addEventListener("input", function () {
    const searchValue = this.value.toLowerCase();
    const nameElement = document.querySelector("#userCard h2");

    if (!nameElement) return;

    const name = nameElement.textContent.toLowerCase();

    if (name.includes(searchValue)) {
        document.getElementById("userCard").style.display = "block";
    } else {
        document.getElementById("userCard").style.display = "none";
    }
});

// Load one user on page open
fetchUser();
