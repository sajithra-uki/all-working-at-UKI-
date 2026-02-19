import user from "../model/userModules.js";

export const create = async(req,res)=>{
    try{
        const userData =new user(req.body);
        const{email}= userData;
        const userExit =await user.findOne({email});
        if (userExit){
            return res.status(400).json(savedUser);
        }
    }catch(error){
        res.status(500).json({error:"internal saver error"})
    }
}

export const fetch = async(req,res)=>{
    try{
        return res.json("Hello World");

    }catch(error){
        res.status(500).json({error:"not defined"});
    }
}