document.addEventListener('DOMContentLoaded', () => {
    // Initialize customer dashboard
    initializeCustomerDashboard();
    
    // Event listeners
    document.getElementById('searchBtn').addEventListener('click', searchBookings);
    document.getElementById('customerSearchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchBookings();
        }
    });
});

// Initialize customer dashboard
function initializeCustomerDashboard() {
    // Check if there are any customer notifications
    checkForCustomerNotifications();
}

// Search for customer bookings
function searchBookings() {
    const searchTerm = document.getElementById('customerSearchInput').value.trim();
    
    if (!searchTerm) {
        showCustomerMessage('Please enter your name or email to search for bookings.', 'error');
        return;
    }
    
    const bookings = JSON.parse(localStorage.getItem('skylineBookings')) || [];
    const customerBookings = bookings.filter(booking => 
        booking.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    if (customerBookings.length > 0) {
        displayCustomerBookings(customerBookings);
        // Also check for notifications for this customer
        displayCustomerNotifications(customerBookings[0].email);
    } else {
        displayNoBookingsFound();
    }
}

// Display customer bookings
function displayCustomerBookings(bookings) {
    const container = document.getElementById('myBookings');
    
    // Sort bookings by date (newest first)
    const sortedBookings = bookings.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    const bookingsHTML = sortedBookings.map(booking => `
        <div class="customer-booking-item ${booking.status || 'pending'}">
            <div class="booking-header">
                <div class="booking-info">
                    <h4>Reservation for ${formatDate(booking.date)}</h4>
                    <span class="booking-time">${formatTime(booking.time)}</span>
                </div>
                <div class="booking-status">
                    <span class="status-badge ${booking.status || 'pending'}">${booking.status || 'Pending'}</span>
                </div>
            </div>
            <div class="booking-content">
                <div class="booking-details">
                    <span><i class="fas fa-users"></i> ${booking.guests} ${booking.guests === '1' ? 'Person' : 'Persons'}</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(booking.date)}</span>
                    <span><i class="fas fa-clock"></i> ${formatTime(booking.time)}</span>
                </div>
                ${booking.notes ? `<p class="booking-notes"><strong>Special Requests:</strong> ${booking.notes}</p>` : ''}
                <div class="booking-contact">
                    <span><i class="fas fa-user"></i> ${booking.name}</span>
                    <span><i class="fas fa-envelope"></i> ${booking.email}</span>
                    <span><i class="fas fa-phone"></i> ${booking.phone}</span>
                </div>
            </div>
            <div class="booking-actions">
                ${booking.status === 'confirmed' ? 
                    '<span class="confirmed-message"><i class="fas fa-check-circle"></i> Your table is confirmed! We look forward to serving you.</span>' :
                    booking.status === 'cancelled' ?
                    '<span class="cancelled-message"><i class="fas fa-times-circle"></i> This reservation has been cancelled.</span>' :
                    '<span class="pending-message"><i class="fas fa-clock"></i> Your reservation is being reviewed. We\'ll confirm soon!</span>'
                }
            </div>
        </div>
    `).join('');
    
    container.innerHTML = bookingsHTML;
}

// Display no bookings found
function displayNoBookingsFound() {
    const container = document.getElementById('myBookings');
    container.innerHTML = `
        <div class="no-bookings-found">
            <i class="fas fa-search"></i>
            <h3>No Bookings Found</h3>
            <p>We couldn't find any reservations matching "${document.getElementById('customerSearchInput').value}".</p>
            <p>Please check your spelling or <a href="booking.html">book a new table</a>.</p>
        </div>
    `;
}

// Check for customer notifications
function checkForCustomerNotifications() {
    const notifications = JSON.parse(localStorage.getItem('skylineCustomerNotifications')) || [];
    if (notifications.length > 0) {
        // Show a general notification that there are notifications available
        showCustomerMessage('You have notifications from Skyline! Search for your bookings to view them.', 'info');
    }
}

// Display customer notifications
function displayCustomerNotifications(customerEmail) {
    const notifications = JSON.parse(localStorage.getItem('skylineCustomerNotifications')) || [];
    const customerNotifications = notifications.filter(notification => 
        notification.customerEmail.toLowerCase() === customerEmail.toLowerCase()
    );
    
    const container = document.getElementById('customerNotifications');
    
    if (customerNotifications.length === 0) {
        container.innerHTML = `
            <div class="no-notifications">
                <i class="fas fa-bell-slash"></i>
                <h3>No Notifications Yet</h3>
                <p>We'll send you notifications about your booking status here.</p>
            </div>
        `;
        return;
    }
    
    // Sort notifications by timestamp (newest first)
    const sortedNotifications = customerNotifications.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    const notificationsHTML = sortedNotifications.map(notification => `
        <div class="customer-notification-item ${notification.status}">
            <div class="notification-header">
                <div class="notification-info">
                    <h4>Booking Update</h4>
                    <span class="notification-time">${formatNotificationTime(notification.timestamp)}</span>
                </div>
                <div class="notification-status">
                    <span class="status-badge ${notification.status}">${notification.status}</span>
                </div>
            </div>
            <div class="notification-content">
                <p class="notification-message">${notification.message}</p>
                <div class="notification-details">
                    <span><i class="fas fa-calendar"></i> ${formatDate(notification.date)}</span>
                    <span><i class="fas fa-clock"></i> ${formatTime(notification.time)}</span>
                    <span><i class="fas fa-users"></i> ${notification.guests} ${notification.guests === '1' ? 'Person' : 'Persons'}</span>
                </div>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = notificationsHTML;
}

// Show customer message
function showCustomerMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `customer-message ${type}`;
    messageDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" class="close-message">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(messageDiv);
    
    // Auto-remove after 8 seconds
    setTimeout(() => {
        if (messageDiv.parentElement) {
            messageDiv.remove();
        }
    }, 8000);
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

// Format notification time
function formatNotificationTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`;
    return date.toLocaleDateString();
}

// Add CSS styles for customer dashboard
addCustomerDashboardStyles();

function addCustomerDashboardStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .customer-header {
            min-height: 50vh;
        }
        
        .customer-intro {
            text-align: center;
            max-width: 600px;
            margin: 0 auto 2rem;
            color: #666;
        }
        
        .customer-search {
            display: flex;
            gap: 1rem;
            margin-bottom: 2rem;
            justify-content: center;
            flex-wrap: wrap;
        }
        
        .customer-search .search-input {
            min-width: 300px;
            padding: 0.75rem;
            border: 1px solid #ccc;
            border-radius: 8px;
            font-size: 1rem;
        }
        
        .my-bookings-container, .customer-notifications-container {
            margin-bottom: 3rem;
        }
        
        .my-bookings-container h3, .customer-notifications-container h3 {
            margin-bottom: 1rem;
            color: var(--primary);
        }
        
        .customer-booking-item {
            background: white;
            border-radius: var(--border-radius);
            padding: 1.5rem;
            margin-bottom: 1rem;
            box-shadow: var(--shadow);
            border-left: 4px solid #ccc;
            transition: var(--transition);
        }
        
        .customer-booking-item.pending {
            border-left-color: #ffc107;
        }
        
        .customer-booking-item.confirmed {
            border-left-color: #28a745;
        }
        
        .customer-booking-item.cancelled {
            border-left-color: #dc3545;
        }
        
        .customer-booking-item:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        }
        
        .booking-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }
        
        .booking-info h4 {
            margin: 0;
            color: var(--primary);
            font-size: 1.1rem;
        }
        
        .booking-time {
            color: #666;
            font-size: 0.9rem;
        }
        
        .booking-content {
            margin-bottom: 1rem;
        }
        
        .booking-details, .booking-contact {
            display: flex;
            gap: 1.5rem;
            flex-wrap: wrap;
            margin-bottom: 0.5rem;
        }
        
        .booking-details span, .booking-contact span {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: #666;
            font-size: 0.9rem;
        }
        
        .booking-details i, .booking-contact i {
            color: var(--secondary);
            width: 16px;
        }
        
        .booking-notes {
            background-color: #f8f9fa;
            padding: 0.75rem;
            border-radius: 6px;
            margin: 1rem 0;
            border-left: 3px solid var(--accent);
        }
        
        .booking-actions {
            text-align: center;
            padding-top: 1rem;
            border-top: 1px solid #eee;
        }
        
        .confirmed-message {
            color: #28a745;
            font-weight: 600;
        }
        
        .cancelled-message {
            color: #dc3545;
            font-weight: 600;
        }
        
        .pending-message {
            color: #ffc107;
            font-weight: 600;
        }
        
        .no-bookings-found {
            text-align: center;
            padding: 3rem;
            color: #666;
        }
        
        .no-bookings-found i {
            font-size: 4rem;
            color: #ccc;
            margin-bottom: 1rem;
        }
        
        .no-bookings-found a {
            color: var(--secondary);
            text-decoration: none;
            font-weight: 600;
        }
        
        .no-bookings-found a:hover {
            color: var(--accent);
        }
        
        .customer-notification-item {
            background: white;
            border-radius: var(--border-radius);
            padding: 1.5rem;
            margin-bottom: 1rem;
            box-shadow: var(--shadow);
            border-left: 4px solid #ccc;
            transition: var(--transition);
        }
        
        .customer-notification-item.unread {
            border-left-color: var(--secondary);
            background-color: #f8f9fa;
        }
        
        .customer-notification-item.read {
            border-left-color: #6c757d;
            opacity: 0.8;
        }
        
        .customer-notification-item:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        }
        
        .customer-message {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            color: #333;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            max-width: 400px;
            display: flex;
            align-items: center;
            gap: 0.75rem;
            animation: slideInRight 0.3s ease-out;
        }
        
        .customer-message.success {
            border-left: 4px solid #28a745;
        }
        
        .customer-message.error {
            border-left: 4px solid #dc3545;
        }
        
        .customer-message.info {
            border-left: 4px solid #17a2b8;
        }
        
        .customer-message i {
            font-size: 1.2rem;
        }
        
        .customer-message.success i {
            color: #28a745;
        }
        
        .customer-message.error i {
            color: #dc3545;
        }
        
        .customer-message.info i {
            color: #17a2b8;
        }
        
        .close-message {
            background: none;
            border: none;
            color: #666;
            cursor: pointer;
            padding: 0.25rem;
            margin-left: auto;
        }
        
        .close-message:hover {
            color: #333;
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
            .customer-search {
                flex-direction: column;
                align-items: stretch;
            }
            
            .customer-search .search-input {
                min-width: auto;
            }
            
            .booking-details, .booking-contact {
                flex-direction: column;
                gap: 0.5rem;
            }
            
            .customer-booking-item, .customer-notification-item {
                padding: 1rem;
            }
            
            .customer-message {
                top: 10px;
                right: 10px;
                left: 10px;
                max-width: none;
            }
        }
    `;
    document.head.appendChild(style);
}

