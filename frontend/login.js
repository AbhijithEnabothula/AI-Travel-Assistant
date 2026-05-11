/* login.js */

function login() {

    const username =
        document.getElementById("username")
        .value
        .trim();

    const password =
        document.getElementById("password")
        .value
        .trim();



    /* EMPTY CHECK */

    if (!username || !password) {

        alert("Please enter username and password");

        return;
    }



    /* ADMIN LOGIN */

    if (
        username === "admin" &&
        password === "1234"
    ) {

        localStorage.setItem(
            "admin",
            "true"
        );

        alert("Login Successful ✅");

        window.location.href =
            "admin.html";
    }

    else {

        alert("Invalid username or password ❌");
    }
}