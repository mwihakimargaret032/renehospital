document.addEventListener('DOMContentLoaded', function() {
    const loginContainer = document.getElementById('login-container');
    const appContainer = document.getElementById('app-container');
    const loginForm = document.getElementById('login-form');
    const logoutBtn = document.getElementById('logout-btn');
    const addTaskForm = document.getElementById('add-task-form');
    const tasksContainer = document.getElementById('tasks');
    const loginError = document.getElementById('login-error');

    let currentUser = null;
    let tasks = [];

    // Simple login (demo purposes)
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (username && password) {
            currentUser = username;
            loginContainer.classList.add('hidden');
            appContainer.classList.remove('hidden');
            loadTasks();
        } else {
            loginError.textContent = 'Please enter username and password';
        }
    });

    logoutBtn.addEventListener('click', function() {
        currentUser = null;
        appContainer.classList.add('hidden');
        loginContainer.classList.remove('hidden');
        loginForm.reset();
    });

    addTaskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const title = document.getElementById('task-title').value;
        const description = document.getElementById('task-description').value;
        const deadline = document.getElementById('task-deadline').value;
        const category = document.getElementById('task-category').value;

        const task = {
            id: Date.now(),
            title,
            description,
            deadline,
            category,
            completed: false
        };

        tasks.push(task);
        saveTasks();
        renderTasks();
        addTaskForm.reset();
    });

    function loadTasks() {
        const storedTasks = localStorage.getItem(`tasks_${currentUser}`);
        if (storedTasks) {
            tasks = JSON.parse(storedTasks);
        } else {
            tasks = [];
        }
        renderTasks();
    }

    function saveTasks() {
        localStorage.setItem(`tasks_${currentUser}`, JSON.stringify(tasks));
    }

    function renderTasks() {
        tasksContainer.innerHTML = '';
        tasks.forEach(task => {
            const taskElement = document.createElement('div');
            taskElement.className = `task ${task.completed ? 'completed' : ''}`;
            taskElement.innerHTML = `
                <div class="task-header">
                    <h3>${task.title}</h3>
                    <div class="task-actions">
                        <button class="edit-btn" data-id="${task.id}">Edit</button>
                        <button class="delete-btn" data-id="${task.id}">Delete</button>
                        <button class="complete-btn" data-id="${task.id}">${task.completed ? 'Unmark' : 'Complete'}</button>
                    </div>
                </div>
                <p>${task.description || 'No description'}</p>
                <p>Deadline: ${task.deadline || 'No deadline'}</p>
                <p>Category: ${task.category || 'No category'}</p>
            `;
            tasksContainer.appendChild(taskElement);
        });

        // Add event listeners to buttons
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', editTask);
        });
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', deleteTask);
        });
        document.querySelectorAll('.complete-btn').forEach(btn => {
            btn.addEventListener('click', toggleComplete);
        });
    }

    function editTask(e) {
        const id = parseInt(e.target.dataset.id);
        const task = tasks.find(t => t.id === id);
        if (task) {
            document.getElementById('task-title').value = task.title;
            document.getElementById('task-description').value = task.description;
            document.getElementById('task-deadline').value = task.deadline;
            document.getElementById('task-category').value = task.category;

            // Remove the task and let the form submit add it back
            tasks = tasks.filter(t => t.id !== id);
            saveTasks();
            renderTasks();
        }
    }

    function deleteTask(e) {
        const id = parseInt(e.target.dataset.id);
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
    }

    function toggleComplete(e) {
        const id = parseInt(e.target.dataset.id);
        const task = tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        }
    }
});
