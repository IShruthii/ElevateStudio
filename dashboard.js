// GSAP Counter Animation
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    gsap.to(counter, {
        innerHTML: target,
        duration: 2,
        snap: { innerHTML: 1 },
        ease: 'power2.out'
    });
});

// Progress Bars Animation
const progressBars = document.querySelectorAll('.progress-bar');
setTimeout(() => {
    progressBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        bar.style.width = progress + '%';
    });
}, 500);

// Chart.js Revenue Chart Initialization
const ctx = document.getElementById('revenueChart').getContext('2d');
const gradient = ctx.createLinearGradient(0, 0, 0, 300);
gradient.addColorStop(0, 'rgba(212, 175, 55, 0.5)');   
gradient.addColorStop(1, 'rgba(212, 175, 55, 0.0)');

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Revenue ($)',
            data: [12000, 19000, 15000, 25000, 22000, 30000],
            borderColor: '#D4AF37',
            backgroundColor: gradient,
            borderWidth: 2,
            tension: 0.4,
            fill: true,
            pointBackgroundColor: '#050505',
            pointBorderColor: '#D4AF37',
            pointBorderWidth: 2,
            pointRadius: 4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)',
                },
                ticks: {
                    color: '#A0A0A0'
                }
            },
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    color: '#A0A0A0'
                }
            }
        }
    }
});

// Panel Logic
const panel = document.getElementById('clientPanel');
function openPanel(name, industry, deadline, status) {
    document.getElementById('panelTitle').innerText = name;
    document.getElementById('panelIndustry').innerText = industry;
    document.getElementById('panelDeadline').innerText = deadline;
    document.getElementById('panelStatus').innerText = status;
    panel.classList.add('open');
}

function closePanel() {
    panel.classList.remove('open');
}

// Render LocalStorage Leads in Inquiries Table
document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.getElementById('inquiriesTableBody');
    if (tableBody) {
        const leads = JSON.parse(localStorage.getItem('agencyLeads')) || [];
        
        let html = '';
        leads.forEach(lead => {
            // Escape quotes to prevent HTML breaking
            const safeBusiness = lead.business.replace(/'/g, "\\'");
            const safeType = lead.type.replace(/'/g, "\\'");
            const safeStatus = lead.status.replace(/'/g, "\\'");
            
            html += `
            <tr onclick="openPanel('${safeBusiness}', '${safeType}', 'TBD', '${safeStatus}')">
                <td>${lead.business}</td>
                <td>${lead.name}</td>
                <td>${lead.email}</td>
                <td>${lead.type}</td>
                <td>${lead.date}</td>
                <td><span class="badge badge-new">${lead.status}</span></td>
            </tr>`;
        });
        
        tableBody.innerHTML = html + tableBody.innerHTML;
        
        // Update stats counters if we added dynamic leads
        if (leads.length > 0) {
            const counters = document.querySelectorAll('.counter');
            if(counters.length >= 2) {
                const totalLeadsCounter = counters[0];
                const newLeadsCounter = counters[1];
                
                const currentTotal = parseInt(totalLeadsCounter.getAttribute('data-target'));
                const currentNew = parseInt(newLeadsCounter.getAttribute('data-target'));
                
                totalLeadsCounter.setAttribute('data-target', currentTotal + leads.length);
                newLeadsCounter.setAttribute('data-target', currentNew + leads.length);
                
                // Re-trigger counter animation for the updated targets
                gsap.to(totalLeadsCounter, { innerHTML: currentTotal + leads.length, duration: 1, snap: { innerHTML: 1 } });
                gsap.to(newLeadsCounter, { innerHTML: currentNew + leads.length, duration: 1, snap: { innerHTML: 1 } });
            }
        }
    }
});
