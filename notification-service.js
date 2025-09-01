// Notification Service for Skyline Cafe & Restaurant
// Handles SMS and Email notifications for customers

class NotificationService {
    constructor() {
        this.twilioAccountSid = null;
        this.twilioAuthToken = null;
        this.twilioPhoneNumber = null;
        this.emailService = null;
        this.isConfigured = false;
        this.useRealEmail = false; // Toggle between real and simulated email
        this.emailjsConfig = {
            serviceId: null,
            templateId: null,
            userId: null
        };
        this.initializeService();
    }

    // Initialize the notification service
    initializeService() {
        // Check if we have the necessary configuration
        this.checkConfiguration();
        
        // Request notification permissions
        this.requestNotificationPermissions();
        
        // Load EmailJS configuration
        this.loadEmailJSConfig();
    }

    // Load EmailJS configuration from localStorage
    loadEmailJSConfig() {
        const config = localStorage.getItem('skylineEmailJSConfig');
        if (config) {
            this.emailjsConfig = JSON.parse(config);
            this.useRealEmail = true;
            console.log('📧 EmailJS configuration loaded');
        }
    }

    // Save EmailJS configuration
    saveEmailJSConfig(config) {
        this.emailjsConfig = config;
        this.useRealEmail = true;
        localStorage.setItem('skylineEmailJSConfig', JSON.stringify(config));
        console.log('📧 EmailJS configuration saved');
    }

    // Get current EmailJS configuration
    getEmailJSConfig() {
        return {
            ...this.emailjsConfig,
            useRealEmail: this.useRealEmail
        };
    }

    // Test EmailJS configuration
    async testEmailJSConfig() {
        if (!this.useRealEmail || !this.emailjsConfig.serviceId) {
            return { success: false, error: 'EmailJS not configured' };
        }

        try {
            const testResult = await this.sendRealEmail(
                'test@example.com',
                'Test Email - Skyline Cafe',
                'This is a test email to verify EmailJS configuration.'
            );
            return testResult;
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // Check if notification service is properly configured
    checkConfiguration() {
        // For demo purposes, we'll simulate the service
        // In production, you would check for actual API keys
        this.isConfigured = true;
        console.log('🔔 Notification Service initialized');
    }

    // Request browser notification permissions
    requestNotificationPermissions() {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    console.log('✅ Browser notifications enabled');
                }
            });
        }
    }

    // Send SMS notification via Twilio (simulated)
    async sendSMS(phoneNumber, message) {
        try {
            if (!this.isConfigured) {
                throw new Error('Notification service not configured');
            }

            // Simulate SMS sending (replace with actual Twilio API call)
            const smsResult = await this.simulateSMSSending(phoneNumber, message);
            
            if (smsResult.success) {
                console.log('📱 SMS sent successfully to:', phoneNumber);
                this.logNotification('sms', phoneNumber, message, 'success');
                return { success: true, message: 'SMS sent successfully' };
            } else {
                throw new Error(smsResult.error);
            }
        } catch (error) {
            console.error('❌ SMS sending failed:', error);
            this.logNotification('sms', phoneNumber, message, 'error', error.message);
            return { success: false, error: error.message };
        }
    }

    // Send Email notification (real or simulated)
    async sendEmail(email, subject, message) {
        try {
            if (!this.isConfigured) {
                throw new Error('Notification service not configured');
            }

            let emailResult;
            
            if (this.useRealEmail && this.emailjsConfig.serviceId) {
                // Send real email via EmailJS
                emailResult = await this.sendRealEmail(email, subject, message);
            } else {
                // Simulate email sending
                emailResult = await this.simulateEmailSending(email, subject, message);
            }
            
            if (emailResult.success) {
                console.log('📧 Email sent successfully to:', email);
                this.logNotification('email', email, message, 'success');
                return { success: true, message: 'Email sent successfully' };
            } else {
                throw new Error(emailResult.error);
            }
        } catch (error) {
            console.error('❌ Email sending failed:', error);
            this.logNotification('email', email, message, 'error', error.message);
            return { success: false, error: error.message };
        }
    }

    // Send real email via EmailJS
    async sendRealEmail(email, subject, message) {
        return new Promise((resolve) => {
            // Check if EmailJS is loaded
            if (typeof emailjs === 'undefined') {
                resolve({ 
                    success: false, 
                    error: 'EmailJS not loaded. Please include EmailJS script.' 
                });
                return;
            }

            // Prepare email template parameters
            const templateParams = {
                to_email: email,
                to_name: email.split('@')[0], // Extract name from email
                subject: subject,
                message: message,
                restaurant_name: 'Skyline Cafe & Restaurant',
                restaurant_address: '123 Main Street, City, State',
                restaurant_phone: '+1 (555) 123-4567'
            };

            // Send email using EmailJS
            emailjs.send(
                this.emailjsConfig.serviceId,
                this.emailjsConfig.templateId,
                templateParams,
                this.emailjsConfig.userId
            ).then(
                (response) => {
                    console.log('📧 Real email sent successfully:', response);
                    resolve({ success: true, messageId: response.text });
                },
                (error) => {
                    console.error('❌ Real email failed:', error);
                    resolve({ success: false, error: error.text });
                }
            );
        });
    }

    // Send comprehensive notification (SMS + Email + Browser)
    async sendComprehensiveNotification(customerData, notificationType, additionalData = {}) {
        const results = {
            sms: { success: false, message: '' },
            email: { success: false, message: '' },
            browser: { success: false, message: '' }
        };

        try {
            // Prepare notification content
            const notificationContent = this.prepareNotificationContent(
                notificationType, 
                customerData, 
                additionalData
            );

            // Send SMS
            if (customerData.phone) {
                results.sms = await this.sendSMS(
                    customerData.phone, 
                    notificationContent.sms
                );
            }

            // Send Email
            if (customerData.email) {
                results.email = await this.sendEmail(
                    customerData.email,
                    notificationContent.emailSubject,
                    notificationContent.emailBody
                );
            }

            // Send Browser Notification
            results.browser = await this.sendBrowserNotification(
                notificationContent.browserTitle,
                notificationContent.browserBody
            );

            // Log comprehensive notification
            this.logComprehensiveNotification(customerData, notificationType, results);

            return results;

        } catch (error) {
            console.error('❌ Comprehensive notification failed:', error);
            return results;
        }
    }

    // Prepare notification content based on type
    prepareNotificationContent(type, customerData, additionalData) {
        const baseInfo = {
            name: customerData.name,
            date: this.formatDate(customerData.date),
            time: this.formatTime(customerData.time),
            guests: customerData.guests
        };

        switch (type) {
            case 'booking_confirmed':
                return {
                    sms: `Hi ${baseInfo.name}! Your table reservation for ${baseInfo.date} at ${baseInfo.time} for ${baseInfo.guests} guests has been CONFIRMED! 🎉 We look forward to serving you at Skyline Cafe.`,
                    emailSubject: 'Table Reservation Confirmed - Skyline Cafe & Restaurant',
                    emailBody: this.generateEmailHTML('confirmed', baseInfo),
                    browserTitle: 'Table Confirmed! 🎉',
                    browserBody: `Your reservation for ${baseInfo.date} at ${baseInfo.time} is confirmed!`
                };

            case 'booking_cancelled':
                return {
                    sms: `Hi ${baseInfo.name}! Your table reservation for ${baseInfo.date} at ${baseInfo.time} has been CANCELLED. We apologize for any inconvenience. Please call us for assistance.`,
                    emailSubject: 'Table Reservation Cancelled - Skyline Cafe & Restaurant',
                    emailBody: this.generateEmailHTML('cancelled', baseInfo),
                    browserTitle: 'Reservation Cancelled',
                    browserBody: `Your reservation for ${baseInfo.date} has been cancelled.`
                };

            case 'booking_reminder':
                return {
                    sms: `Hi ${baseInfo.name}! Reminder: Your table is reserved for tomorrow (${baseInfo.date}) at ${baseInfo.time} for ${baseInfo.guests} guests. We can't wait to serve you at Skyline Cafe!`,
                    emailSubject: 'Table Reservation Reminder - Skyline Cafe & Restaurant',
                    emailBody: this.generateEmailHTML('reminder', baseInfo),
                    browserTitle: 'Reservation Reminder ⏰',
                    browserBody: `Don't forget your reservation tomorrow at ${baseInfo.time}!`
                };

            default:
                return {
                    sms: `Hi ${baseInfo.name}! Your table reservation status has been updated. Please check your email for details.`,
                    emailSubject: 'Table Reservation Update - Skyline Cafe & Restaurant',
                    emailBody: this.generateEmailHTML('update', baseInfo),
                    browserTitle: 'Reservation Update',
                    browserBody: 'Your reservation status has been updated.'
                };
        }
    }

    // Generate HTML email content
    generateEmailHTML(type, data) {
        const baseHTML = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Skyline Cafe - Reservation ${type.charAt(0).toUpperCase() + type.slice(1)}</title>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #e74c3c, #c0392b); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
                    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
                    .reservation-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #e74c3c; }
                    .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
                    .button { display: inline-block; padding: 12px 24px; background: #e74c3c; color: white; text-decoration: none; border-radius: 6px; margin: 20px 0; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🍽️ Skyline Cafe & Restaurant</h1>
                        <p>Your Culinary Journey Awaits</p>
                    </div>
                    <div class="content">
                        <h2>Reservation ${type.charAt(0).toUpperCase() + type.slice(1)}</h2>
                        <p>Dear ${data.name},</p>
                        
                        <div class="reservation-details">
                            <h3>📅 Reservation Details</h3>
                            <p><strong>Date:</strong> ${data.date}</p>
                            <p><strong>Time:</strong> ${data.time}</p>
                            <p><strong>Guests:</strong> ${data.guests} ${data.guests === 1 ? 'Person' : 'Persons'}</p>
                        </div>
                        
                        ${this.getEmailContentByType(type, data)}
                        
                        <div class="footer">
                            <p>📍 80 ft. Road, Barra-2, Kanpur</p>
                            <p>📞 +91 8687606518 | 📧 Krshnathegods@gmail.com</p>
                            <p>Thank you for choosing Skyline Cafe & Restaurant!</p>
                        </div>
                    </div>
                </div>
            </body>
            </html>
        `;

        return baseHTML;
    }

    // Get email content based on notification type
    getEmailContentByType(type, data) {
        switch (type) {
            case 'confirmed':
                return `
                    <p>🎉 <strong>Great news!</strong> Your table reservation has been confirmed!</p>
                    <p>We're excited to welcome you and your guests to Skyline Cafe. Our team is preparing to provide you with an exceptional dining experience.</p>
                    <p><strong>Please arrive 10 minutes before your scheduled time.</strong></p>
                    <a href="tel:+918687606518" class="button">📞 Call Us</a>
                    <a href="mailto:Krshnathegods@gmail.com" class="button">📧 Email Us</a>
                `;

            case 'cancelled':
                return `
                    <p>😔 We regret to inform you that your table reservation has been cancelled.</p>
                    <p>We apologize for any inconvenience this may cause. If you have any questions or would like to make a new reservation, please don't hesitate to contact us.</p>
                    <a href="tel:+918687606518" class="button">📞 Call Us</a>
                    <a href="booking.html" class="button">🔄 Book Again</a>
                `;

            case 'reminder':
                return `
                    <p>⏰ <strong>Friendly reminder:</strong> Your table is reserved for tomorrow!</p>
                    <p>We're looking forward to serving you and ensuring you have a memorable dining experience.</p>
                    <p><strong>Please arrive 10 minutes before your scheduled time.</strong></p>
                    <a href="tel:+918687606518" class="button">📞 Call Us</a>
                    <a href="mailto:Krshnathegods@gmail.com" class="button">📧 Email Us</a>
                `;

            default:
                return `
                    <p>Your table reservation status has been updated. Please check your booking details above.</p>
                    <p>If you have any questions, please contact us.</p>
                    <a href="tel:+918687606518" class="button">📞 Call Us</a>
                `;
        }
    }

    // Send browser notification
    async sendBrowserNotification(title, body) {
        try {
            if ('Notification' in window && Notification.permission === 'granted') {
                const notification = new Notification(title, {
                    body: body,
                    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text x="50%" y="50%" style="dominant-baseline:central;text-anchor:middle;font-size:80px;">🍽️</text></svg>',
                    badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text x="50%" y="50%" style="dominant-baseline:central;text-anchor:middle;font-size:80px;">🔔</text></svg>',
                    tag: 'skyline-notification',
                    requireInteraction: false,
                    silent: false
                });

                // Auto-close after 10 seconds
                setTimeout(() => {
                    notification.close();
                }, 10000);

                console.log('🔔 Browser notification sent');
                return { success: true, message: 'Browser notification sent' };
            } else {
                return { success: false, message: 'Browser notifications not permitted' };
            }
        } catch (error) {
            console.error('❌ Browser notification failed:', error);
            return { success: false, error: error.message };
        }
    }

    // Simulate SMS sending (replace with actual Twilio API)
    async simulateSMSSending(phoneNumber, message) {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Simulate 95% success rate
                if (Math.random() > 0.05) {
                    resolve({ success: true, messageId: 'SMS' + Date.now() });
                } else {
                    resolve({ success: false, error: 'Network error' });
                }
            }, 1000);
        });
    }

    // Simulate email sending (replace with actual email service API)
    async simulateEmailSending(email, subject, message) {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Simulate 98% success rate
                if (Math.random() > 0.02) {
                    resolve({ success: true, messageId: 'EMAIL' + Date.now() });
                } else {
                    resolve({ success: false, error: 'Email service unavailable' });
                }
            }, 1500);
        });
    }

    // Log notification attempts
    logNotification(type, recipient, message, status, error = null) {
        const logEntry = {
            type: type,
            recipient: recipient,
            message: message,
            status: status,
            timestamp: new Date().toISOString(),
            error: error
        };

        // Store in localStorage for admin review
        const notificationLogs = JSON.parse(localStorage.getItem('skylineNotificationLogs')) || [];
        notificationLogs.push(logEntry);
        localStorage.setItem('skylineNotificationLogs', JSON.stringify(notificationLogs));

        console.log(`📝 ${type.toUpperCase()} notification logged:`, logEntry);
    }

    // Log comprehensive notification
    logComprehensiveNotification(customerData, type, results) {
        const logEntry = {
            customer: customerData,
            notificationType: type,
            results: results,
            timestamp: new Date().toISOString()
        };

        const comprehensiveLogs = JSON.parse(localStorage.getItem('skylineComprehensiveLogs')) || [];
        comprehensiveLogs.push(logEntry);
        localStorage.setItem('skylineComprehensiveLogs', JSON.stringify(comprehensiveLogs));
    }

    // Format date for display
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Format time for display
    formatTime(timeString) {
        const [hours, minutes] = timeString.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
        return `${displayHour}:${minutes} ${ampm}`;
    }

    // Get notification statistics
    getNotificationStats() {
        const logs = JSON.parse(localStorage.getItem('skylineNotificationLogs')) || [];
        const comprehensiveLogs = JSON.parse(localStorage.getItem('skylineComprehensiveLogs')) || [];
        
        return {
            totalNotifications: logs.length,
            successfulNotifications: logs.filter(log => log.status === 'success').length,
            failedNotifications: logs.filter(log => log.status === 'error').length,
            comprehensiveNotifications: comprehensiveLogs.length,
            lastNotification: logs.length > 0 ? logs[logs.length - 1] : null
        };
    }
}

// Create global instance
const notificationService = new NotificationService();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NotificationService;
}
