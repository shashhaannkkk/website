document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('booking-form');
    const bookingStatus = document.getElementById('booking-status');
    
    // Set minimum date to today
    const dateInput = document.getElementById('booking-date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    
    // Set time constraints (10 AM to 10 PM)
    const timeInput = document.getElementById('booking-time');
    timeInput.addEventListener('change', () => {
        const selectedTime = timeInput.value;
        const hour = parseInt(selectedTime.split(':')[0]);
        
        if (hour < 10 || hour >= 22) {
            timeInput.setCustomValidity('Please select a time between 10:00 AM and 9:59 PM');
            timeInput.reportValidity();
        } else {
            timeInput.setCustomValidity('');
        }
    });

    if (bookingForm && bookingStatus) {
        bookingForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(bookingForm);
            const bookingData = Object.fromEntries(formData.entries());
            
            // Basic validation
            if (!validateBookingForm(bookingData)) {
                return;
            }

            try {
                showBookingStatus('Processing your reservation...', 'loading');
                
                // Simulate form submission (replace with actual API call)
                const result = await submitBooking(bookingData);
                
                if (result.success) {
                    showBookingStatus('Reservation confirmed! We\'ll send you a confirmation email soon. Check "My Bookings" for updates.', 'success');
                    bookingForm.reset();
                    
                    // Show admin notification
                    showAdminNotification(bookingData);
                    
                    // Send notification to admin (you)
                    sendAdminAlert(bookingData);
                    
                } else {
                    showBookingStatus('Failed to confirm reservation. Please try again.', 'error');
                }
                
            } catch (error) {
                console.error('Error submitting booking:', error);
                showBookingStatus('An error occurred. Please try again later.', 'error');
            }
        });
    }

    // Form validation
    function validateBookingForm(data) {
        if (!data.name.trim() || !data.email.trim() || !data.phone.trim() || 
            !data.date || !data.time || !data.guests) {
            showBookingStatus('Please fill in all required fields.', 'error');
            return false;
        }
        
        if (!isValidEmail(data.email)) {
            showBookingStatus('Please enter a valid email address.', 'error');
            return false;
        }
        
        if (!isValidPhone(data.phone)) {
            showBookingStatus('Please enter a valid phone number.', 'error');
            return false;
        }
        
        // Check if date is in the future
        const selectedDate = new Date(data.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            showBookingStatus('Please select a future date.', 'error');
            return false;
        }
        
        return true;
    }

    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Phone validation
    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        return phoneRegex.test(phone);
    }

    // Show booking status
    function showBookingStatus(message, type) {
        if (!bookingStatus) return;
        
        bookingStatus.textContent = message;
        bookingStatus.className = `form-status ${type}`;
        
        // Auto-hide success messages after 8 seconds
        if (type === 'success') {
            setTimeout(() => {
                bookingStatus.textContent = '';
                bookingStatus.className = 'form-status';
            }, 8000);
        }
    }

    // Simulate booking submission (replace with actual API call)
    async function submitBooking(data) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate 95% success rate
                if (Math.random() > 0.05) {
                    // Save booking to localStorage for admin to see
                    saveBookingToStorage(data);
                    
                    resolve({ 
                        success: true, 
                        bookingId: 'BK' + Date.now(),
                        message: 'Reservation confirmed successfully'
                    });
                } else {
                    reject(new Error('Network error'));
                }
            }, 2000);
        });
    }

    // Save booking to localStorage
    function saveBookingToStorage(bookingData) {
        const existingBookings = JSON.parse(localStorage.getItem('skylineBookings')) || [];
        const newBooking = {
            ...bookingData,
            id: 'BK' + Date.now(),
            timestamp: new Date().toISOString(),
            status: 'pending'
        };
        
        existingBookings.push(newBooking);
        localStorage.setItem('skylineBookings', JSON.stringify(existingBookings));
    }

    // Show admin notification on the page
    function showAdminNotification(bookingData) {
        // Create admin notification element
        const adminNotification = document.createElement('div');
        adminNotification.className = 'admin-notification';
        adminNotification.innerHTML = `
            <div class="admin-notification-content">
                <h4>🎉 New Table Booking!</h4>
                <div class="booking-details">
                    <p><strong>Name:</strong> ${bookingData.name}</p>
                    <p><strong>Date:</strong> ${formatDate(bookingData.date)}</p>
                    <p><strong>Time:</strong> ${formatTime(bookingData.time)}</p>
                    <p><strong>Guests:</strong> ${bookingData.guests}</p>
                    <p><strong>Phone:</strong> ${bookingData.phone}</p>
                    <p><strong>Email:</strong> ${bookingData.email}</p>
                    ${bookingData.notes ? `<p><strong>Special Requests:</strong> ${bookingData.notes}</p>` : ''}
                </div>
                <button class="close-notification" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        // Add to page
        document.body.appendChild(adminNotification);
        
        // Auto-remove after 30 seconds
        setTimeout(() => {
            if (adminNotification.parentElement) {
                adminNotification.remove();
            }
        }, 30000);
    }

    // Send admin alert (you can customize this)
    function sendAdminAlert(bookingData) {
        // Console notification
        console.log('%c🍽️ NEW TABLE BOOKING! 🍽️', 'color: #e74c3c; font-size: 18px; font-weight: bold;');
        console.log('%cBooking Details:', 'color: #f39c12; font-size: 14px; font-weight: bold;');
        console.log('Name:', bookingData.name);
        console.log('Date:', formatDate(bookingData.date));
        console.log('Time:', formatTime(bookingData.time));
        console.log('Guests:', bookingData.guests);
        console.log('Phone:', bookingData.phone);
        console.log('Email:', bookingData.email);
        if (bookingData.notes) {
            console.log('Special Requests:', bookingData.notes);
        }
        
        // Browser notification (if permitted)
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('New Table Booking! 🍽️', {
                body: `${bookingData.name} booked a table for ${formatDate(bookingData.date)} at ${formatTime(bookingData.time)}`,
                icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🍽️</text></svg>',
                tag: 'table-booking'
            });
        }
        
        // Request notification permission if not granted
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }

    // Format date for display
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Format time for display
    function formatTime(timeString) {
        const [hours, minutes] = timeString.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
        return `${displayHour}:${minutes} ${ampm}`;
    }

    // Add CSS for admin notification
    addAdminNotificationStyles();
});

// Add CSS styles for admin notification
function addAdminNotificationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .admin-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #27ae60, #2ecc71);
            color: white;
            padding: 20px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10000;
            max-width: 400px;
            animation: slideInRight 0.5s ease-out;
        }

        .admin-notification-content {
            position: relative;
        }

        .admin-notification h4 {
            margin: 0 0 15px 0;
            font-size: 1.2rem;
            color: white;
        }

        .booking-details {
            font-size: 0.9rem;
            line-height: 1.4;
        }

        .booking-details p {
            margin: 5px 0;
        }

        .close-notification {
            position: absolute;
            top: -10px;
            right: -10px;
            background: rgba(255,255,255,0.2);
            border: none;
            color: white;
            width: 25px;
            height: 25px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            transition: all 0.3s ease;
        }

        .close-notification:hover {
            background: rgba(255,255,255,0.3);
            transform: scale(1.1);
        }

        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @media (max-width: 768px) {
            .admin-notification {
                top: 10px;
                right: 10px;
                left: 10px;
                max-width: none;
            }
        }
    `;
    document.head.appendChild(style);
}
