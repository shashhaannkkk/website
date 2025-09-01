document.addEventListener('DOMContentLoaded', () => {
    // Initialize admin dashboard
    initializeDashboard();
    
    // Event listeners
    document.getElementById('refreshBtn').addEventListener('click', refreshData);
    document.getElementById('exportBtn').addEventListener('click', exportBookings);
    document.getElementById('clearBtn').addEventListener('click', clearAllBookings);
    document.getElementById('logoutBtn').addEventListener('click', logoutAdmin);
    document.getElementById('searchInput').addEventListener('input', filterBookings);
    document.getElementById('statusFilter').addEventListener('change', filterBookings);
    document.getElementById('notificationStatusFilter').addEventListener('change', filterCustomerNotifications);
    document.getElementById('markAllReadBtn').addEventListener('click', markAllNotificationsAsRead);
});

// Initialize dashboard
function initializeDashboard() {
    // Check authentication first
    if (!checkAdminAuthentication()) {
        return;
    }
    
    loadBookings();
    updateStats();
    loadCustomerNotifications();
}

        // Check admin authentication
        function checkAdminAuthentication() {
            const isAuthenticated = localStorage.getItem('skylineAdminAuthenticated') === 'true';
            const loginTime = localStorage.getItem('skylineAdminLoginTime');
            
            if (!isAuthenticated) {
                // Redirect to admin access page
                window.location.href = 'admin-access.html';
                return false;
            }
            
            // Check if login is expired (24 hours)
            if (loginTime) {
                const loginDate = new Date(loginTime);
                const now = new Date();
                const hoursSinceLogin = (now - loginDate) / (1000 * 60 * 60);
                
                if (hoursSinceLogin > 24) {
                    // Session expired
                    localStorage.removeItem('skylineAdminAuthenticated');
                    localStorage.removeItem('skylineAdminLoginTime');
                    alert('Your admin session has expired. Please log in again.');
                    window.location.href = 'admin-access.html';
                    return false;
                }
            }
            
            return true;
        }

        // Logout admin
        function logoutAdmin() {
            if (confirm('Are you sure you want to logout?')) {
                // Clear authentication
                localStorage.removeItem('skylineAdminAuthenticated');
                localStorage.removeItem('skylineAdminLoginTime');
                
                // Show logout message
                showAdminMessage('Logged out successfully!', 'success');
                
                // Redirect to admin access page after 2 seconds
                setTimeout(() => {
                    window.location.href = 'admin-access.html';
                }, 2000);
            }
        }

// Load bookings from localStorage (in real app, this would be from a database)
function loadBookings() {
    const bookings = JSON.parse(localStorage.getItem('skylineBookings')) || [];
    displayBookings(bookings);
}

// Display bookings in the table
function displayBookings(bookings) {
    const tableContainer = document.getElementById('bookingsTable');
    
    if (bookings.length === 0) {
        tableContainer.innerHTML = `
            <div class="no-bookings">
                <i class="fas fa-calendar-times"></i>
                <h3>No Bookings Found</h3>
                <p>No table reservations have been made yet.</p>
            </div>
        `;
        return;
    }

    // Sort bookings by date (newest first)
    const sortedBookings = bookings.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    const tableHTML = `
        <table class="bookings-table">
            <thead>
                <tr>
                    <th>Customer</th>
                    <th>Date & Time</th>
                    <th>Guests</th>
                    <th>Contact</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${sortedBookings.map(booking => `
                    <tr data-booking-id="${booking.id}">
                        <td>
                            <div class="customer-info">
                                <strong>${booking.name}</strong>
                                ${booking.notes ? `<br><small>${booking.notes}</small>` : ''}
                            </div>
                        </td>
                        <td>
                            <div class="datetime-info">
                                <strong>${formatDate(booking.date)}</strong><br>
                                <small>${formatTime(booking.time)}</small>
                            </div>
                        </td>
                        <td>
                            <span class="guest-count">${booking.guests} ${booking.guests === '1' ? 'Person' : 'Persons'}</span>
                        </td>
                        <td>
                            <div class="contact-info">
                                <div><i class="fas fa-phone"></i> ${booking.phone}</div>
                                <div><i class="fas fa-envelope"></i> ${booking.email}</div>
                            </div>
                        </td>
                        <td>
                            <span class="status-badge ${booking.status || 'pending'}">${booking.status || 'Pending'}</span>
                        </td>
                        <td>
                            <div class="action-buttons">
                                <button onclick="updateBookingStatus('${booking.id}', 'confirmed')" class="btn-confirm" title="Confirm">
                                    <i class="fas fa-check"></i>
                                </button>
                                <button onclick="updateBookingStatus('${booking.id}', 'cancelled')" class="btn-cancel" title="Cancel">
                                    <i class="fas fa-times"></i>
                                </button>
                                <button onclick="deleteBooking('${booking.id}')" class="btn-delete" title="Delete">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    tableContainer.innerHTML = tableHTML;
}

// Update booking status
function updateBookingStatus(bookingId, status) {
    const bookings = JSON.parse(localStorage.getItem('skylineBookings')) || [];
    const bookingIndex = bookings.findIndex(b => b.id === bookingId);
    
    if (bookingIndex !== -1) {
        const oldStatus = bookings[bookingIndex].status;
        bookings[bookingIndex].status = status;
        localStorage.setItem('skylineBookings', JSON.stringify(bookings));
        
        // Show success message
        showAdminMessage(`Booking ${status} successfully!`, 'success');
        
        // Send customer notification if status changed to confirmed
        if (status === 'confirmed' && oldStatus !== 'confirmed') {
            sendCustomerNotification(bookings[bookingIndex]);
        }
        
        // Refresh display
        loadBookings();
        updateStats();
    }
}

        // Send customer notification
        async function sendCustomerNotification(booking) {
            try {
                // Show admin message that notifications are being sent
                showAdminMessage(`Sending notifications to ${booking.name}...`, 'info');
                
                // Send comprehensive notifications (SMS + Email + Browser)
                const notificationResults = await notificationService.sendComprehensiveNotification(
                    booking, 
                    'booking_confirmed'
                );
                
                // Store customer notification in localStorage
                const customerNotifications = JSON.parse(localStorage.getItem('skylineCustomerNotifications')) || [];
                const notification = {
                    id: 'CN' + Date.now(),
                    bookingId: booking.id,
                    customerName: booking.name,
                    customerEmail: booking.email,
                    customerPhone: booking.phone,
                    date: booking.date,
                    time: booking.time,
                    guests: booking.guests,
                    status: 'unread',
                    timestamp: new Date().toISOString(),
                    message: `Your table reservation for ${formatDate(booking.date)} at ${formatTime(booking.time)} has been confirmed! We look forward to serving you.`,
                    notificationResults: notificationResults
                };
                
                customerNotifications.push(notification);
                localStorage.setItem('skylineCustomerNotifications', JSON.stringify(customerNotifications));
                
                // Show comprehensive results to admin
                let resultMessage = `Notifications sent to ${booking.name}! `;
                if (notificationResults.sms.success) resultMessage += '📱 SMS ✓ ';
                if (notificationResults.email.success) resultMessage += '📧 Email ✓ ';
                if (notificationResults.browser.success) resultMessage += '🔔 Browser ✓ ';
                
                showAdminMessage(resultMessage, 'success');
                
                // Log to console
                console.log('%c📧 Customer Notifications Sent! 📧', 'color: #27ae60; font-size: 16px; font-weight: bold;');
                console.log('Customer:', booking.name);
                console.log('Results:', notificationResults);
                
            } catch (error) {
                console.error('❌ Customer notification failed:', error);
                showAdminMessage(`Failed to send notifications to ${booking.name}`, 'error');
            }
        }

// Delete booking
function deleteBooking(bookingId) {
    if (confirm('Are you sure you want to delete this booking? This action cannot be undone.')) {
        const bookings = JSON.parse(localStorage.getItem('skylineBookings')) || [];
        const filteredBookings = bookings.filter(b => b.id !== bookingId);
        localStorage.setItem('skylineBookings', JSON.stringify(filteredBookings));
        
        showAdminMessage('Booking deleted successfully!', 'success');
        loadBookings();
        updateStats();
    }
}

// Filter bookings
function filterBookings() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const statusFilter = document.getElementById('statusFilter').value;
    const allBookings = JSON.parse(localStorage.getItem('skylineBookings')) || [];
    
    let filteredBookings = allBookings;
    
    // Filter by search term
    if (searchTerm) {
        filteredBookings = filteredBookings.filter(booking => 
            booking.name.toLowerCase().includes(searchTerm) ||
            booking.email.toLowerCase().includes(searchTerm) ||
            booking.phone.includes(searchTerm)
        );
    }
    
    // Filter by status
    if (statusFilter) {
        filteredBookings = filteredBookings.filter(booking => 
            (booking.status || 'pending') === statusFilter
        );
    }
    
    displayBookings(filteredBookings);
}

// Update dashboard statistics
function updateStats() {
    const bookings = JSON.parse(localStorage.getItem('skylineBookings')) || [];
    const today = new Date().toDateString();
    
    const totalBookings = bookings.length;
    const totalGuests = bookings.reduce((sum, booking) => sum + parseInt(booking.guests), 0);
    const todayBookings = bookings.filter(booking => 
        new Date(booking.date).toDateString() === today
    ).length;
    const pendingBookings = bookings.filter(booking => 
        !booking.status || booking.status === 'pending'
    ).length;
    
    document.getElementById('totalBookings').textContent = totalBookings;
    document.getElementById('totalGuests').textContent = totalGuests;
    document.getElementById('todayBookings').textContent = todayBookings;
    document.getElementById('pendingBookings').textContent = pendingBookings;

    // Update notification statistics
    updateNotificationStats();
}

// Update notification statistics
function updateNotificationStats() {
    try {
        const stats = notificationService.getNotificationStats();
        
        if (document.getElementById('totalNotifications')) {
            document.getElementById('totalNotifications').textContent = stats.totalNotifications;
        }
        if (document.getElementById('smsNotifications')) {
            document.getElementById('smsNotifications').textContent = stats.successfulNotifications;
        }
        if (document.getElementById('emailNotifications')) {
            document.getElementById('emailNotifications').textContent = stats.successfulNotifications;
        }
        if (document.getElementById('browserNotifications')) {
            document.getElementById('browserNotifications').textContent = stats.successfulNotifications;
        }
        
    } catch (error) {
        console.error('Error updating notification stats:', error);
    }
}

// Refresh data
function refreshData() {
    const refreshBtn = document.getElementById('refreshBtn');
    refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Refreshing...';
    refreshBtn.disabled = true;
    
    setTimeout(() => {
        loadBookings();
        updateStats();
        refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Refresh Data';
        refreshBtn.disabled = false;
        showAdminMessage('Data refreshed successfully!', 'success');
    }, 1000);
}

// Export bookings to CSV
function exportBookings() {
    const bookings = JSON.parse(localStorage.getItem('skylineBookings')) || [];
    
    if (bookings.length === 0) {
        showAdminMessage('No bookings to export!', 'error');
        return;
    }
    
    // Create CSV content
    const csvContent = [
        ['Name', 'Email', 'Phone', 'Date', 'Time', 'Guests', 'Notes', 'Status'],
        ...bookings.map(booking => [
            booking.name,
            booking.email,
            booking.phone,
            formatDate(booking.date),
            formatTime(booking.time),
            booking.guests,
            booking.notes || '',
            booking.status || 'pending'
        ])
    ].map(row => row.map(field => `"${field}"`).join(',')).join('\n');
    
    // Download CSV file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skyline-bookings-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    showAdminMessage('Bookings exported successfully!', 'success');
}

// Clear all bookings
function clearAllBookings() {
    if (confirm('Are you sure you want to clear ALL bookings? This action cannot be undone!')) {
        localStorage.removeItem('skylineBookings');
        loadBookings();
        updateStats();
        showAdminMessage('All bookings cleared successfully!', 'success');
    }
}

// Show admin message
function showAdminMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `admin-message ${type}`;
    messageDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" class="close-message">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(messageDiv);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentElement) {
            messageDiv.remove();
        }
    }, 5000);
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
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

// Add CSS styles for admin dashboard
addAdminDashboardStyles();
addAdminMessageStyles();

function addAdminDashboardStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .admin-header {
            min-height: 50vh;
        }
        
        .admin-intro {
            text-align: center;
            max-width: 600px;
            margin: 0 auto 2rem;
            color: #666;
        }
        
        .dashboard-stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1.5rem;
            margin-bottom: 3rem;
        }
        
        .stat-card {
            background: white;
            padding: 2rem;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow);
            text-align: center;
            transition: var(--transition);
        }
        
        .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 30px rgba(0,0,0,0.15);
        }
        
        .stat-card i {
            font-size: 3rem;
            color: var(--secondary);
            margin-bottom: 1rem;
        }
        
        .stat-card h3 {
            font-size: 2.5rem;
            color: var(--primary);
            margin-bottom: 0.5rem;
        }
        
        .stat-card p {
            color: #666;
            font-weight: 500;
        }
        
        .admin-controls {
            display: flex;
            gap: 1rem;
            margin-bottom: 2rem;
            flex-wrap: wrap;
            justify-content: center;
        }
        
        .cta-button.secondary {
            background-color: var(--accent);
        }
        
        .cta-button.secondary:hover {
            background-color: #e67e22;
        }
        
        .cta-button.danger {
            background-color: #e74c3c;
        }
        
        .cta-button.danger:hover {
            background-color: #c0392b;
        }
        
        .bookings-table-container h3 {
            margin-bottom: 1rem;
            color: var(--primary);
        }
        
        .table-filters {
            display: flex;
            gap: 1rem;
            margin-bottom: 1.5rem;
            flex-wrap: wrap;
        }
        
        .search-input, .status-filter {
            padding: 0.75rem;
            border: 1px solid #ccc;
            border-radius: 8px;
            font-size: 1rem;
            min-width: 200px;
        }
        
        .bookings-table {
            width: 100%;
            border-collapse: collapse;
            background: white;
            border-radius: var(--border-radius);
            overflow: hidden;
            box-shadow: var(--shadow);
        }
        
        .bookings-table th,
        .bookings-table td {
            padding: 1rem;
            text-align: left;
            border-bottom: 1px solid #eee;
        }
        
        .bookings-table th {
            background-color: var(--primary);
            color: white;
            font-weight: 600;
        }
        
        .bookings-table tr:hover {
            background-color: #f8f9fa;
        }
        
        .status-badge {
            padding: 0.25rem 0.75rem;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            text-transform: uppercase;
        }
        
        .status-badge.pending {
            background-color: #fff3cd;
            color: #856404;
        }
        
        .status-badge.confirmed {
            background-color: #d4edda;
            color: #155724;
        }
        
        .status-badge.cancelled {
            background-color: #f8d7da;
            color: #721c24;
        }
        
        .action-buttons {
            display: flex;
            gap: 0.5rem;
        }
        
        .action-buttons button {
            width: 35px;
            height: 35px;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: var(--transition);
            color: white;
        }
        
        .btn-confirm {
            background-color: #28a745;
        }
        
        .btn-confirm:hover {
            background-color: #218838;
        }
        
        .btn-cancel {
            background-color: #ffc107;
        }
        
        .btn-cancel:hover {
            background-color: #e0a800;
        }
        
        .btn-delete {
            background-color: #dc3545;
        }
        
        .btn-delete:hover {
            background-color: #c82333;
        }
        
        .no-bookings {
            text-align: center;
            padding: 3rem;
            color: #666;
        }
        
        .no-bookings i {
            font-size: 4rem;
            color: #ccc;
            margin-bottom: 1rem;
        }
        
        .customer-info, .datetime-info, .contact-info {
            line-height: 1.4;
        }
        
        .contact-info div {
            margin-bottom: 0.25rem;
        }
        
        .contact-info i {
            margin-right: 0.5rem;
            color: var(--secondary);
        }
        
        @media (max-width: 768px) {
            .dashboard-stats {
                grid-template-columns: repeat(2, 1fr);
                gap: 1rem;
            }
            
            .stat-card {
                padding: 1.5rem;
            }
            
            .stat-card i {
                font-size: 2rem;
            }
            
            .stat-card h3 {
                font-size: 2rem;
            }
            
            .admin-controls {
                flex-direction: column;
                align-items: center;
            }
            
            .table-filters {
                flex-direction: column;
            }
            
            .search-input, .status-filter {
                min-width: auto;
            }
            
            .bookings-table {
                font-size: 0.9rem;
            }
            
            .bookings-table th,
            .bookings-table td {
                padding: 0.75rem 0.5rem;
            }
            
            .action-buttons {
                flex-direction: column;
                gap: 0.25rem;
            }
        }
    `;
    document.head.appendChild(style);
}

function addAdminMessageStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .admin-message {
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
        
        .admin-message.success {
            border-left: 4px solid #28a745;
        }
        
        .admin-message.error {
            border-left: 4px solid #dc3545;
        }
        
        .admin-message i {
            font-size: 1.2rem;
        }
        
        .admin-message.success i {
            color: #28a745;
        }
        
        .admin-message.error i {
            color: #dc3545;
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
            .admin-message {
                top: 10px;
                right: 10px;
                left: 10px;
                max-width: none;
            }
        }
        
        /* Customer Notifications Styles */
        .customer-notifications-container {
            margin-top: 3rem;
        }
        
        .notification-filters {
            display: flex;
            gap: 1rem;
            margin-bottom: 1.5rem;
            flex-wrap: wrap;
            align-items: center;
        }
        
        .cta-button.small {
            padding: 0.5rem 1rem;
            font-size: 0.9rem;
        }
        
        .notification-item {
            background: white;
            border-radius: var(--border-radius);
            padding: 1.5rem;
            margin-bottom: 1rem;
            box-shadow: var(--shadow);
            border-left: 4px solid #ccc;
            transition: var(--transition);
        }
        
        .notification-item.unread {
            border-left-color: var(--secondary);
            background-color: #f8f9fa;
        }
        
        .notification-item.read {
            border-left-color: #6c757d;
            opacity: 0.8;
        }
        
        .notification-item:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        }
        
        .notification-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }
        
        .notification-info h4 {
            margin: 0;
            color: var(--primary);
            font-size: 1.1rem;
        }
        
        .notification-time {
            color: #666;
            font-size: 0.9rem;
        }
        
        .notification-content {
            margin-bottom: 1rem;
        }
        
        .notification-message {
            font-weight: 500;
            color: var(--dark);
            margin-bottom: 1rem;
            line-height: 1.5;
        }
        
        .notification-details, .notification-contact {
            display: flex;
            gap: 1.5rem;
            flex-wrap: wrap;
            margin-bottom: 0.5rem;
        }
        
        .notification-details span, .notification-contact span {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: #666;
            font-size: 0.9rem;
        }
        
        .notification-details i, .notification-contact i {
            color: var(--secondary);
            width: 16px;
        }
        
        .notification-actions {
            display: flex;
            gap: 0.5rem;
            justify-content: flex-end;
        }
        
        .btn-mark-read {
            background-color: #28a745;
            color: white;
            border: none;
            padding: 0.5rem;
            border-radius: 50%;
            width: 35px;
            height: 35px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: var(--transition);
        }
        
        .btn-mark-read:hover {
            background-color: #218838;
            transform: scale(1.1);
        }
        
        .no-notifications {
            text-align: center;
            padding: 3rem;
            color: #666;
        }
        
        .no-notifications i {
            font-size: 4rem;
            color: #ccc;
            margin-bottom: 1rem;
        }
        
        @media (max-width: 768px) {
            .notification-filters {
                flex-direction: column;
                align-items: stretch;
            }
            
            .notification-details, .notification-contact {
                flex-direction: column;
                gap: 0.5rem;
            }
            
            .notification-item {
                padding: 1rem;
            }
        }
    `;
    document.head.appendChild(style);
}

// Customer Notification Functions
function loadCustomerNotifications() {
    const notifications = JSON.parse(localStorage.getItem('skylineCustomerNotifications')) || [];
    displayCustomerNotifications(notifications);
}

function displayCustomerNotifications(notifications) {
    const container = document.getElementById('customerNotifications');
    
    if (notifications.length === 0) {
        container.innerHTML = `
            <div class="no-notifications">
                <i class="fas fa-bell-slash"></i>
                <h3>No Customer Notifications</h3>
                <p>No notifications have been sent yet.</p>
            </div>
        `;
        return;
    }

    // Sort notifications by timestamp (newest first)
    const sortedNotifications = notifications.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    const notificationsHTML = sortedNotifications.map(notification => `
        <div class="notification-item ${notification.status}" data-notification-id="${notification.id}">
            <div class="notification-header">
                <div class="notification-info">
                    <h4>${notification.customerName}</h4>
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
                <div class="notification-contact">
                    <span><i class="fas fa-envelope"></i> ${notification.customerEmail}</span>
                    <span><i class="fas fa-phone"></i> ${notification.customerPhone}</span>
                </div>
            </div>
            <div class="notification-actions">
                ${notification.status === 'unread' ? 
                    `<button onclick="markNotificationAsRead('${notification.id}')" class="btn-mark-read" title="Mark as Read">
                        <i class="fas fa-check"></i>
                    </button>` : ''
                }
                <button onclick="deleteCustomerNotification('${notification.id}')" class="btn-delete" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = notificationsHTML;
}

function filterCustomerNotifications() {
    const statusFilter = document.getElementById('notificationStatusFilter').value;
    const allNotifications = JSON.parse(localStorage.getItem('skylineCustomerNotifications')) || [];
    
    let filteredNotifications = allNotifications;
    
    if (statusFilter) {
        filteredNotifications = allNotifications.filter(notification => 
            notification.status === statusFilter
        );
    }
    
    displayCustomerNotifications(filteredNotifications);
}

function markNotificationAsRead(notificationId) {
    const notifications = JSON.parse(localStorage.getItem('skylineCustomerNotifications')) || [];
    const notificationIndex = notifications.findIndex(n => n.id === notificationId);
    
    if (notificationIndex !== -1) {
        notifications[notificationIndex].status = 'read';
        localStorage.setItem('skylineCustomerNotifications', JSON.stringify(notifications));
        loadCustomerNotifications();
        showAdminMessage('Notification marked as read!', 'success');
    }
}

function markAllNotificationsAsRead() {
    const notifications = JSON.parse(localStorage.getItem('skylineCustomerNotifications')) || [];
    
    if (notifications.length === 0) {
        showAdminMessage('No notifications to mark as read!', 'error');
        return;
    }
    
    notifications.forEach(notification => {
        notification.status = 'read';
    });
    
    localStorage.setItem('skylineCustomerNotifications', JSON.stringify(notifications));
    loadCustomerNotifications();
    showAdminMessage('All notifications marked as read!', 'success');
}

function deleteCustomerNotification(notificationId) {
    if (confirm('Are you sure you want to delete this notification? This action cannot be undone.')) {
        const notifications = JSON.parse(localStorage.getItem('skylineCustomerNotifications')) || [];
        const filteredNotifications = notifications.filter(n => n.id !== notificationId);
        localStorage.setItem('skylineCustomerNotifications', JSON.stringify(filteredNotifications));
        
        showAdminMessage('Notification deleted successfully!', 'success');
        loadCustomerNotifications();
    }
}

function formatNotificationTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`;
    return date.toLocaleDateString();
}

// EmailJS Configuration Functions
function initializeEmailJSConfig() {
    // Load existing configuration
    const config = notificationService.getEmailJSConfig();
    if (config.serviceId) {
        document.getElementById('emailjsServiceId').value = config.serviceId;
        document.getElementById('emailjsTemplateId').value = config.templateId;
        document.getElementById('emailjsUserId').value = config.userId;
    }

    // Add event listeners
    document.getElementById('saveEmailJSConfigBtn').addEventListener('click', saveEmailJSConfig);
    document.getElementById('testEmailJSConfigBtn').addEventListener('click', testEmailJSConfig);
    document.getElementById('loadEmailJSConfigBtn').addEventListener('click', loadEmailJSConfig);
}

function saveEmailJSConfig() {
    const serviceId = document.getElementById('emailjsServiceId').value.trim();
    const templateId = document.getElementById('emailjsTemplateId').value.trim();
    const userId = document.getElementById('emailjsUserId').value.trim();

    if (!serviceId || !templateId || !userId) {
        showConfigStatus('Please fill in all EmailJS configuration fields.', 'error');
        return;
    }

    const config = { serviceId, templateId, userId };
    notificationService.saveEmailJSConfig(config);
    
    showConfigStatus('EmailJS configuration saved successfully! Real emails will now be sent.', 'success');
    showAdminMessage('EmailJS configuration saved! Customers will receive real emails.', 'success');
}

function testEmailJSConfig() {
    const config = notificationService.getEmailJSConfig();
    if (!config.useRealEmail || !config.serviceId) {
        showConfigStatus('Please save EmailJS configuration first.', 'error');
        return;
    }

    showConfigStatus('Sending test email...', 'info');
    
    notificationService.testEmailJSConfig().then(result => {
        if (result.success) {
            showConfigStatus('Test email sent successfully! EmailJS is working correctly.', 'success');
        } else {
            showConfigStatus(`Test email failed: ${result.error}`, 'error');
        }
    });
}

function loadEmailJSConfig() {
    const config = notificationService.getEmailJSConfig();
    if (config.useRealEmail && config.serviceId) {
        document.getElementById('emailjsServiceId').value = config.serviceId;
        document.getElementById('emailjsTemplateId').value = config.templateId;
        document.getElementById('emailjsUserId').value = config.userId;
        showConfigStatus('EmailJS configuration loaded from storage.', 'info');
    } else {
        showConfigStatus('No saved EmailJS configuration found.', 'info');
    }
}

function showConfigStatus(message, type) {
    const statusElement = document.getElementById('emailjsConfigStatus');
    statusElement.textContent = message;
    statusElement.className = `config-status ${type}`;
    
    // Clear status after 5 seconds
    setTimeout(() => {
        statusElement.textContent = '';
        statusElement.className = 'config-status';
    }, 5000);
}

// Initialize EmailJS configuration when dashboard loads
document.addEventListener('DOMContentLoaded', () => {
    if (checkAdminAuthentication()) {
        initializeDashboard();
        initializeEmailJSConfig();
    }
});
