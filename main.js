const input = document.querySelector('.input');
const tasks = document.querySelector('.tasks');
const plus_sign = document.querySelector('.plus-sign');

let taskIdCounter = 0; // Initialize a counter for generating unique IDs

plus_sign.addEventListener('click', add_not);
input.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        add_not();
    }
});

// Check local storage for unchecked checkboxes on page load
window.addEventListener('load', function() {
    const uncheckedTasks = JSON.parse(localStorage.getItem('uncheckedTasks')) || [];
    uncheckedTasks.forEach(function(taskId) {
        const checkbox = document.getElementById(taskId);
        if (checkbox) {
            checkbox.checked = true; // Ensure checkbox is checked
            handleCheckboxChange({ target: checkbox }); // Update label's class
        }
    });
});

function add_not() {
    let task = `
        <div class="task">
            <input id="task-${taskIdCounter}" class="checkbox" type="checkbox">
            <label for="task-${taskIdCounter}">${input.value}</label>
        </div>
    `;

    if (input.value !== '') {
        tasks.innerHTML += task;
        input.value = '';
        taskIdCounter++; // Increment the counter for the next task

        // Loop over all checkboxes to attach event listener
        document.querySelectorAll('.checkbox').forEach(function(checkbox) {
            checkbox.addEventListener('change', handleCheckboxChange);
            if (!checkbox.checked) {
                handleCheckboxChange({ target: checkbox }); // Store unchecked checkbox immediately
            }
        });
    } else {
        window.alert('Please enter a task');
    }
}

function handleCheckboxChange(event) {
    const checkbox = event.target;
    const label = checkbox.nextElementSibling;

    if (checkbox.checked) {
        label.classList.add('checked');
        // Remove unchecked checkbox ID from local storage
        const uncheckedTasks = JSON.parse(localStorage.getItem('uncheckedTasks')) || [];
        const index = uncheckedTasks.indexOf(checkbox.id);
        if (index !== -1) {
            uncheckedTasks.splice(index, 1);
            localStorage.setItem('uncheckedTasks', JSON.stringify(uncheckedTasks));
        }
    } else {
        label.classList.remove('checked');
        // Store unchecked checkbox ID in local storage
        const uncheckedTasks = JSON.parse(localStorage.getItem('uncheckedTasks')) || [];
        if (!uncheckedTasks.includes(checkbox.id)) {
            uncheckedTasks.push(checkbox.id);
            localStorage.setItem('uncheckedTasks', JSON.stringify(uncheckedTasks));
        }
    }
}
