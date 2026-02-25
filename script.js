const taskButton = document.getElementById('taskButton');
    taskButton.addEventListener('click', addTask);

    function addTask(){
        const taskBox = document.getElementById('taskBox');
        const task = taskBox.value
        if(task){
            const taskList = document.createElement('li');
            const clearButton = document.createElement('button' ,id = 'clearButton');
            clearButton.id = 'clearButton';
            clearButton.textContent = 'Clear Task';
            taskList.textContent = task;
            taskList.appendChild(clearButton);
            document.getElementById('listaDTasks').appendChild(taskList);
            document.getElementById('taskBox').value = ''
        } else {
            console.log('Please enter a task.');
        }
        const clearButtons = document.querySelectorAll('#clearButton');
        clearButtons.forEach(button => {
            button.addEventListener('click', function() {
                this.parentElement.remove();
            });
        });
    }