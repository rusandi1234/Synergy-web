let teams =
JSON.parse(
localStorage.getItem("teams")
) || [];

let container =
document.getElementById(
"conflictContainer"
);

if(teams.length === 0){

container.innerHTML = `

<div class="conflict-card">

<h2>No Teams Found</h2>

<p>
Generate teams first.
</p>

</div>

`;

}else{

teams.forEach((team,index)=>{

let conflicts = [];

// Team Leaders
let leaders =
team.filter(
student =>
student.role === "Team Leader"
);

if(leaders.length > 1){

conflicts.push(
"Multiple Team Leaders"
);

}

if(leaders.length === 0){

conflicts.push(
"No Team Leader Assigned"
);

}

// Developers
let developers =
team.filter(
student =>
student.role === "Developer"
);

if(developers.length === 0){

conflicts.push(
"No Developer Assigned"
);

}

// Designers
let designers =
team.filter(
student =>
student.role === "Designer"
);

if(designers.length === 0){

conflicts.push(
"No Designer Assigned"
);

}

// Duplicate Roles
let roles =
team.map(
student => student.role
);

let uniqueRoles =
[...new Set(roles)];

if(uniqueRoles.length < roles.length){

conflicts.push(
"Duplicate Roles Detected"
);

}

// Skill Diversity
let skills =
team.map(
student => student.skill
);

let uniqueSkills =
[...new Set(skills)];

if(uniqueSkills.length < 2){

conflicts.push(
"Low Skill Diversity"
);

}

// Missing Evidence
let missingEvidence =
team.filter(
student =>
!student.evidence
);

if(missingEvidence.length > 0){

conflicts.push(
`${missingEvidence.length} Member(s) Missing Evidence`
);

}

// Display Results
if(conflicts.length === 0){

container.innerHTML += `

<div class="success-card">

<h2>
✅ Team ${index+1}
</h2>

<p>
No conflicts detected.
</p>

<p>
Severity: None 🟢
</p>

</div>

`;

}else{

container.innerHTML += `

<div class="conflict-card">

<h2>
⚠ Team ${index+1}
</h2>

<ul>

${conflicts.map(
c => `<li>${c}</li>`
).join("")}

</ul>

<p>

Severity:

${
conflicts.length >= 4
? "Critical 🔴"
: conflicts.length >= 2
? "High 🟠"
: "Low 🟡"
}

</p>

</div>

`;

}

});

}