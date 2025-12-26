# BookSwap - Online Book Exchange Platform

A full-featured, responsive frontend for an online book exchange platform where students can buy, sell, and exchange textbooks. Built with vanilla HTML, CSS, and JavaScript.

## Features

- 🔐 **Client-side Authentication** - Login/Register with localStorage-based session management
- 📚 **Browse Listings** - Search, filter, and sort book listings
- ➕ **Create Listings** - List textbooks for sale or exchange with live preview
- 💬 **Messaging System** - Inbox/Outbox messaging between users
- 🔄 **Exchange Proposals** - Send and manage exchange proposals with status tracking
- 👤 **User Dashboard** - Manage your listings, view stats, and track activity
- 🛡️ **Admin Panel** - User management, listing moderation, and category management
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- ♿ **Accessible** - ARIA labels, keyboard navigation, and semantic HTML

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom design system with CSS variables
- **Vanilla JavaScript** - No frameworks or dependencies
- **LocalStorage** - Client-side data persistence

## Project Structure

```
book-exchange-frontend/
├── assets/
│   ├── css/
│   │   └── styles.css          # Global styles and design system
│   └── js/
│       ├── auth.js             # Authentication module
│       ├── router.js           # Route protection and navigation
│       ├── nav.js              # Navigation setup and utilities
│       ├── app.js              # Shared application functionality
│       └── data.js             # Dummy data and helper functions
├── frontend/
│   └── index.html              # Browse listings page
├── auth/
│   ├── login.html              # Login page
│   └── register.html           # Registration page
├── student/
│   ├── dashboard.html          # User dashboard
│   ├── create-listing.html     # Create new listing
│   ├── listing-detail.html     # View listing details
│   ├── messages.html           # Messaging interface
│   └── proposals.html          # Exchange proposals
└── admin/
    └── admin-dashboard.html    # Admin panel

```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for better testing)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/book-exchange-frontend.git
cd book-exchange-frontend
```

2. Open in your browser:
   - **Option 1**: Simply open `frontend/index.html` in your browser
   - **Option 2**: Use a local server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```
   Then navigate to `http://localhost:8000/frontend/index.html`

## Usage

### Default Test Account

The system includes a default admin account for testing:
- **Email/Username**: `admin`
- **Password**: `admin123`
- **Role**: Admin

### Creating a New Account

1. Navigate to the registration page
2. Fill in your details
3. Create an account (defaults to student role)
4. You'll be redirected to your dashboard

### Features Overview

- **Browse Listings**: Use search and filters to find books
- **Create Listing**: Choose to sell or exchange, fill in book details
- **Reserve Books**: Reserve books you want to purchase
- **Propose Exchange**: Send exchange proposals with your listings
- **Messaging**: Communicate with other users about listings
- **Dashboard**: Manage your listings and track your activity

## Design System

The project uses a consistent design system with:

- **Colors**: Primary blue, status colors (green/yellow/gray), semantic colors
- **Spacing**: 4px-based scale (xs, sm, md, lg, xl, 2xl, 3xl)
- **Typography**: System font stack with clear hierarchy
- **Components**: Buttons, cards, badges, forms, modals, tables
- **Responsive Breakpoints**: Mobile-first with desktop enhancements

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

This is a frontend-only demonstration project. Feel free to fork and modify for your needs.

## License

This project is open source and available for educational purposes.

## Notes

- This is a **frontend-only** implementation with simulated backend using localStorage
- All data persists only in the browser's localStorage
- No real backend or database integration
- Perfect for prototyping, demos, and learning purposes

