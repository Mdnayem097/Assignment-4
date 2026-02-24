// add job Counting
const job = document.getElementsByClassName('job');
let jobs = job.length;
const morJobCount = document.getElementById('mor-job-Count');
const totalJob = document.getElementById('total-job');
totalJob.innerText = jobs;
morJobCount.innerText = jobs + ' ';

// All Button Function
// document.getElementById('all-btn').addEventListener('click', function () {
//     morJobCount.innerText = jobs + ' ';
// })

// Interview Button Function
document.getElementById('interview-btn').addEventListener('click', function () {
    const noJobWindo = document.getElementById('no-job-windo');
    const allJobs = document.getElementById('job-count');
    allJobs.classList.add('hidden');
    const totalInterview = document.getElementById('total-interview');
    const totalInterviewCount = totalInterview.innerText + ' ';
    morJobCount.innerText = totalInterviewCount;
})

// Rejected Button Function
document.getElementById('Rejected-btn').addEventListener('click', function () {
    const noJobWindo = document.getElementById('no-job-windo');
    const allJobs = document.getElementById('job-count');
    allJobs.classList.add('hidden');
    const totalRejected = document.getElementById('total-Rejected');
    const totalRejectedCount = totalRejected.innerText + ' ';
    morJobCount.innerText = totalRejectedCount;
})


let InterviewCount = 0;
let RejectedCount = 0;

const InterviewInput = document.getElementById('totoal-interview');
const RejectedInput = document.getElementById('total-Rejected');



const interviewButton = document.getElementsByClassName('select-interview-btn');
for (let btn of interviewButton) {
    btn.addEventListener('click', function () {
        const jobCard = btn.closest('.job');

        jobCard.classList.add('hidden')
        totalJob.innerText = Number(totalJob.innerText) - 1;
        morJobCount.innerText = Number(morJobCount.innerText) - 1 +' ';
        InterviewCount++

        InterviewInput = InterviewCount;
    })
}