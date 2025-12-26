document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Booking submitted! We\'ll confirm via email soon.');
    // To make this functional, integrate with a service like Netlify Forms, Formspree, or Zapier for email notifications.
});