
function showPage(pageId) {
  
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

  
    document.getElementById(pageId).classList.add('active');
}

const mainForm = document.getElementById('mainForm');
const tableBody = document.getElementById('dataTableBody');

mainForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${name}</td>
        <td>${email}</td>
        <td>${message}</td>
        <td><button class="delete-btn">Delete</button></td>
    `;

    tableBody.appendChild(row);


    mainForm.reset();


    row.querySelector('.delete-btn').addEventListener('click', function() {
        row.remove();
    });
});