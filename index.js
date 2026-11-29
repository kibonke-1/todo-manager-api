import express, { request, response } from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let todos =[
    {id: 1, title: "Monday is physical class", completed:false },
    {id: 2, title: "Tuesday i will do onlineclass", completed:false},
    {id: 3, title: "Ihave work to do this weekend", completed:true},
    {id: 4, title: "We have group in this coming week", completed:false},
    {id: 5, title: "End of the work", completed:true},
    {id: 6, title: "It's weekend.....", completed:true},
];

const SendError = (request, status, message) => {
    return request.status(status).json({error: message});
};

app.get("/todos", (request,response) => {
    response.status(200).json(todos);
});

app.get("/todos/:id", (request,response) =>{
    const id = Number(request.params.id);
    const todo = todos.find((item) => item.id === id);

    if (!todo) {
        return SendError(response, 404, "Todo not found");
    }
    response.status(200).json(todo);
});


app.post("/todos", (request, response) =>{
    
    const newTodo = {
        id: todos.length > 0? Math.max(...todos.map(task => task.id)) +1 : 1,
        title: request.body,
        status: request.body.status
    }

    todos.push(newTodo);

    response.status(201).json({
        message: "Now is sucessfully created",
        todo: newTodo,
    });

});

app.patch("/todos/:id", (request,response) =>{
    const id = Number(request.params.id);

    const updatedTodos = todos.find(todos => todos.id === id);

    if(!todos){
        return response.status(404).json({message: "Not found"});
    }
    Object.assign(todos, request.body);

    response.json({
        message: "Successfully updated",
        todos: updatedTodos,
    });
});


app.delete("/todos/:id", (request, response) =>{
    const id = Number(request.params.id);

    const removeTodos = todos.findIndex(todos => todos.id ===id);

    if(removeTodos === -1){
        return response.status(404).json({message:"Doesn't exist"});
    
    }

    const deletedTodos = todos.splice(removeTodos, 1);

    response.json({
        message: "Successfully done",
        todos: deletedTodos[0]
    });
});


app.put("/todos/:id", (request, response) =>{

    const id = Number(request.params.id);
    const index = todos.findIndex((todos) => todos.id === id);

    if(index === -1){
        return response.status(404).json({message:"error"});
    }

    todos[index] = {
        id,
        title: request.body.title,
        completed: Boolean(request.body.completed),
    };

    response.json({
        message: "Done",
        todos: todos[index],
    });

});




app.listen(PORT, () => {
    console.log(`Server is running`)
});


