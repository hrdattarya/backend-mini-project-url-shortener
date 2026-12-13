const {nanoid}=require("nanoid")
const URL=require('../models/url')

async function handleGenerateNewShortURL(req ,res){
        const body=req.body;
        console.log("Request body:", req.body);
        console.log("Content-Type:", req.headers["content-type"]);
        if(!body.url) return res.status(400).json({error:"url is required"});
        const shortID=nanoid(8);

        await URL.create({
            shortId:shortID,
            redirectURL:body.url,
            visitHistory:[],
            createdBy:req.user._id
        })
        return res.render('home',{
            id: shortID
        })
       
}

async function handleGetAnalytics(req,res){
    const shortId=req.params.shortId;
    const result= URL.findOne({shortId});
    return res.json({
        totalclicks:result.visitHistory.length,
        analytics:result.visitHistory
    })
}


async function handleRedirectUrl(req,res){
         const shortId=req.params.shortId;
       const entry= await URL.findOneAndUpdate(
            {shortId},
            {
                $push:{
                    visitHistory:{
                        time: new Date()
                    }
                }
            }
        )

        res.redirect(entry.redirectURL);
}

module.exports={handleGenerateNewShortURL,
    handleGetAnalytics,
    handleRedirectUrl
}