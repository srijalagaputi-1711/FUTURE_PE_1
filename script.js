document.getElementById("bookingForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent page refresh

    alert("✅ Appointment booked successfully!\n\nThank you for choosing Glow & Grace Beauty Salon.\nWe will contact you shortly.");

    this.reset(); // Clear the form
});