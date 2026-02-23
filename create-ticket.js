// Category and subcategory mapping
const subcategories = {
    'Hardware': ['Desktop/Laptop', 'Printer', 'Monitor', 'Keyboard/Mouse', 'Mobile Device', 'Other Hardware'],
    'Software': ['Application Install', 'Application Error', 'License Issue', 'Update Required', 'Other Software'],
    'Network': ['WiFi Connection', 'VPN Access', 'Internet Speed', 'Network Drive', 'Other Network'],
    'Access & Permissions': ['Password Reset', 'Account Locked', 'Access Request', 'Permission Change', 'Other Access'],
    'Email & Communication': ['Email Sync', 'Email Access', 'Distribution List', 'Calendar Issue', 'Other Email'],
    'Other': ['General Inquiry', 'Feedback', 'Other']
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

// Get all tickets from localStorage
function getAllTickets() {
    const stored = localStorage.getItem('allTickets');
    if (stored) {
        return JSON.parse(stored);
    }
    return [];
}

// Save tickets to localStorage
function saveTickets(tickets) {
    localStorage.setItem('allTickets', JSON.stringify(tickets));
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
        subcategory: formData.get('subcategory'),
        requester: formData.get('userName'),
        contact: formData.get('contact'),
        email: formData.get('email'),
        priority: formData.get('priority'),
        status: 'Open',
        assignedTo: 'Unassigned',
        created: new Date().toLocaleString(),
        updated: new Date().toLocaleString(),
        description: formData.get('description')
    };
    
    // Get existing tickets and add new one
    const allTickets = getAllTickets();
    allTickets.unshift(newTicket);
    saveTickets(allTickets);
    
    // Show success message
    alert(`Ticket created successfully!\n\nTicket ID: ${newTicket.id}\n\nConfirmation emails sent to:\n- ${newTicket.email}\n- support@ticketnow.com`);
    
    // Redirect to my tickets page
    window.location.href = 'my-tickets.html';
});
