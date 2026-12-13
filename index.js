const express=require("express")
const path=require("path")
const cookieParser=require("cookie-parser")

//requiring all admin creater middlewares
const{restrictToLoggedinUserOnly,checkAuth}=require('./middlewares/auth')

//connectiont to mongodb
const {connectToMongoDB}=require('./connect')

const app=express()

//all routes
const urlRoute=require('./routes/url')
const URL=require("./models/url")
const staticRoute=require('./routes/staticRouter')
const userRoute=require('./routes/user')

const PORT=8001

connectToMongoDB("mongodb://localhost:27017/short-url")
.then(()=>console.log("mongodb connected"));

app.set("view engine","ejs");
app.set('views',path.resolve("./views"))


app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser())



// app.use('/',urlRoute);
app.use('/url',restrictToLoggedinUserOnly, urlRoute);
app.use('/',checkAuth,staticRoute);
app.use('/user',userRoute);


app.listen(PORT,()=>console.log(`server started at PORT: ${PORT}`))