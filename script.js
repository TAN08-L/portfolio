
let form = document.getElementById("contactForm");

form.onsubmit = function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {

        alert("Please fill in all the fields");

    }
    else {

        document.getElementById("result").innerText =
            "Your message has been submitted successfully!";

        form.reset();

    }

};

let button = document.getElementById("toggleBtn");

let info = document.getElementById("extraInfo");

button.onclick = function() {

    if (info.style.display == "none") {

        info.style.display = "block";

        button.innerText = "Show Less";

    }
    else {

        info.style.display = "none";

        button.innerText = "Show More";

    }

};