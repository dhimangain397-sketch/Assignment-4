

let jobData = {
    total: 8,
    interview: 0,
    rejected: 0,
    filter: 'all'
};


const totalEl = document.getElementById('total');
const interviewEl = document.getElementById('Interview');
const rejectedEl = document.getElementById('Rejected');
const jobCountEl = document.querySelector('.filter-title p');
const allCardsContainer = document.getElementById('allCards');
const filteredSection = document.getElementById('filtered-section');


function updateDashboard() {
    totalEl.innerText = jobData.total;
    interviewEl.innerText = jobData.interview;
    rejectedEl.innerText = jobData.rejected;

    
    let visibleCards = document.querySelectorAll('.card:not(.hidden)').length;
    jobCountEl.innerHTML = `${visibleCards} <span>jobs</span>`;

    
    if (visibleCards === 0) {
        filteredSection.classList.remove('hidden');
    } else {
        filteredSection.classList.add('hidden');
    }
}


function handleStatusChange(card, newStatus) {
    const statusBadge = card.querySelector('.not-applied');
    const currentStatus = statusBadge.innerText.toLowerCase();

    
    if (currentStatus === newStatus) return;

   
    if (currentStatus === 'interview') jobData.interview--;
    if (currentStatus === 'rejected') jobData.rejected--;

    
    if (newStatus === 'interview') jobData.interview++;
    if (newStatus === 'rejected') jobData.rejected++;

    statusBadge.innerText = newStatus.charAt(0).toUpperCase() + newStatus.slice(1);
    statusBadge.className = `not-applied ${newStatus}`;
    applyFilter(jobData.filter);
    updateDashboard();
}

function applyFilter(filterType) {
    jobData.filter = filterType;
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        const cardStatus = card.querySelector('.not-applied').innerText.toLowerCase();
        
        if (filterType === 'all') {
            card.classList.remove('hidden');
        } else if (cardStatus === filterType) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });

    updateDashboard();
}

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        const interviewBtn = card.querySelector('.interview');
        const rejectedBtn = card.querySelector('.Rejected');

        interviewBtn.addEventListener('click', () => handleStatusChange(card, 'interview'));
        rejectedBtn.addEventListener('click', () => handleStatusChange(card, 'rejected'));
    });

    const filterButtons = document.querySelectorAll('.filter-section .button');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.innerText.toLowerCase();
            applyFilter(type);
            
            filterButtons.forEach(b => b.style.backgroundColor = '');
            this.style.backgroundColor = '#3B82F6';
            this.style.color = '#002C5C';
        });
    });

    updateDashboard();
});




function deleteCard(cardElement) {
    const statusBadge = cardElement.querySelector('.not-applied').innerText.toLowerCase();

    
    jobData.total--;

    
    if (statusBadge === 'interview') {
        jobData.interview--;
    } else if (statusBadge === 'rejected') {
        jobData.rejected--;
    }

    
    cardElement.remove();

    
    updateDashboard();
}


document.querySelectorAll('.card').forEach(card => {
    const deleteBtn = card.querySelector('.card-top button');
    deleteBtn.addEventListener('click', () => {
        if(confirm("Are you sure you want to delete this application?")) {
            deleteCard(card);
        }
    });
});