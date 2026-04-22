// Task 1
const task1 = document.getElementById('title');
task1.textContent = 'Привет, мир!';
task1.style.color = 'red';
console.log('Задание 1: новый заголовок', task1);

// Task 2
const task2List = document.querySelector('ul');
const task2Item = document.createElement('li');
task2Item.textContent = 'Купить хлеб';
task2List.appendChild(task2Item);


// Task 3
const task3Btn = document.querySelector('#btn3');
const task3Text = document.querySelector('p');
task3Btn.addEventListener('click', () => {
    task3Text.style.display = 'none';
});

// Task 4
const task4Btn = document.querySelector('#btn4');
const task4Span = document.querySelector('span');
let task4Count = 0;
task4Btn.addEventListener('click', () => {
    task4Count++;
    task4Span.textContent = task4Count;
});

// Task 5
const task5Img = document.querySelector('img');
const task5Btn = document.querySelector('#btn5');
task5Btn.addEventListener('click', () => {
    task5Img.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl-s0W8-J0GaRsbU04YKGqVS__J-DH9tWimMdFCxcP902mvsP9HxCG8K_QWiE3X8-250k7tBd3i-nO7mw-AiZIAXB78Wy6Dxp0vpbOXqE&s=10';
    
});