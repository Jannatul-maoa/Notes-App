let notes=
JSON.parse(
localStorage.getItem("notes")
) || [];

displayNotes();

function addNote(){

let noteInput=
document.getElementById(
"noteInput"
);

let text=
noteInput.value;

if(text===""){

alert(
"Please write something"
);

return;

}

notes.push(text);

localStorage.setItem(
"notes",
JSON.stringify(notes)
);

noteInput.value="";

displayNotes();

}

function displayNotes(){

let container=
document.getElementById(
"notesContainer"
);

container.innerHTML="";

notes.forEach(
(note,index)=>{

let div=
document.createElement("div");

div.className=
"note";

div.innerHTML=`

<span>${note}</span>

<button
class="deleteBtn"
onclick="deleteNote(${index})">

Delete

</button>

`;

container.appendChild(div);

});

}

function deleteNote(index){

notes.splice(index,1);

localStorage.setItem(
"notes",
JSON.stringify(notes)
);

displayNotes();

}