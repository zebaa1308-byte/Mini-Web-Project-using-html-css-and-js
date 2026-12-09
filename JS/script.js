// Get the booking form
const bookingForm = document.getElementById("bookingForm");


// Check if the form exists
if (bookingForm) {

    // Run when the user submits the form
    bookingForm.addEventListener("submit", function(event) {

        // Stop the page from refreshing
        event.preventDefault();


        // Get values entered by the user
        const name = document.getElementById("name").value;
        const destination = document.getElementById("destination").value;


        // Display confirmation message
        alert(
            "Thank you, " + name +
            "!\n\nYour enquiry for " + destination +
            " has been submitted successfully."
        );


        // Clear the form
        bookingForm.reset();

    });

}