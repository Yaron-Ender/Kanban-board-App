const columns = [
  { id: "todo", title: "Todo" },
  { id: "doing", title: "Doing" },
  { id: "done", title: "Done" }
];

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
  console.log(button);
  button.classList.add('column__add-btn');
  button.textContent = '+ Add Task';
  button.type = 'button';
  
  
  const tasksContainer = document.createElement('div');
  tasksContainer.classList.add('column__tasks');

  header.append(title, button);
  column.append(header, tasksContainer);
  app.appendChild(column);
});