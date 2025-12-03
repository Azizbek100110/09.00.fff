const newTaskInput=document.getElementById('newTask');
const tasklist=document.getElementById('taskList');

function addTask(){
    const taskText=newTaskInput.value.trim();
    if(taskText !== ''){
        const listItem=document.createElement('li');
        listItem.innerHTML=`
        <span> ${taskText}</span>
        <button class="delete-btn" onclick="deleteTask(this)">O'chirish</button>
        `;
        tasklist.appendChild(listItem);
        newTaskInput.value='';
    }
}

function deleteTask(button){
    const listItem=button.parentNode;
    tasklist.removeChild(listItem);
}

tasklist.addEventListener('click',function(event){
    if(event.target.tagName==='SPAN'){
        event.target.classList.toggle('complate');
    }
})