function showOnly (id){
    const allJobs = document.getElementById('')

    const noJobWindo = document.getElementById('no-job-windo')
    noJobWindo.classList.add('hidden');

    const selected = document.getElementById(id);
    selected.classList.remove('hidden');
}