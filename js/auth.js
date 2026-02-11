
const loginBtn=document.getElementById("loginBtn");
if(loginBtn){
 loginBtn.onclick=()=>{
   const user=document.getElementById("username").value.trim();
   const pass=document.getElementById("password").value.trim();
   const error=document.getElementById("error");

   if(!user || !pass){
     error.textContent="All fields required";
     return;
   }

   window.location.href="dashboard.html";
 };
}
