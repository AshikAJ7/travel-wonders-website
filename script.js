document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();

            const fullName = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const destination = document.getElementById('destination').value;
            const terms = document.getElementById('terms').checked;

            if (fullName === "" || email === "") {
                alert("Please fill out both your name and email address.");
                return;
            }

            if (destination === "") {
                alert("You must select a travel destination.");
                return;
            }

            if (!terms) {
                alert("You must agree to the terms and conditions to proceed.");
                return;
            }

            const confirmationMessage = `Please confirm your details:\n
Name: ${fullName}
Email: ${email}
Destination: ${destination}\n
Is this information correct?`;

            const isConfirmed = confirm(confirmationMessage);

            if (isConfirmed) {
                alert(`Thank you, ${fullName}! Your registration has been successfully submitted. We will contact you shortly at ${email}.`);

                const feedback = prompt('Do you have any special requests or feedback?');
                if (feedback) {
                    alert('Thank you! We have received your feedback.');
                    console.log('User Feedback:', feedback);
                }

                form.reset();

            } else {
                alert("Your submission has been canceled.");
            }
        });
    }
});