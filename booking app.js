document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('booking-form');
    const bookingStatus = document.getElementById('booking-status');

    if (bookingForm) {
        bookingForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(bookingForm);
            const data = Object.fromEntries(formData.entries());

            try {
                bookingStatus.textContent = 'Sending reservation...';
                const response = await fetch('http://127.0.0.1:5000/api/book-table', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                });

                const result = await response.json();

                if (response.ok) {
                    bookingStatus.textContent = result.message;
                    bookingStatus.style.color = 'green';
                    bookingForm.reset();
                } else {
                    bookingStatus.textContent = result.message || 'Failed to confirm reservation. Please try again.';
                    bookingStatus.style.color = 'red';
                }
            } catch (error) {
                console.error('Error submitting booking:', error);
                bookingStatus.textContent = 'An error occurred. Check your connection.';
                bookingStatus.style.color = 'red';
            }
        });
    }
});