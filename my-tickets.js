// Get tickets from localStorage
function getMyTickets() {
    const stored = localStorage.getItem('allTickets');
    if (stored) {
        return JSON.parse(stored);
    }
    return [];
}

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

let allTickets = getMyTickets();

// Populate tickets table
function populateMyTicketsTable(ticketsToShow = allTickets) {
    const tbody = document.getElementById('myTicketsTableBody');
    tbody.innerHTML = '';

    if (ticketsToShow.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align: center; padding: 2rem; color: #6c757d;">No tickets found</td></tr>';
        return;
    }

    ticketsToShow.forEach(ticket => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><span class="ticket-id">${ticket.id}</span></td>
            <td>${ticket.subject}</td>
            <td>${ticket.category}</td>
            <td><span class="badge ${priorityClasses[ticket.priority]}">${ticket.priority}</span></td>
            <td><span class="badge ${statusClasses[ticket.status]}">${ticket.status}</span></td>
            <td>${ticket.assignedTo}</td>
            <td>${ticket.created}</td>
            <td>${ticket.updated || ticket.created}</td>
            <td>
                <button class="btn btn-secondary btn-action" onclick="viewTicketDetails('${ticket.id}')">View</button>
            </td>
        `;
        tbody.appendChild(row);
    });

    updateStatusCounts();
}

// Update status counts
function updateStatusCounts() {
    const counts = {
        'Open': 0,
        'In Progress': 0,
        'Resolved': 0,
        'Closed': 0
    };

    allTickets.forEach(ticket => {
        if (counts.hasOwnProperty(ticket.status)) {
            counts[ticket.status]++;
        }
    });

    document.getElementById('openCount').textContent = counts['Open'];
    document.getElementById('progressCount').textContent = counts['In Progress'];
    document.getElementById('resolvedCount').textContent = counts['Resolved'];
    document.getElementById('closedCount').textContent = counts['Closed'];
}

// Filter tickets
function filterTickets() {
    const statusFilters = [];
    const priorityFilters = [];

    // Get checked status filters
    document.querySelectorAll('.sidebar-section:nth-child(2) input[type="checkbox"]').forEach((checkbox, index) => {
        if (checkbox.checked) {
            const statuses = ['Open', 'In Progress', 'Resolved', 'Closed'];
            statusFilters.push(statuses[index]);
        }
    });

    // Get checked priority filters
    document.querySelectorAll('.sidebar-section:nth-child(3) input[type="checkbox"]').forEach((checkbox, index) => {
        if (checkbox.checked) {
            const priorities = ['Critical', 'High', 'Medium', 'Low'];
            priorityFilters.push(priorities[index]);
        }
    });

    let filtered = allTickets;

    // Apply status filter
    if (statusFilters.length > 0) {
        filtered = filtered.filter(ticket => statusFilters.includes(ticket.status));
    }

    // Apply priority filter
    if (priorityFilters.length > 0) {
        filtered = filtered.filter(ticket => priorityFilters.includes(ticket.priority));
    }

    populateMyTicketsTable(filtered);
}

// Search tickets
function searchTickets(searchTerm) {
    searchTerm = searchTerm.toLowerCase();
    const filtered = allTickets.filter(ticket => {
        return ticket.id.toLowerCase().includes(searchTerm) ||
               ticket.subject.toLowerCase().includes(searchTerm) ||
               ticket.category.toLowerCase().includes(searchTerm) ||
               ticket.priority.toLowerCase().includes(searchTerm) ||
               ticket.status.toLowerCase().includes(searchTerm) ||
               ticket.assignedTo.toLowerCase().includes(searchTerm);
    });
    populateMyTicketsTable(filtered);
}

// View ticket details
function viewTicketDetails(ticketId) {
    const ticket = allTickets.find(t => t.id === ticketId);
    if (ticket) {
        const detailsBody = document.getElementById('ticketDetailsBody');
        detailsBody.innerHTML = `
            <div style="display: grid; gap: 1.5rem;">
                <div>
                    <h4 style="color: #6c757d; font-size: 0.875rem; margin-bottom: 0.5rem;">TICKET ID</h4>
                    <p style="font-weight: 600; color: #0066cc;">${ticket.id}</p>
                </div>
                <div>
                    <h4 style="color: #6c757d; font-size: 0.875rem; margin-bottom: 0.5rem;">SUBJECT</h4>
                    <p>${ticket.subject}</p>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div>
                        <h4 style="color: #6c757d; font-size: 0.875rem; margin-bottom: 0.5rem;">CATEGORY</h4>
                        <p>${ticket.category}</p>
                    </div>
                    <div>
                        <h4 style="color: #6c757d; font-size: 0.875rem; margin-bottom: 0.5rem;">SUB CATEGORY</h4>
                        <p>${ticket.subcategory || 'N/A'}</p>
                    </div>
                </div>
                <div>
                    <h4 style="color: #6c757d; font-size: 0.875rem; margin-bottom: 0.5rem;">DESCRIPTION</h4>
                    <p>${ticket.description || 'No description provided'}</p>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div>
                        <h4 style="color: #6c757d; font-size: 0.875rem; margin-bottom: 0.5rem;">PRIORITY</h4>
                        <span class="badge ${priorityClasses[ticket.priority]}">${ticket.priority}</span>
                    </div>
                    <div>
                        <h4 style="color: #6c757d; font-size: 0.875rem; margin-bottom: 0.5rem;">STATUS</h4>
                        <span class="badge ${statusClasses[ticket.status]}">${ticket.status}</span>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div>
                        <h4 style="color: #6c757d; font-size: 0.875rem; margin-bottom: 0.5rem;">REQUESTER</h4>
                        <p>${ticket.requester}</p>
                    </div>
                    <div>
                        <h4 style="color: #6c757d; font-size: 0.875rem; margin-bottom: 0.5rem;">ASSIGNED TO</h4>
                        <p>${ticket.assignedTo}</p>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div>
                        <h4 style="color: #6c757d; font-size: 0.875rem; margin-bottom: 0.5rem;">CONTACT</h4>
                        <p>${ticket.contact}</p>
                    </div>
                    <div>
                        <h4 style="color: #6c757d; font-size: 0.875rem; margin-bottom: 0.5rem;">EMAIL</h4>
                        <p>${ticket.email}</p>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div>
                        <h4 style="color: #6c757d; font-size: 0.875rem; margin-bottom: 0.5rem;">CREATED</h4>
                        <p>${ticket.created}</p>
                    </div>
                    <div>
                        <h4 style="color: #6c757d; font-size: 0.875rem; margin-bottom: 0.5rem;">LAST UPDATED</h4>
                        <p>${ticket.updated || ticket.created}</p>
                    </div>
                </div>
            </div>
        `;
        document.getElementById('ticketDetailsModal').classList.add('active');
    }
}

// Close ticket details modal
function closeTicketDetailsModal() {
    document.getElementById('ticketDetailsModal').classList.remove('active');
}

// Close modal when clicking outside
document.getElementById('ticketDetailsModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeTicketDetailsModal();
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    populateMyTicketsTable();
});
