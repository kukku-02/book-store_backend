const mongoose=require('mongoose')

mongoose.connect(process.env.DBconnectionString).then(res=>{
    console.log("MongoDB conncted...");
    
})
.catch(err=>{
    console.log("MongoDB connected Error"+err);
    
})