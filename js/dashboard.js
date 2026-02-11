
const stats=[
 {t:"Courses",v:4},
 {t:"Assignments",v:2},
 {t:"Attendance",v:"92%"},
 {t:"GPA",v:"8.4"}
];

const container=document.getElementById("dashboardCards");
if(container){
 stats.forEach(s=>{
   const d=document.createElement("div");
   d.className="card";
   d.innerHTML=`<h3>${s.t}</h3><p>${s.v}</p>`;
   container.appendChild(d);
 });
}
