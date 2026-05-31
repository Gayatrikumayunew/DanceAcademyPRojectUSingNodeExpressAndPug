const express=require('express');
const path=require('path');
const fs=require('fs');
const app=express();
const port=2000;

app.use('/static',express.static('static'))
app.use(express.urlencoded())

app.set('view engine','pug')
app.set('views',path.join(__dirname,'views'))

app.get('/',(req,res)=>{
    const con="this is the best content on the internet so far";
    const params={'title':'pubg is the best game',"content":con}
    res.status(200).render('home.pug',params)
})
app.get('/contact',(req,res)=>{
      res.status(200).render('contact.pug')
})
app.get('/about',(req,res)=>{
      res.status(200).render('about.pug')
})

app.get('/services',(req,res)=>{
      res.status(200).render('services.pug')
})

app.get('/classinfo',(req,res)=>{
      res.status(200).render('classinfo.pug')
})


app.post('/contact',(req,res)=>{
    name=req.body.name;
   phone=req.body.phone;
   email=req.body.email;
   address=req.body.address;
   desc=req.body.desc;
let outputToWrite=`Name: ${name}
    Phone: ${phone}
    Email: ${email}
    Address: ${address}
    Description: ${desc}
    -----------------------------
    `;
    fs.appendFileSync('output.txt',outputToWrite)

    const param={'message':'Your form has submitted successfully'}
    res.status(200).render('contact.pug',param)
        // console.log(req.body)

})

app.listen(port,()=>{
    console.log(`the application started successfully on port ${port}`)

})