# Ticket Now - IT Ticketing System

A modern, responsive IT ticketing system inspired by ServiceNow, built with HTML, CSS, and JavaScript.

## Features

- **Dashboard** - Overview of ticket statistics and recent tickets
- **My Tickets** - View and manage all your tickets with advanced filtering
- **Create Ticket** - Easy-to-use form for creating new support tickets
- **Category & Sub-category** - Organized ticket categorization
- **Priority Management** - Critical, High, Medium, and Low priority levels
- **Status Tracking** - Open, In Progress, Resolved, and Closed statuses
- **Contact Information** - User details including name, phone, and email
- **Email Notifications** - Simulated email notifications to users and support team
- **Search & Filter** - Quick search and filter tickets by status and priority
- **Responsive Design** - Works seamlessly on desktop and mobile devices

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)
- LocalStorage for data persistence

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/ticket-now.git
cd ticket-now
```

2. No installation required! Just open the files in a web browser.

## Usage

### Option 1: Direct File Opening
Simply open `index.html` in your web browser.

### Option 2: Local Server (Recommended)
Run a local server for better performance:

**Using Python:**
```bash
python -m http.server 8000
```

**Using Node.js (http-server):**
```bash
npx http-server -p 8000
```

Then open your browser and navigate to `http://localhost:8000`

## File Structure

```
ticket-now/
├── index.html              # Dashboard page
├── my-tickets.html         # My Tickets page
├── create-ticket.html      # Create Ticket page
├── styles.css              # Main stylesheet
├── script.js               # Dashboard JavaScript
├── my-tickets.js           # My Tickets JavaScript
├── create-ticket.js        # Create Ticket JavaScript
└── README.md               # Project documentation
```

## Features Overview

### Dashboard
- Real-time statistics (Open, In Progress, Resolved tickets)
- Recent tickets table
- Quick access to create new tickets

### My Tickets
- View all your submitted tickets
- Filter by status (Open, In Progress, Resolved, Closed)
- Filter by priority (Critical, High, Medium, Low)
- Search functionality
- Detailed ticket view modal

### Create Ticket
- Comprehensive ticket creation form
- Category and dynamic sub-category selection
- Priority selection
- Detailed description field
- User contact information (Name, Phone, Email)
- File attachment support
- Form validation

## Categories & Sub-categories

- **Hardware**: Desktop/Laptop, Printer, Monitor, Keyboard/Mouse, Mobile Device
- **Software**: Application Install, Application Error, License Issue, Update Required
- **Network**: WiFi Connection, VPN Access, Internet Speed, Network Drive
- **Access & Permissions**: Password Reset, Account Locked, Access Request
- **Email & Communication**: Email Sync, Email Access, Distribution List, Calendar Issue
- **Other**: General Inquiry, Feedback

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Backend integration with REST API
- User authentication and authorization
- Real email notifications
- File upload functionality
- Ticket comments and activity log
- SLA tracking
- Advanced reporting and analytics
- Admin dashboard
- Ticket assignment workflow
- Real-time updates with WebSockets

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

For questions or support, please contact: support@ticketnow.com

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Create Ticket
![Create Ticket](screenshots/create-ticket.png)

### My Tickets
![My Tickets](screenshots/my-tickets.png)

---

**Note**: This is a frontend-only application. All data is stored in the browser's localStorage and will be cleared if you clear your browser data.
