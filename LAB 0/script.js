// Class Creation
class Student {
    constructor(name) {
        this.name = name;
        this.isPresent = null; // null represents unmarked status
    }
}

// DOM Elements
const studentNameInput = document.getElementById('studentName');
const addBtn = document.getElementById('addBtn');
const studentList = document.getElementById('studentList');

// Event Listener for Add Button
addBtn.addEventListener('click', function() {
    const name = studentNameInput.value.trim();

    // Empty input validation
    if (name === '') {
        alert('Please enter a student name.');
        return;
    }

    // Instantiate a new Student object
    const student = new Student(name);
    
    // Log the object to console to verify
    console.log("Added:", student);

    // Create the <li> element
    const li = document.createElement('li');

    // Span for the student's name and status text
    const infoSpan = document.createElement('span');
    infoSpan.className = 'student-info';
    infoSpan.textContent = student.name;

    // Div to hold the action buttons
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'actions';

    // Create Present, Absent, and Remove buttons
    const presentBtn = document.createElement('button');
    presentBtn.textContent = 'Mark Present';
    presentBtn.className = 'btn-present';

    const absentBtn = document.createElement('button');
    absentBtn.textContent = 'Mark Absent';
    absentBtn.className = 'btn-absent';

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'btn-remove';

    // Button Event Listeners
    presentBtn.addEventListener('click', () => {
        student.isPresent = true;
        infoSpan.innerHTML = `${student.name} <span class="status-present">(Present)</span>`;
        li.className = 'item-present';
        console.log("Updated:", student);
    });

    absentBtn.addEventListener('click', () => {
        student.isPresent = false;
        infoSpan.innerHTML = `${student.name} <span class="status-absent">(Absent)</span>`;
        li.className = 'item-absent';
        console.log("Updated:", student);
    });

    removeBtn.addEventListener('click', () => {
        li.remove();
        console.log("Removed:", student.name);
    });

    // Append buttons to the actions div
    actionsDiv.appendChild(presentBtn);
    actionsDiv.appendChild(absentBtn);
    actionsDiv.appendChild(removeBtn);

    // Append info and actions to the list item
    li.appendChild(infoSpan);
    li.appendChild(actionsDiv);

    // Append the complete list item to the unordered list
    studentList.appendChild(li);

    // Clear the input field
    studentNameInput.value = '';
});