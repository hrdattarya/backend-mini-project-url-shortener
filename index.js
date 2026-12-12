const express=require("express")
const urlRoute=require('./routes/url')
const URL=require("./models/url")
const {connectToMongoDB}=require('./connect')
const app=express()

const PORT=8001

connectToMongoDB("mongodb://localhost:27017/short-url")
.then(()=>console.log("mongodb connected"));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));



app.use('/',urlRoute);
app.use('/url',urlRoute);


app.listen(PORT,()=>console.log(`server started at PORT: ${PORT}`))