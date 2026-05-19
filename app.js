const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

addBtn.addEventListener('click', function() {
    const taskText = taskInput.value.trim();
    
    if (taskText !== "") {
        const li = document.createElement('li');
        li.textContent = taskText;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'X';
        deleteBtn.style.backgroundColor = '#dc3545';
        deleteBtn.style.marginLeft = '10px';
        
        deleteBtn.addEventListener('click', function() {
            taskList.removeChild(li);
        });
        
        li.appendChild(deleteBtn);
        // ----------------------------------------

        taskList.appendChild(li);
        taskInput.value = "";
    }
});