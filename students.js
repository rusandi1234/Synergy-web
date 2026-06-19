console.log("JS LOADED");
let students = [];

fetch("getstudents.php")
.then(response => response.json())
.then(data => {

    students = data;

    displayStudents();

});

function displayStudents(){

    let table =
    document.getElementById(
    "studentTable"
    );

    table.innerHTML = "";

    students.forEach(student => {

        table.innerHTML += `

        <tr>

        <td>${student.studentId}</td>
        <td>${student.name}</td>
        <td>${student.degree}</td>
        <td>${student.skill}</td>
        <td>${student.skillLevel}</td>
        <td>${student.evidence || "-"}</td>
        <td>${student.availability}</td>
        <td>${student.role}</td>

        <td>Database Record</td>

        </tr>

        `;

    });

}