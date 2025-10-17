

// let input = document.getElementById("input");
// let button = document.getElementById("button");
// let lists = document.getElementById("lists");

// let inputDel = document.getElementById("input-del");
// let buttonDel = document.getElementById("button-del");


// let TodoList = [];

// function AddTodo(task) {
//     let newTodo = {
//         id: TodoList.length + 1,
//         task: task
//     }
//     TodoList.push(newTodo);
//     input.value = "";
//     ShowTodos()
// }

// function ShowTodos() {
//     lists.innerHTML= "";
//     TodoList.map((p) => {
//         let pTag = document.createElement("p");
//         pTag.innerText=(`${p.id}. ${p.task}`);
//         lists.appendChild(pTag);
//     });
// }

// button.addEventListener("click", () => {
//     let task = input.value;
//     AddTodo(task);
// });

// function DeleteTodo(index) {
//     if (index < 1 || index > TodoList.length) {
//         alert("invalid Numbers");
//         return;
//     }
    
//     TodoList.splice(index - 1, 1);
//     TodoList = TodoList.map((item, i) => ({
//         id: i + 1,
//         task: item.task
//     }));
//     ShowTodos()
// }

// buttonDel.addEventListener("click", () => {
//     let index = parseInt(inputDel.value);
//     DeleteTodo(index);
//     inputDel.value = "";
// });

let input = document.getElementById("input");
let button = document.getElementById("button");
let lists = document.getElementById("lists");

let inputDel = document.getElementById("input-del");
let ButtonDel = document.getElementById("button-del");

let TodoList = [];

function AddTodo(task) {
    if (task === "" || task === undefined) {
        alert("Please give me a task");
        return;
    }
    newTodo = {
        id: TodoList.length + 1,
        task: task
    };
    TodoList.push(newTodo);
    input.value = "";
    showTodos();
}

button.addEventListener("click", () =>{
    let task = input.value;
    AddTodo(task);
})

function showTodos() {
    lists.innerHTML = "";
    TodoList.map((p) => {
        let pTag = document.createElement("p");
        pTag.innerText = (`${p.id}. ${p.task}`);
        lists.appendChild(pTag);

    })
}

function DeleteTodo(index) {
    if (index < 1 || index > TodoList.length) {
        alert("invalid Numbers");
        return;
    }
    if(isNaN(index)){
        alert ("Give me a input or number");
        return;
    }
    TodoList.splice(index - 1, 1);
    TodoList = TodoList.map((item, i) => ({
        id: i + 1,
        task: item.task
    }));
    showTodos();
}

ButtonDel.addEventListener("click", () => {
    let index = parseInt(inputDel.value)
    DeleteTodo(index);
    inputDel.value ="";
});