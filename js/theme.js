
const toggle=document.getElementById("themeToggle");
if(toggle){
 toggle.onclick=()=>{
   document.body.classList.toggle("dark");
   localStorage.setItem("theme",document.body.className);
 };
}
const saved=localStorage.getItem("theme");
if(saved) document.body.className=saved;
