function showGreeting() {
    let name = document.getElementById("nameInput").value;

    if (name === "") {
        document.getElementById("result").innerText = "Please enter your name!";
        result.style.color = "red";
    } else {
        document.getElementById("result").innerText = "Hello, " + name + "!";
        result.style.color = "green";
    }
}