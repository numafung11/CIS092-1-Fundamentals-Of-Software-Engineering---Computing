
function selectRoom(roomName) {
    document.getElementById("room").value = roomName;

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let room = document.getElementById("room").value;
    let date = document.getElementById("date").value;

    document.getElementById("result").innerHTML =
        "<h3>Booking Submitted Successfully!</h3>" +
        "<p>Name: " + name + "</p>" +
        "<p>Email: " + email + "</p>" +
        "<p>Room: " + room + "</p>" +
        "<p>Date: " + date + "</p>";

    document.getElementById("bookingForm").reset();
});
