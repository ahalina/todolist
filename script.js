
let tasks = [];
let currentEditIndex = -1;


function updateStats() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const pendingTasks = totalTasks - completedTasks;

    document.getElementById('total-tasks').textContent = totalTasks;
    document.getElementById('completed-tasks').textContent = completedTasks;
    document.getElementById('pending-tasks').textContent = pendingTasks;
}


function displayTasks() {
    const tasksContainer = document.getElementById('tasks-container');


    const sortedTasks = [...tasks].sort((a, b) => {
        if (a.completed && !b.completed) return 1;
        if (!a.completed && b.completed) return -1;
        return 0;
    });

    if (sortedTasks.length === 0) {
        tasksContainer.innerHTML = `
            <div class="empty-state">
                <div class="icon">📝</div>
                <h3>Нет задач</h3>
                <p>Нажмите "Добавить задачу" чтобы создать первую задачу</p>
            </div>
        `;
    } else {
        tasksContainer.innerHTML = '';

        sortedTasks.forEach((task, displayIndex) => {
            const originalIndex = tasks.indexOf(task);
            const taskElement = document.createElement('div');
            taskElement.className = `task ${task.completed ? 'completed' : ''}`;


            const createdDate = task.createdAt ? new Date(task.createdAt).toLocaleDateString('ru-RU') : 'Сегодня';

            taskElement.innerHTML = `
                <div class="task-content">
                    <div class="task-title">${task.title}</div>
                    <div class="task-detail">${task.detail}</div>
                    <div class="task-meta">
                        <span>📅 ${createdDate}</span>
                        ${task.completed ? '<span>✅ Выполнено</span>' : '<span>⏳ В процессе</span>'}
                    </div>
                </div>
                <div class="task-actions">
                    <button class="icon-btn edit-btn" onclick="openEditModal(${originalIndex})" title="Редактировать">
                        ✏️
                    </button>
                    <button class="icon-btn complete-btn" onclick="toggleTaskStatus(${originalIndex})" title="${task.completed ? 'Отметить невыполненной' : 'Отметить выполненной'}">
                        ${task.completed ? '↶' : '✓'}
                    </button>
                    <button class="icon-btn delete-btn" onclick="deleteTaskFromList(${originalIndex})" title="Удалить">
                        🗑️
                    </button>
                </div>
            `;

            tasksContainer.appendChild(taskElement);
        });
    }

    updateStats();
}


function openAddModal() {
    document.getElementById('add-modal').style.display = 'flex';
    document.getElementById('new-title').value = '';
    document.getElementById('new-detail').value = '';
    document.getElementById('new-title').focus();
}


function closeAddModal() {
    document.getElementById('add-modal').style.display = 'none';
}

// Функция для добавления новой задачи
function addTask() {
    const titleInput = document.getElementById('new-title');
    const detailInput = document.getElementById('new-detail');

    const title = titleInput.value.trim();
    const detail = detailInput.value.trim();

    if (title === '') {
        alert('Пожалуйста, введите название задачи');
        return;
    }


    tasks.unshift({
        title: title,
        detail: detail,
        completed: false,
        createdAt: new Date().toISOString()
    });


    closeAddModal();
    displayTasks();


    showNotification('Задача успешно добавлена!', 'success');
}


function openEditModal(index) {
    currentEditIndex = index;
    const task = tasks[index];

    document.getElementById('edit-title').value = task.title;
    document.getElementById('edit-detail').value = task.detail;
    document.getElementById('edit-modal').style.display = 'flex';
}


function closeEditModal() {
    document.getElementById('edit-modal').style.display = 'none';
    currentEditIndex = -1;
}


function updateTask() {
    if (currentEditIndex === -1) return;

    const title = document.getElementById('edit-title').value.trim();
    const detail = document.getElementById('edit-detail').value.trim();

    if (title === '') {
        alert('Пожалуйста, введите название задачи');
        return;
    }


    tasks[currentEditIndex] = {
        ...tasks[currentEditIndex],
        title: title,
        detail: detail,
        updatedAt: new Date().toISOString()
    };


    closeEditModal();
    displayTasks();

    showNotification('Задача обновлена!', 'success');
}


function deleteTaskFromList(index) {
    if (confirm('Вы уверены, что хотите удалить эту задачу?')) {
        const deletedTask = tasks[index];
        tasks.splice(index, 1);
        displayTasks();
        showNotification('Задача удалена', 'error');
    }
}


function toggleTaskStatus(index) {
    tasks[index].completed = !tasks[index].completed;
    tasks[index].updatedAt = new Date().toISOString();
    displayTasks();

    const message = tasks[index].completed ? 'Задача выполнена! 🎉' : 'Задача возвращена в работу';
    showNotification(message, 'success');
}


function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;


    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 1001;
        animation: slideInRight 0.3s ease;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
    `;

    document.body.appendChild(notification);


    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}




window.onclick = function (event) {
    const addModal = document.getElementById('add-modal');
    const editModal = document.getElementById('edit-modal');

    if (event.target === addModal) {
        closeAddModal();
    }
    if (event.target === editModal) {
        closeEditModal();
    }
}



tasks = [
    {
        title: "Купить продукты",
        detail: "Молоко, хлеб, яйца, фрукты и овощи",
        completed: false,
        createdAt: new Date().toISOString()
    },
    {
        title: "Сделать домашнее задание",
        detail: "Математика и физика на следующую неделю",
        completed: true,
        createdAt: new Date(Date.now() - 86400000).toISOString()
    },
    {
        title: "Встреча с друзьями",
        detail: "Кафе в центре города в 19:00",
        completed: false,
        createdAt: new Date().toISOString()
    }
];

displayTasks();