const columns = [
  { id: "todo", title: "Todo" },
  { id: "doing", title: "Doing" },
  { id: "done", title: "Done" }
];

const app = document.querySelector("#app");

columns.forEach(elem => {
  const column = document.createElement('div');
  
  column.innerHTML =`<section class='column' data-column-id=${elem.id}>
  <header class="column__header">
    <h2 class="column__title">${elem.title}</h2>
    <button class="column__add-btn" type="button">+ Add Task</button>
  </header>
  </section>`;
  app.appendChild(column);
});

