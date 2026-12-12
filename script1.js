
// Select HTML elements
const userContainer = document.getElementById("userContainer");
const loadBtn = document.getElementById("loadBtn");

// Fake API URL
const API_URL = "https://jsonplaceholder.typicode.com/users";

// Fetch user data
const fetchUsers = async () => {

    userContainer.innerHTML = "Loading...";

    try {

        // Send request to API
        const response = await fetch(API_URL);

        // Convert JSON into JavaScript data
        const users = await response.json();

        // Display users
        displayUsers(users);

    } catch (error) {

        userContainer.innerHTML = "Something went wrong!";

        console.log(error);

    }
};


// Display users on webpage
const displayUsers = (users) => {

    userContainer.innerHTML = "";

    // Traditional for loop
    for (let i = 0; i < users.length; i++) {

        const user = users[i];

        userContainer.innerHTML += `
            <div>
                <h2>${user.name}</h2>
                <p>ID: ${user.id}</p>
                <p>Email: ${user.email}</p>
                <p>City: ${user.address.city}</p>
                <p>Company: ${user.company.name}</p>
                <hr>
            </div>
        `;
    }
};


// Button click event
loadBtn.addEventListener("click", () => {
    fetchUsers();
});

// Automatically fetch users when page loads
fetchUsers();

