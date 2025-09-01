# 🍽️ Table Booking Notification System

## Overview
This system provides real-time notifications when customers book tables at Skyline Cafe & Restaurant. You'll receive immediate alerts through multiple channels to stay informed of all reservations.

## 🚀 How It Works

### 1. **Customer Books a Table**
- Customer fills out the booking form on `booking.html`
- Form validates all required fields (name, email, phone, date, time, guests)
- System saves the booking to local storage
- Customer receives confirmation message

### 2. **You Get Notified Immediately**
When someone books a table, you'll receive notifications through:

#### 📱 **On-Screen Notification**
- Beautiful green notification appears on the right side of the screen
- Shows all booking details:
  - Customer name
  - Date and time
  - Number of guests
  - Phone number
  - Email address
  - Special requests (if any)
- Auto-disappears after 30 seconds
- Can be manually closed

#### 🖥️ **Console Notification**
- Check browser console (F12 → Console tab)
- Shows detailed booking information
- Easy to copy details

#### 🔔 **Browser Notifications**
- Desktop notifications (if permitted)
- Shows booking summary
- Click to view details

### 3. **Admin Dashboard Access**
- Visit `admin.html` to see all bookings
- Real-time statistics and booking management
- Export bookings to CSV
- Update booking statuses

## 📋 What You'll See in Notifications

### **Customer Information**
- **Name**: Full customer name
- **Email**: Customer's email address
- **Phone**: Contact number
- **Date**: Requested reservation date
- **Time**: Requested reservation time
- **Guests**: Number of people
- **Special Requests**: Any additional notes

### **Example Notification**
```
🎉 New Table Booking!

Name: John Doe
Date: Friday, January 15, 2025
Time: 7:00 PM
Guests: 4
Phone: +91 9876543210
Email: john@example.com
Special Requests: Window seat preferred
```

## 🔧 How to Access Notifications

### **Option 1: On-Screen Alerts**
- Notifications appear automatically when bookings are made
- Located on the right side of your screen
- Green background with white text
- Easy to read and manage

### **Option 2: Admin Dashboard**
- Go to `admin.html` in your browser
- View all bookings in a table format
- Real-time updates
- Manage booking statuses

### **Option 3: Browser Console**
- Press F12 to open developer tools
- Go to Console tab
- Look for colorful booking notifications

## 📱 Mobile Responsiveness

- Notifications work on all devices
- Mobile-friendly design
- Touch-friendly interface
- Responsive layouts

## 🚨 Troubleshooting

### **Notifications Not Appearing?**
1. Check if browser notifications are blocked
2. Ensure JavaScript is enabled
3. Check browser console for errors
4. Refresh the page

### **Admin Dashboard Not Loading?**
1. Make sure you're on `admin.html`
2. Check browser console for errors
3. Ensure localStorage is enabled
4. Try refreshing the page

## 🔒 Security Features

- Form validation on all fields
- Date restrictions (no past dates)
- Time restrictions (10 AM - 10 PM only)
- Input sanitization
- Rate limiting (simulated)

## 📊 Data Storage

- Bookings stored in browser localStorage
- Data persists between sessions
- Export functionality for backup
- Easy to clear if needed

## 🎯 Customization Options

### **Change Notification Duration**
- Edit the timeout values in the code
- Default: 30 seconds for on-screen, 5 seconds for admin messages

### **Modify Notification Style**
- Edit CSS variables in `style.css`
- Change colors, fonts, animations
- Adjust positioning and sizing

### **Add More Notification Channels**
- Email notifications
- SMS alerts
- WhatsApp integration
- Database logging

## 🚀 Future Enhancements

- **Real-time Database**: Replace localStorage with actual database
- **Email Notifications**: Send booking confirmations via email
- **SMS Alerts**: Text message notifications
- **Calendar Integration**: Sync with Google Calendar
- **Payment Processing**: Online deposit/advance payment
- **Customer Portal**: Let customers manage their own bookings

## 📞 Support

If you need help with the booking system:
1. Check this documentation
2. Look at browser console for errors
3. Test with a sample booking
4. Contact the development team

---

**🎉 You're all set! Every table booking will now show you an immediate notification with all the details you need to manage your restaurant efficiently.**

