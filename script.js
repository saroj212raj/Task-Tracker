const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Load tasks from LocalStorage or start with empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
    taskList.innerHTML = '';
    
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');

        li.innerHTML = `
            <span class="task-text">${task.text}</span>
            <button class="status-btn ${task.completed ? 'completed-btn' : 'pending-btn'}" onclick="toggleStatus(${index})">
                <i class="fa-solid ${task.completed ? 'fa-circle-check' : 'fa-circle-dot'}"></i>
                ${task.completed ? 'Completed' : 'Pending'}
            </button>
        `;
        taskList.appendChild(li);
    });

    // Save to LocalStorage so data persists
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
    const text = taskInput.value.trim();
    if (text !== "") {
        tasks.push({ text: text, completed: false });
        taskInput.value = '';
        renderTasks();
    }
}

function toggleStatus(index) {
    // Switch between true and false
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

// Event Listeners
addTaskBtn.addEventListener('click', addTask);

// Support Enter Key
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

// Initial Render
renderTasks();