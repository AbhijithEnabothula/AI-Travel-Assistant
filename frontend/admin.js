/* admin.js */

const API_URL = "http://127.0.0.1:8000";


/* ========================= */
/* PROTECT ADMIN PAGE */
/* ========================= */

if (
    localStorage.getItem("admin") !== "true"
) {

    window.location.href = "login.html";
}



/* ========================= */
/* LOAD HOTELS */
/* ========================= */

async function loadHotels() {

    try {

        const response =
            await fetch(`${API_URL}/hotels`);

        const hotels =
            await response.json();

        const hotelsList =
            document.getElementById("hotelsList");

        hotelsList.innerHTML = "";



        hotels.forEach(hotel => {

            hotelsList.innerHTML += `

                <div class="hotel-card">

                    <h3>${hotel.name}</h3>

                    <p>
                        <strong>Location:</strong>
                        ${hotel.location}
                    </p>

                    <p>
                        <strong>Price:</strong>
                        ₹${hotel.price}
                    </p>

                    <button
                        class="edit-btn"
                        onclick="editHotel(${hotel.id})"
                    >
                        Edit
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteHotel(${hotel.id})"
                    >
                        Delete
                    </button>

                </div>

            `;
        });
    }

    catch (error) {

        console.log(error);

        alert("Failed to load hotels");
    }
}



/* ========================= */
/* ADD HOTEL */
/* ========================= */

async function addHotel() {

    const name =
        document.getElementById("hotelName")
        .value
        .trim();

    const location =
        document.getElementById("hotelLocation")
        .value
        .trim();

    const price =
        document.getElementById("hotelPrice")
        .value
        .trim();



    if (!name || !location || !price) {

        alert("Please fill all fields");

        return;
    }



    try {

        await fetch(`${API_URL}/hotels`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                location,
                price
            })
        });



        alert("Hotel added successfully ✅");



        document.getElementById("hotelName").value = "";

        document.getElementById("hotelLocation").value = "";

        document.getElementById("hotelPrice").value = "";



        loadHotels();
    }

    catch (error) {

        console.log(error);

        alert("Failed to add hotel");
    }
}



/* ========================= */
/* DELETE HOTEL */
/* ========================= */

async function deleteHotel(id) {

    const confirmDelete =
        confirm("Delete this hotel?");



    if (!confirmDelete) {

        return;
    }



    try {

        await fetch(`${API_URL}/hotels/${id}`, {

            method: "DELETE"
        });



        alert("Hotel deleted ✅");

        loadHotels();
    }

    catch (error) {

        console.log(error);

        alert("Failed to delete hotel");
    }
}



/* ========================= */
/* EDIT HOTEL */
/* ========================= */

async function editHotel(id) {

    const newName =
        prompt("Enter new hotel name");

    const newLocation =
        prompt("Enter new location");

    const newPrice =
        prompt("Enter new price");



    if (
        !newName ||
        !newLocation ||
        !newPrice
    ) {

        return;
    }



    try {

        await fetch(`${API_URL}/hotels/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                name: newName,

                location: newLocation,

                price: newPrice
            })
        });



        alert("Hotel updated ✅");

        loadHotels();
    }

    catch (error) {

        console.log(error);

        alert("Failed to update hotel");
    }
}



/* ========================= */
/* LOGOUT */
/* ========================= */

function logout() {

    localStorage.removeItem("admin");

    alert("Logged out successfully");

    window.location.href = "login.html";
}



/* ========================= */
/* INITIAL LOAD */
/* ========================= */

loadHotels();