function register() {

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let phone = document.getElementById("phone").value;

    let event = document.getElementById("event").value;


    if (name == "" || email == "" || phone == "") {

        alert("Please fill all the details");

    }

    else if (!email.includes("@") || !email.includes(".") || email.indexOf("@") > email.lastIndexOf(".")) {

        alert("Please enter a valid email address");

    }

    else if (phone.length != 10 || isNaN(phone)) {

        alert("Please enter a valid 10 digit phone number");

    }

    else {

        document.getElementById("result").innerHTML =
        "Registration Successful! Welcome " + name +
        ". You registered for " + event;

    }

}