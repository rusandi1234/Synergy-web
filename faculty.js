alert("faculty.js loaded");
let students = [];

fetch("getstudents.php")
.then(response => response.json())
.then(data => {

    students = data;

    loadStudents();

});

function loadStudents(){

let table =
document.getElementById(
"facultyStudentTable"
);

table.innerHTML = "";

students.forEach(student=>{

table.innerHTML += `

<tr>

<td>${student.studentId}</td>
<td>${student.name}</td>
<td>${student.degree}</td>
<td>${student.skill}</td>
<td>${student.availability}</td>
<td>${student.role}</td>
<td>
<a href="${student.evidence}" target="_blank">
View Evidence
</a>
</td>

</tr>

`;

});

}



function generateTeams(){

if(students.length === 0){

alert(
"No students available!"
);

return;

}

// Shuffle students
students.sort(
() => Math.random() - 0.5
);

let teams = [];

for(
let i=0;
i<students.length;
i+=4
){

let team =
students.slice(i,i+4);

teams.push(team);

}

localStorage.setItem(
"teams",
JSON.stringify(teams)
);

document.getElementById(
"teamCount"
).innerText =
teams.length;

alert(
"Teams Generated Successfully!"
);

window.location =
"teams.html";

}// Dashboard Statistics

let teams =
JSON.parse(
localStorage.getItem("teams")
) || [];

document.getElementById(
"teamCount"
).innerText =
teams.length;

let conflictCount = 0;

teams.forEach(team => {

let leaders =
team.filter(
s => s.role === "Team Leader"
);

if(leaders.length > 1){
conflictCount++;
}

if(leaders.length === 0){
conflictCount++;
}

let developers =
team.filter(
s => s.role === "Developer"
);

if(developers.length === 0){
conflictCount++;
}

let roles =
team.map(
s => s.role
);

let uniqueRoles =
[...new Set(roles)];

if(uniqueRoles.length < roles.length){
conflictCount++;
}

});

document.getElementById(
"conflictCount"
).innerText =
conflictCount;