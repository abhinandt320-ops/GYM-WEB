// Check if user is logged in
if (!localStorage.getItem('memberLoggedIn')) {
    window.location.href = 'login.html';
}

// Set member name
const memberEmail = localStorage.getItem('memberEmail');
if (memberEmail) {
    const name = memberEmail.split('@')[0];
    const memberNameEl = document.getElementById('memberName');
    if (memberNameEl) {
        memberNameEl.textContent = name.charAt(0).toUpperCase() + name.slice(1);
    }
}

// Logout
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('memberLoggedIn');
        localStorage.removeItem('memberEmail');
        window.location.href = 'login.html';
    });
}

// Workout Form
const workoutForm = document.getElementById('workoutForm');
if (workoutForm) {
    workoutForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const date = document.getElementById('workoutDate').value;
        const type = document.getElementById('workoutType').value;
        const duration = document.getElementById('workoutDuration').value;

        // Create new workout entry
        const workoutHistory = document.querySelector('.workout-history');
        const newEntry = document.createElement('div');
        newEntry.className = 'workout-entry';
        newEntry.innerHTML = `
            <span class="workout-date">${new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            <span class="workout-type">${type}</span>
            <span class="workout-duration">${duration} min</span>
        `;

        workoutHistory.insertBefore(newEntry, workoutHistory.firstChild);

        alert('Workout logged successfully!');
        workoutForm.reset();
    });
}

// Measurement Form
const measurementForm = document.getElementById('measurementForm');
if (measurementForm) {
    measurementForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const date = document.getElementById('measurementDate').value;
        const weight = document.getElementById('weight').value;
        const bodyFat = document.getElementById('bodyFat').value;

        // Create new measurement entry
        const tbody = document.querySelector('.measurement-history tbody');
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td>${new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
            <td>${weight} lbs</td>
            <td>${bodyFat}%</td>
            <td>-</td>
        `;

        tbody.insertBefore(newRow, tbody.firstChild);

        alert('Measurement logged successfully!');
        measurementForm.reset();
    });
}

// Upload Photo Button
const uploadPhotoBtn = document.getElementById('uploadPhotoBtn');
if (uploadPhotoBtn) {
    uploadPhotoBtn.addEventListener('click', () => {
        alert('Photo upload feature coming soon! This would open a file picker to upload progress photos.');
    });
}
