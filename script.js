// Category and subcategory mapping
const subcategories = {
    'Hardware': ['Desktop/Laptop', 'Printer', 'Monitor', 'Keyboard/Mouse', 'Mobile Device', 'Other Hardware'],
    'Software': ['Application Install', 'Application Error', 'License Issue', 'Update Required', 'Other Software'],
    'Network': ['WiFi Connection', 'VPN Access', 'Internet Speed', 'Network Drive', 'Other Network'],
    'Access & Permissions': ['Password Reset', 'Account Locked', 'Access Request', 'Permission Change', 'Other Access'],
    'Email & Communication': ['Email Sync', 'Email Access', 'Distribution List', 'Calendar Issue', 'Other Email'],
    'Other': ['General Inquiry', 'Feedback', 'Other']
};

// Sample ticket data
const tickets = [
    {
        id: 'TKT0001234',
        subject: 'Laptop not connecting to WiFi',
        category: 'Network',
        requester: 'Sarah Johnson',
        contact: '+1 (555) 123-4567',
        email: 'sarah.j@company.com',
        priority: 'High',
        status: 'Open',
        assignedTo: 'Mike Chen',
        created: '2 hours ago'
    },
    {
        id: 'TKT0001235',
        subject: 'Password reset request',
        category: 'Access & Permissions',
        requester: 'David Smith',
        contact: '+1 (555) 234-5678',
        email: 'david.s@company.com',
        priority: 'Medium',
        status: 'In Progress',
        assignedTo: 'Lisa Wang',
        created: '3 hours ago'
    },
    {
        id: 'TKT0001236',
        subject: 'Software installation - Adobe Creative Suite',
        category: 'Software',
        requester: 'Emily Brown',
        contact: '+1 (555) 345-6789',
        email: 'emily.b@company.com',
        priority: 'Low',
        status: 'Open',
        assignedTo: 'Unassigned',
        created: '5 hours ago'
    },
    {
        id: 'TKT0001237',
        subject: 'Email not syncing on mobile device',
        category: 'Email & Communication',
        requester: 'Robert Taylor',
        contact: '+1 (555) 456-7890',
        email: 'robert.t@company.com',
        priority: 'Medium',
        status: 'In Progress',
        assignedTo: 'Mike Chen',
        created: '6 hours ago'
    },
    {
        id: 'TKT0001238',
        subject: 'VPN connection timeout',
        category: 'Network',
        requester: 'Jennifer Lee',
        contact: '+1 (555) 567-8901',
        email: 'jennifer.l@company.com',
        priority: 'Critical',
        status: 'Open',
        assignedTo: 'Alex Kumar',
        created: '1 hour ago'
    },
    {
        id: 'TKT0001239',
        subject: 'Printer not responding',
        category: 'Hardware',
        requester: 'Michael Davis',
        contact: '+1 (555) 678-9012',
        email: 'michael.d@company.com',
        priority: 'Low',
        status: 'Resolved',
        assignedTo: 'Lisa Wang',
        created: '1 day ago'
    },
    {
        id: 'TKT0001240',
        subject: 'Access request to shared drive',
        category: 'Access & Permissions',
        requester: 'Amanda Wilson',
        contact: '+1 (555) 789-0123',
        email: 'amanda.w@company.com',
        priority: 'Medium',
        status: 'In Progress',
        assignedTo: 'Alex Kumar',
        created: '4 hours ago'
    },
    {
        id: 'TKT0001241',
        subject: 'Application crashing on startup',
        category: 'Software',
        requester: 'Chris Martinez',
        contact: '+1 (555) 890-1234',
        email: 'chris.m@company.com',
        priority: 'High',
        status: 'Open',
        assignedTo: 'Mike Chen',
        created: '30 minutes ago'
    }
];

// Priority badge classes
const priorityClasses = {
    'Critical': 'priority-critical',
    'High': 'priority-high',
    'Medium': 'priority-medium',
    'Low': 'priority-low'
};

// Status badge classes
const statusClasses = {
    'Open': 'badge-open',
    'In Progress': 'badge-progress',
    'Resolved': 'badge-resolved',
    'Closed': 'badge-closed'
};

// Update subcategories based on category selection
function updateSubcategories() {
    const categorySelect = document.getElementById('categorySelect');
    const subcategorySelect = document.getElementById('subcategorySelect');
    const selectedCategory = categorySelect.value;
    
    subcategorySelect.innerHTML = '<option value="">Select subcategory</option>';
    
    if (selectedCategory && subcategories[selectedCategory]) {
        subcategories[selectedCategory].forEach(sub => {
            const option = document.createElement('option');
            option.value = sub;
            option.textContent = sub;
            subcategorySelect.appendChild(option);
        });
    }
}

// Populate tickets table
function populateTicketsTable() {
    const tbody = document.getElementById('ticketsTableBody');
    tbody.innerHTML = '';

    tickets.forEach(ticket => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><span class="ticket-id">${ticket.id}</span></td>
            <td>${ticket.subject}</td>
            <td>${ticket.category}</td>
            <td>${ticket.requester}</td>
            <td>${ticket.contact}</td>
            <td><span class="badge ${priorityClasses[ticket.priority]}">${ticket.priority}</span></td>
            <td><span class="badge ${statusClasses[ticket.status]}">${ticket.status}</span></td>
            <td>${ticket.assignedTo}</td>
            <td>${ticket.created}</td>
            <td>
                <button class="btn btn-secondary btn-action" onclick="viewTicket('${ticket.id}')">View</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Modal functions
function openCreateTicketModal() {
    document.getElementById('createTicketModal').classList.add('active');
}

function closeCreateTicketModal() {
    document.getElementById('createTicketModal').classList.remove('active');
    document.getElementById('createTicketForm').reset();
}

// View ticket details
function viewTicket(ticketId) {
    const ticket = tickets.find(t => t.id === ticketId);
    if (ticket) {
        alert(`Ticket Details:\n\nID: ${ticket.id}\nSubject: ${ticket.subject}\nCategory: ${ticket.category}\nRequester: ${ticket.requester}\nContact: ${ticket.contact}\nEmail: ${ticket.email}\nPriority: ${ticket.priority}\nStatus: ${ticket.status}\nAssigned To: ${ticket.assignedTo}\nCreated: ${ticket.created}`);
    }
}

// Send email notification (simulated)
function sendEmailNotification(ticket, recipient) {
    console.log(`Email sent to ${recipient}:`);
    console.log(`Subject: New Ticket Created - ${ticket.id}`);
    console.log(`Ticket: ${ticket.subject}`);
    console.log(`Priority: ${ticket.priority}`);
}

// Handle form submission
document.getElementById('createTicketForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const formData = new FormData(e.target);
    
    // Create new ticket object
    const newTicket = {
        id: 'TKT' + String(Math.floor(Math.random() * 1000000)).padStart(7, '0'),
        subject: formData.get('subject'),
        category: formData.get('category'),
        requester: formData.get('userName'),
        contact: formData.get('contact'),
        email: formData.get('email'),
        priority: formData.get('priority'),
        status: 'Open',
        assignedTo: 'Unassigned',
        created: 'Just now',
        description: formData.get('description'),
        subcategory: formData.get('subcategory')
    };
    
    // Add to tickets array
    tickets.unshift(newTicket);
    
    // Send email notifications (simulated)
    sendEmailNotification(newTicket, newTicket.email); // To user
    sendEmailNotification(newTicket, 'support@ticketnow.com'); // To support team
    
    // Refresh table
    populateTicketsTable();
    
    // Close modal
    closeCreateTicketModal();
    
    // Show success message
    alert(`Ticket created successfully!\n\nTicket ID: ${newTicket.id}\n\nConfirmation emails sent to:\n- ${newTicket.email}\n- support@ticketnow.com`);
});

// Search functionality
document.querySelector('.search-input').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#ticketsTableBody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
});

// Close modal when clicking outside
document.getElementById('createTicketModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeCreateTicketModal();
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    populateTicketsTable();
});
