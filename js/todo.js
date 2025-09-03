const loadToDo = () => {
    fetch("https://jsonplaceholder.typicode.com/todos")
        .then(res => res.json())
        .then(data => displayToDo(data))
        .catch(error => console.log("Error: ", error))
}

const displayToDo = (data) => {
    const todoContainer = document.getElementById("todo-container");
    todoContainer.innerHTML = "";
    data.forEach(el => {
        const todoCard = document.createElement("div");
        todoCard.innerHTML = `
            <div class="todo-card">
                <p>${
                    el.completed == true? 
                    `<i class="fa-solid fa-square-check"></i>` 
                    : `<i class="fa-regular fa-square-check"></i>` 
                }  </p>
                <h4>${el.title}</h4>
            </div>
        `;
        todoContainer.appendChild(todoCard);
    })
}

loadToDo();