const columns = [
  { id: "todo", title: "Todo" },
  { id: "doing", title: "Doing" },
  { id: "done", title: "Done" }
];
const state = {
  todo: [],
  doing: [],
  done: []
};
const app = document.querySelector('#app');
//crate 3 columns based on columns array
columns.forEach(col => {
  const column = document.createElement('section');
  column.classList.add('column');
  column.dataset.columnId = col.id;
  
  const header = document.createElement('header');
  header.classList.add('column__header');
  
  const title = document.createElement('h2');
  title.classList.add('column__title');
  title.textContent = col.title;
  
  const button = document.createElement('button');
  button.classList.add('column__add-btn');
  button.textContent = '+ Add Task';
  button.type = 'button';
  
  const tasksContainer = document.createElement('div');
  tasksContainer.classList.add('column__tasks');
  header.append(title, button);
  column.append(header, tasksContainer);
  app.appendChild(column);
});

//Load state from localStorage if exists
const saved = localStorage.getItem('kanban');
if (saved) {
  const parsed = JSON.parse(saved);
  Object.assign(state, parsed);
}
columns.forEach(col => renderColumn(col.id));

//FUNCTIONS
const findTaskAndColumn = (e)=>{
const taskEl = e.target.closest('.task');
const id = Number(taskEl.dataset.id);
const columnId = e.target.closest('.column').dataset.columnId;
return {id,columnId}
}
function addTask(e) {
const columnId = e.target.closest('.column').dataset.columnId;
 //data-column-id="doing"
const text = prompt('Enter task');
  if (!text || !text.trim()) return;

  const taskObj = {
  id: Date.now(),
  text: text.trim()
}
state[columnId].push(taskObj);
localStorage.setItem('kanban', JSON.stringify(state));
renderColumn(columnId)
}
function renderColumn(columnId) {
  //clear the tasksContainer
  const tasksContainer = document.querySelector(`[data-column-id="${columnId}"] .column__tasks`);
    if (!tasksContainer) return;
    tasksContainer.innerHTML=''
 state[columnId].forEach((task)=>{
const taskEl = document.createElement('div');
taskEl.classList.add('task');
taskEl.dataset.id = task.id;// id: Date.now()
taskEl.draggable = true;
const taskActions = document.createElement('div');
taskActions.classList.add('task__actions');

const taskSpan = document.createElement('span');
taskSpan.textContent = task.text;
taskSpan.classList.add('task__text');
const taskDeleteBtn = document.createElement('button');
taskDeleteBtn.textContent = '✕';
taskDeleteBtn.classList.add('task__delete-btn');
const editTaskBtn = document.createElement('button')

editTaskBtn.textContent = '✎';
editTaskBtn.classList.add('task__edit-btn');

taskEl.appendChild(taskSpan);
taskActions.appendChild(editTaskBtn);
taskActions.appendChild(taskDeleteBtn);
taskEl.appendChild(taskActions);
tasksContainer.appendChild(taskEl);
 }) 
}
function  deleteTask(e){
const {id,columnId} = findTaskAndColumn(e)
const updatedTasks = state[columnId].filter(taskObj=>id!==taskObj.id)
state[columnId] = updatedTasks
localStorage.setItem('kanban', JSON.stringify(state));
renderColumn(columnId);
}
function editTask(e){
const {id,columnId} = findTaskAndColumn(e)
  const currentTask = state[columnId].find(t => t.id === id);

const text = prompt('Edit task', currentTask.text);
  if (!text || !text.trim()) return;

const  updatedTasks = state[columnId].map(task => {
  if (task.id === id) {
    return {
      ...task,
      text: text.trim()
    };
  }
  return task;
});
state[columnId] =  updatedTasks;
localStorage.setItem('kanban', JSON.stringify(state));
renderColumn(columnId);
}
function  handleDragStart(e){
 const taskEl = e.target.closest('.task')
 if(!taskEl) return;
 const taskId= taskEl.dataset.id;

 const sourceColumnId = e.target.closest('.column').dataset.columnId;
   e.dataTransfer.setData('taskId', taskId);
  e.dataTransfer.setData('sourceColumnId', sourceColumnId);
}
function handleDragOver(e) {
  if (e.target.closest('.column')) {
    e.preventDefault();
  }
}
function handleDrop(e){
  const targetColumn = e.target.closest('.column');
  if (!targetColumn) return;
e.preventDefault();
const targetColumnId = targetColumn.dataset.columnId;
const taskId = Number(e.dataTransfer.getData('taskId'));
const sourceColumnId = e.dataTransfer.getData('sourceColumnId');

  if (!taskId || !sourceColumnId) return;

  if (sourceColumnId === targetColumnId) return;
const taskToMove = state[sourceColumnId].find(task=>task.id===taskId)
if(!taskToMove) return
state[sourceColumnId]=state[sourceColumnId].filter(task=>task.id!==taskId)
state[targetColumnId].push(taskToMove)

  saveState();

 renderColumn(sourceColumnId);
  renderColumn(targetColumnId);
}

function saveState() {
  localStorage.setItem('kanban', JSON.stringify(state));
}
//EVENTS

app.addEventListener('click', function(e) {
  if (e.target.classList.contains('column__add-btn')) {
    addTask(e);
  }
  if (e.target.classList.contains('task__delete-btn')) {
    deleteTask(e);
  }
   if (e.target.classList.contains('task__edit-btn')) {
    editTask(e);
  }
});

app.addEventListener('dragstart', function (e) {
if (e.target.classList.contains('task')) {
  handleDragStart(e);
}
});
app.addEventListener('dragover', handleDragOver);
app.addEventListener('drop', handleDrop);