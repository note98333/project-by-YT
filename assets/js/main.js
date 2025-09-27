document.addEventListener('DOMContentLoaded', () => {
    const switches = document.querySelectorAll('.toggle-switch');

    switches.forEach(switchElement => {
        // Load saved state from local storage on page load
        const savedState = localStorage.getItem(switchElement.id);
        if (savedState === 'checked') {
            switchElement.checked = true;
        }

        // Add event listener to save state when toggled
        switchElement.addEventListener('change', (event) => {
            if (event.target.checked) {
                localStorage.setItem(event.target.id, 'checked');
            } else {
                localStorage.setItem(event.target.id, 'unchecked');
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // Get all checkbox inputs within the switch labels
    const switches = document.querySelectorAll('.switch input[type="checkbox"]');

    switches.forEach(switchInput => {
        switchInput.addEventListener('change', function() {
            // Log the status for demonstration purposes
            const settingName = this.closest('.setting-item').querySelector('span').textContent;
            if (this.checked) {
                console.log(`Setting "${settingName}" is ON`);
            } else {
                console.log(`Setting "${settingName}" is OFF`);
            }
        });
    });

    // Add click functionality for reply buttons (optional)
    const replyButtons = document.querySelectorAll('.reply-button');
    replyButtons.forEach(button => {
        button.addEventListener('click', () => {
            console.log("Reply button clicked!");
        });
    });
});

    function openNav() {
  document.getElementById("mySidenav").style.width = "340px";
}

function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Function for Edit button click (Authors Table)
    document.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const userName = event.target.closest('tr').querySelector('.user-name').textContent;
            alert(`You clicked Edit for user: ${userName}`);
        });
    });

    // 2. Function for More options button click (Projects Table)
    document.querySelectorAll('.more-btn').forEach(button => {
        button.addEventListener('click', () => {
            // In a real application, this would open a dropdown menu (e.g., delete, view details)
            alert('More options menu would open here.');
        });
    });

    // 3. Simple Search Input Interaction (optional)
    const searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('input', (event) => {
        const query = event.target.value.toLowerCase();
        console.log(`Searching for: ${query}`);
        // In a real application, you'd filter the table rows here.
    });
});