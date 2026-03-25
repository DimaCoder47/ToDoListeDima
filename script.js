let todos = JSON.parse(localStorage.getItem('myTodoList')) || [];
renderTodos();
document.getElementById('todoField').focus(); 

document.getElementById('todoField').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addTodo();
    }
});

function addTodo() {
    const input = document.getElementById('todoField');
    const text = input.value.trim();

    if (text !== "") {
        todos.push(text);
        input.value = ""; 
        input.focus();
        saveAndRender();
    }
}

function addTodo() {
    const input = document.getElementById('todoField');
    const text = input.value.trim();

    if (text !== "") {
        todos.push(text);
        input.value = "";
        saveAndRender();
    }
}

function saveAndRender() {
    localStorage.setItem('myTodoList', JSON.stringify(todos));
    renderTodos();
}

function renderTodos() {
    const list = document.getElementById('todoList');
    list.innerHTML = "";

    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${todo}</span>
            <button class="delete-btn" onclick="deleteTodo(${index})">🗑️</button>
        `;
        list.appendChild(li);
    });
}

function deleteTodo(index) {
    const elements = document.querySelectorAll('li');
    elements[index].style.opacity = "0";
    elements[index].style.transform = "translateX(20px)";
    elements[index].style.transition = "all 0.3s";

    setTimeout(() => {
        todos.splice(index, 1);
        saveAndRender();
    }, 300);
}