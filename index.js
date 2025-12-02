const express = require("express");
const app = express();
const PORT = 8000;
require("ejs")
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }))

app.get("/", (req, res) => {
    return res.render("todo", { todos })
})
app.post("/add-task", (req, res) => {
    const newtask = req.body;
    todos.push(newtask);
    return res.redirect("/");

})
app.get("/delete-task", (req,res) => {
 let taskId =  req.query.todosId;
 let newTask = todos.filter(task => task.no != taskId);
todos = newTask;
return res.redirect('/')
})

app.get('/edit-task', (req,res) => {
   let taskId = req.query.todosId;

   const task = todos.find(task => task.no == taskId);
   return res.render("edit.ejs", { task, todos });

})
app.post("/edit-task", (req, res) => {
    console.log(req.body)
    const index = todos.findIndex(t => t.no == req.body.no);
    todos[index] = req.body;
    return res.redirect("/");
});


let todos = [
    // {
    //     no : 1,
    //     task: "sleeping",
    //     priority: "High"

    // },
    // {
    //     no : 2,
    //     task: "eating",
    //     priority: "Low"

    // },
    // {
    //     no : 3,
    //     task: "singing",
    //     priority: "Medium"

    // },
    // {
    //     no : 4,
    //     task: "reading",
    //     priority: "High"

    // },
]



app.listen(PORT, (err) => {
    if (err) {
        console.log("error server not running");
    } else {
        console.log("server is running");
        console.log(`click here : http://localhost:${PORT}`);
    }

})
