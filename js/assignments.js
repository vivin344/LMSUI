
const assignments=[
 {title:"JS Project",status:"Pending"},
 {title:"DB Assignment",status:"Completed"}
];

const list=document.getElementById("assignmentList");
if(list){
 assignments.forEach(a=>{
   const d=document.createElement("div");
   d.className="card";
   d.innerHTML=`<h3>${a.title}</h3><p class="status ${a.status.toLowerCase()}">${a.status}</p>`;
   list.appendChild(d);
 });
}
