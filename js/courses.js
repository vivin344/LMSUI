
const courses=[
 {name:"JavaScript",status:"Active"},
 {name:"Database Systems",status:"Completed"}
];

const list=document.getElementById("courseList");
if(list){
 courses.forEach(c=>{
   const d=document.createElement("div");
   d.className="card";
   d.innerHTML=`<h3>${c.name}</h3><p class="status ${c.status.toLowerCase()}">${c.status}</p>`;
   list.appendChild(d);
 });
}
