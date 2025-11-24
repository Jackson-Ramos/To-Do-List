const pendingTasksList = document.querySelector('#task-list-pending');
const completedTasksList = document.querySelector('#task-list-completed');
const messageError = document.querySelector('.input-container');

const taskInput = document.querySelector('#task-input');
const addTaskButton = document.querySelector('#add_task_button');

const tasksPendingList = ['Fazer almoço', 'Lavar louça'];
const tasksCompletedList = [];

function renderTasks(elements, listRender) {

    listRender.innerHTML = ''

    elements.forEach(t => {
        const task = document.createElement('li');
        task.classList.add('tasks')
        task.textContent = t;

        listRender.appendChild(task)
    })
}

addTaskButton.addEventListener('click', () => {

    const inputValue = taskInput.value.trim();

    if (inputValue.length === 0) {

        if (!document.querySelector('.error-message')) {

            const msg_error = document.createElement('p');
            msg_error.classList.add('error-message');
            msg_error.textContent = 'Por favor, insira uma tarefa válida.';
            messageError.appendChild(msg_error);

            return;
        }

        return;
    }

    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    tasksPendingList.push(inputValue);
    renderTasks(tasksPendingList, pendingTasksList);
    renderTasks(tasksCompletedList, completedTasksList);
    taskInput.focus();
    taskInput.value = '';
})


function main() {

    renderTasks(tasksPendingList, pendingTasksList);
    renderTasks(tasksCompletedList, completedTasksList);
}

main();