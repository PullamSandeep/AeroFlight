document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let date = document.getElementById("date").value;
    let passengers = document.getElementById("passengers").value;

    let result = document.getElementById("result");

    result.innerHTML = `
        ✅ Flight booked successfully! <br>
        From: ${from} <br>
        To: ${to} <br>
        Date: ${date} <br>
        Passengers: ${passengers}
    `;
});