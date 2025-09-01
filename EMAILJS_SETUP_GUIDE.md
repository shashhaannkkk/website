# 📧 EmailJS Setup Guide for Real Email Notifications

## What is EmailJS?
EmailJS allows you to send real emails directly from your website without a backend server. It's free for up to 200 emails per month.

## 🚀 Quick Setup (5 minutes)

### Step 1: Sign Up for EmailJS
1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

### Step 2: Connect Your Email Service
1. **In EmailJS dashboard**, go to "Email Services"
2. **Click "Add New Service"**
3. **Choose "Gmail"** (or your preferred email provider)
4. **Connect your Gmail account** (authorize EmailJS)
5. **Note down your Service ID** (you'll need this)

### Step 3: Create Email Template
1. **Go to "Email Templates"** in EmailJS dashboard
2. **Click "Create New Template"**
3. **Choose "Blank Template"**
4. **Design your email** (or use the default one)
5. **Note down your Template ID**

### Step 4: Get Your User ID
1. **Go to "Account"** in EmailJS dashboard
2. **Copy your Public Key** (this is your User ID)

### Step 5: Configure in Admin Dashboard
1. **Open your admin dashboard** (`admin-access.html`)
2. **Enter the admin password**: `skyline2025`
3. **Scroll down to "Email Configuration (EmailJS)"**
4. **Fill in the three fields**:
   - **Service ID**: Your EmailJS Service ID
   - **Template ID**: Your EmailJS Template ID  
   - **User ID**: Your EmailJS Public Key
5. **Click "Save Configuration"**
6. **Click "Test Email"** to verify it works

## 📋 Required EmailJS IDs

| Field | Where to Find | Example |
|-------|---------------|---------|
| **Service ID** | Email Services → Your Service | `service_abc123` |
| **Template ID** | Email Templates → Your Template | `template_xyz789` |
| **User ID** | Account → Public Key | `user_def456` |

## 🎯 Email Template Variables

Your email template can use these variables:
- `{{to_name}}` - Customer's name
- `{{to_email}}` - Customer's email
- `{{subject}}` - Email subject
- `{{message}}` - Email content
- `{{restaurant_name}}` - Skyline Cafe & Restaurant
- `{{restaurant_address}}` - Restaurant address
- `{{restaurant_phone}}` - Restaurant phone

## 🔧 Troubleshooting

### "EmailJS not loaded" Error
- Make sure you're using Live Server (not opening files directly)
- Check browser console for errors
- Verify EmailJS script is loading

### "Service not found" Error
- Double-check your Service ID
- Ensure your email service is connected in EmailJS
- Try reconnecting your email service

### "Template not found" Error
- Verify your Template ID
- Make sure template is published in EmailJS
- Check template permissions

### "User not found" Error
- Confirm your Public Key (User ID)
- Check if your EmailJS account is active
- Verify account verification

## 📱 Testing

1. **Save your configuration** in admin dashboard
2. **Click "Test Email"** button
3. **Check the status message**
4. **Look for success/error messages**
5. **Check your email** (including spam folder)

## 💰 Pricing

- **Free Plan**: 200 emails/month
- **Paid Plans**: Starting at $15/month for more emails
- **No setup fees** or hidden costs

## 🔒 Security

- EmailJS uses secure connections
- Your email credentials are encrypted
- No passwords stored on your website
- OAuth authentication for Gmail

## 📞 Support

- **EmailJS Documentation**: [docs.emailjs.com](https://docs.emailjs.com/)
- **EmailJS Support**: Available in dashboard
- **Community Forum**: Active user community

## ✅ Success Checklist

- [ ] EmailJS account created
- [ ] Email service connected (Gmail)
- [ ] Email template created
- [ ] IDs copied to admin dashboard
- [ ] Configuration saved
- [ ] Test email sent successfully
- [ ] Real customer emails working

## 🎉 You're Done!

Once configured, your customers will receive **real emails** when:
- Their table is confirmed
- Their reservation is cancelled
- Reminders are sent
- Any other notification events

The system automatically switches between real emails (when configured) and simulated emails (as fallback).

