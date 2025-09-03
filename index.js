const express = require('express');
const app = express();
const path = require('path')
const port = 3000;
const { v4: uuidv4 } = require('uuid');
var methodOverride = require('method-override')

//middlewares
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"))
app.use(express.static(path.join(__dirname,"public")))
app.use(methodOverride('_method'));    //for patch request using method override package

let posts =[
    {
        id:uuidv4(),    
        username:"Rahul",
        content:"Web Development"
    },
    {
        id:uuidv4(),
        username:"Aman",
        content:"Hardwork is key to success"
    },
    {
        id:uuidv4(),
    username:"Karan",
    content:"Selected for my internship"
}]

app.get("/",(req,res)=>{
    res.send("<h1>Server is running</h1>")
})

app.get("/post",(req,res)=>{
    res.render("index.ejs",{posts})
})

app.get("/post/new",(req,res)=>{
    res.render("new.ejs")
})

app.post("/post",(req,res)=>{
    let {username,content}=req.body
    let id = uuidv4()
    posts.push({id,username,content})
    console.log(req.body)
    res.redirect("/post")
})

app.get('/post/:id',(req,res)=>{
    let {id}=req.params;
    // console.log(id)
    
    let post = posts.find((p)=> id ===p.id
        
    )
    if(post !=undefined){
          console.log(post)
    res.render("show.ejs",{post})
    }
    else{
        res.send("<h1>Page Not Found</h1>")
    }
})

app.patch('/post/:id',(req,res)=>{
    let {id}=req.params
    console.log(id)
    let newContent = req.body.content
    let posts = posts.find(p=> id==p.id)
    posts.content = newContent
    console.log(newContent)
   res.render("index.ejs",{posts})
})

app.get('/post/:id/edit',(req,res)=>{
    let {id}=req.params;
    let post = posts.find((p)=> id ==p.id)
    res.render('edit.ejs',{post})
})

app.delete('/post/:id',(req,res)=>{
    const {id} = req.params;
    posts = posts.filter((p)=> id !== p.id)
    
    res.render('index.ejs',{posts})
})

app.listen(port, () => {
    console.log(`Port is running at ${port}`);
});