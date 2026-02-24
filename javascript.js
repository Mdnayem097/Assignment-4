// SECTION
const allSection = document.getElementById('job-count');
const interviewSection = document.getElementById('interview-section');
const rejectedSection = document.getElementById('rejected-section');
const noJobWindo = document.getElementById('no-job-windo');


// COUNT
const totalJob = document.getElementById('total-job');
const totalInterview = document.getElementById('total-interview');
const totalRejected = document.getElementById('total-Rejected');
const morJobCount = document.getElementById('mor-job-Count');


let totalCount = document.getElementsByClassName('job').length;
let interviewCount = 0;
let rejectedCount = 0;

totalJob.innerText = totalCount;
morJobCount.innerText = totalCount;



function moveJob(jobCard, targetSection) {

    const currentParent = jobCard.parentElement;

    if (currentParent.id === 'job-count') {
        totalCount--;
    }
    else if (currentParent.id === 'interview-section') {
        interviewCount--;
    }
    else if (currentParent.id === 'rejected-section') {
        rejectedCount--;
    }

    if (targetSection.id === 'job-count') {
        totalCount++;
    }
    else if (targetSection.id === 'interview-section') {
        interviewCount++;
    }
    else if (targetSection.id === 'rejected-section') {
        rejectedCount++;
    }

    targetSection.appendChild(jobCard);

    updateCounts();

    // update
    if (!allSection.classList.contains('hidden')) {
        showSection('all');
    } else if (!interviewSection.classList.contains('hidden')) {
        showSection('interview');
    } else if (!rejectedSection.classList.contains('hidden')) {
        showSection('rejected');
    }
}

// MOVE INTERVIEW
const interviewButtons = document.getElementsByClassName('select-interview-btn');

for (let btn of interviewButtons) {
    btn.addEventListener('click', function () {

        const jobCard = btn.closest('.job');

        moveJob(jobCard, interviewSection);
    });
}

// MOVE REJECTED
const rejectedButtons = document.getElementsByClassName('select-rejected-btn');

for (let btn of rejectedButtons) {
    btn.addEventListener('click', function () {

        const jobCard = btn.closest('.job');

        moveJob(jobCard, rejectedSection);
    });
}

// BUTTON FILTER
document.getElementById('all-btn').addEventListener('click', function () {
    showSection('all');
});

document.getElementById('interview-btn').addEventListener('click', function () {
    showSection('interview');
});

document.getElementById('Rejected-btn').addEventListener('click', function () {
    showSection('rejected');
});

// SHOW SECTION FUNCTION
function showSection(type) {

    allSection.classList.add('hidden');
    interviewSection.classList.add('hidden');
    rejectedSection.classList.add('hidden');
    noJobWindo.classList.add('hidden');

    if (type === 'all') {
        if (totalCount === 0) {
            noJobWindo.classList.remove('hidden');
        } else {
            allSection.classList.remove('hidden');
        }
        morJobCount.innerText = totalCount + ' ';
    }

    if (type === 'interview') {
        if (interviewCount === 0) {
            noJobWindo.classList.remove('hidden');
        } else {
            interviewSection.classList.remove('hidden');
        }
        morJobCount.innerText = interviewCount + ' ';
    }

    if (type === 'rejected') {
        if (rejectedCount === 0) {
            noJobWindo.classList.remove('hidden');
        } else {
            rejectedSection.classList.remove('hidden');
        }
        morJobCount.innerText = rejectedCount + ' ';
    }
}

// UPDATE COUNTS FUNCTION
function updateCounts() {

    totalJob.innerText = totalCount;
    totalInterview.innerText = interviewCount;
    totalRejected.innerText = rejectedCount;

    if (!allSection.classList.contains('hidden')) {
        morJobCount.innerText = totalCount;
    }
    else if (!interviewSection.classList.contains('hidden')) {
        morJobCount.innerText = interviewCount;
    }
    else if (!rejectedSection.classList.contains('hidden')) {
        morJobCount.innerText = rejectedCount;
    }
}