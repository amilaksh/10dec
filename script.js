document.getElementById('greetBtn').addEventListener('click', () => {
    const list = document.getElementById('stackList');
    if (list.classList.contains('hidden')) {
        list.classList.remove('hidden');
        document.getElementById('greetBtn').innerText = 'Hide Details';
    } else {
        list.classList.add('hidden');
        document.getElementById('greetBtn').innerText = 'Explore My Stack';
    }
});

