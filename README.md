# 🍽️ Skyline Cafe & Restaurant Website

A modern, responsive website for Skyline Cafe & Restaurant located in Kanpur, India. Built with HTML5, CSS3, and vanilla JavaScript.

## ✨ Features

### 🎨 **Modern Design**
- Clean, professional restaurant website design
- Beautiful gradient backgrounds and smooth animations
- Responsive layout that works on all devices
- Modern typography using Google Fonts (Poppins)

### 📱 **Fully Responsive**
- Mobile-first design approach
- Optimized for all screen sizes (mobile, tablet, desktop)
- Touch-friendly navigation and interactions
- Responsive images and layouts

### 🚀 **Performance & UX**
- Fast loading with optimized assets
- Smooth scrolling and animations
- Interactive menu with dynamic loading
- Contact form with validation
- Back-to-top button for easy navigation

### 🔧 **Technical Features**
- Progressive Web App (PWA) capabilities
- Service Worker for offline functionality
- SEO optimized with proper meta tags
- Accessibility features (ARIA labels, keyboard navigation)
- Cross-browser compatibility

### 📱 **Notification System**
- **SMS Notifications**: Phone notifications via Twilio (ready for production)
- **Email Notifications**: Real emails via EmailJS + Professional HTML templates
- **Browser Notifications**: Real-time browser alerts
- **Comprehensive Logging**: Track all notification deliveries
- **EmailJS Integration**: Send real emails to customers (free up to 200/month)

### 🔐 **Admin Security**
- **Password Protection**: Secure admin access portal
- **Session Management**: 24-hour authentication with auto-expiry
- **Access Control**: Regular users cannot see admin features
- **Brute Force Protection**: Security against unauthorized access attempts

## 🛠️ Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with CSS Grid, Flexbox, and custom properties
- **Vanilla JavaScript** - No frameworks, pure ES6+ JavaScript
- **PWA** - Service Worker and Web App Manifest
- **Responsive Design** - Mobile-first CSS approach

## 📁 File Structure

```
skyline/
├── index.html                 # Main website page
├── style.css                  # Main stylesheet
├── app.js                     # JavaScript functionality
├── sw.js                      # Service Worker
├── manifest.json              # PWA manifest
├── booking.html               # Booking page
├── booking-script.js          # Booking form functionality
├── admin-access.html          # Secure admin login portal
├── admin.html                 # Protected admin dashboard
├── admin-script.js            # Admin dashboard functionality
├── customer-dashboard.html    # Customer portal
├── customer-dashboard.js      # Customer dashboard functionality
├── notification-service.js    # SMS, Email, and Browser notifications
├── README.md                  # This file
├── BOOKING_SYSTEM.md          # Booking system documentation
├── CUSTOMER_NOTIFICATION_SYSTEM.md # Customer notification documentation
├── COMPREHENSIVE_NOTIFICATION_SYSTEM.md # Complete notification system guide
└── .gitignore                 # Git ignore file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- Basic knowledge of HTML, CSS, and JavaScript (for customization)

### Installation
1. Clone or download the repository
2. Open `index.html` in your web browser
3. For development, use a local server (recommended)

### Local Development Server
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 769px - 1024px
- **Desktop**: 1025px+

## 🎯 Key Sections

### Header
- Hero section with background image
- Call-to-action button
- Responsive logo and tagline

### Navigation
- Sticky navigation bar
- Mobile hamburger menu
- Smooth scrolling to sections

### Menu
- Dynamic menu loading from JavaScript
- Categorized food items
- Special item highlighting
- Responsive grid layout

### About
- Company information
- Mission statement
- Responsive text layout

### Contact
- Contact information display
- Interactive contact form
- Form validation and feedback
- Responsive layout

### Footer
- Social media links
- Quick navigation
- Company information
- Responsive grid layout

## 🔧 Customization

### Colors
Update the CSS custom properties in `:root`:
```css
:root {
    --primary: #2c3e50;    /* Main brand color */
    --secondary: #e74c3c;  /* Accent color */
    --accent: #f39c12;     /* Highlight color */
    --light: #ecf0f1;      /* Light background */
    --dark: #2c3e50;       /* Dark text */
}
```

### Menu Items
Edit the `menuData` array in `app.js` to update menu items:
```javascript
const menuData = [
    {
        "category": "Category Name",
        "items": [
            {"name": "Item Name", "price": "Price", "isSpecial": false}
        ]
    }
];
```

### Contact Information
Update contact details in `index.html`:
```html
<p><strong>Phone:</strong> <a href="tel:+918687606518">+91 8687606518</a></p>
<p><strong>Email:</strong> <a href="mailto:email@example.com">email@example.com</a></p>
<p><strong>Address:</strong> Your Address Here</p>
```

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 PWA Features

- **Installable** - Can be added to home screen
- **Offline Support** - Basic offline functionality
- **App-like Experience** - Full-screen mode
- **Fast Loading** - Cached resources

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- High contrast mode support
- Screen reader friendly
- Focus indicators

## 🔍 SEO Features

- Meta tags for search engines
- Open Graph tags for social media
- Structured data ready
- Fast loading times
- Mobile-friendly design

## 🚀 Performance

- Optimized CSS and JavaScript
- Lazy loading for images
- Efficient animations
- Minimal dependencies
- Service Worker caching

## 📞 Support

For technical support or customization requests, please contact the development team.

## 📄 License

This project is proprietary software for Skyline Cafe & Restaurant.

---

**Built with ❤️ for Skyline Cafe & Restaurant, Kanpur**
