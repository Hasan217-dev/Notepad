const express = require("express")
const path = require('path')
const fs = require('fs')
const { error } = require("console")
const app = express()

app.set("view engine" , 'ejs')
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(express.static(path.join(__dirname , 'public')));


app.get("/" , (req , res)=>{
    fs.readdir(`./files` , function(error , files){
        res.render('index' , {files : files})
    })
})

app.get('/file/:filename' , (req , res)=>{
    fs.readFile(`./files/${req.params.filename}` , 'utf-8' , (error , filedata)=>{
      res.render('show' , {filename : req.params.filename , filedata})
    })
})
  
 
app.get('/edit/:filename' , (req , res)=>{
  res.render('edit' , {filename : req.params.filename})
})

app.post('/edit' , (req , res)=>{
  fs.rename(`./files/${req.body.previous}` , `./files/${req.body.new}` , (error)=>{
    res.redirect('/')
  })
})


app.post('/create' , function(req , res) {
  const fileName = `${req.body.title.split(' ').join('')}.txt`;
  fs.writeFile(path.join(__dirname, "files", fileName), req.body.details,function(err){
      if(err) console.log(err);
      res.redirect("/");
    }
  );
});

app.listen(3000 , ()=>{
    console.log("server is listing on port 3000");
});