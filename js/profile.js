
const editBtn=document.getElementById("editBtn");
const nameInput=document.getElementById("studentName");
const headerUser=document.getElementById("headerUser");

let editMode=false;

if(editBtn){
 editBtn.onclick=()=>{
   editMode=!editMode;

   if(editMode){
     nameInput.disabled=false;
     editBtn.textContent="Save";
   }else{
     nameInput.disabled=true;
     editBtn.textContent="Edit";
     headerUser.textContent=nameInput.value;
     alert("Profile Updated Successfully");
   }
 };
}
