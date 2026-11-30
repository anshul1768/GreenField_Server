import bcrypt from "bcryptjs";


const hashPassword=async(plainPassword)=>{
    const Rounds=10;
    const hashedPassword=await bcrypt.hash(plainPassword,Rounds);
    console.log(hashedPassword)
    return hashedPassword;
}

const passwordCompare=async(hashedPassword,plainPassword)=>{
    if(await bcrypt.compare(plainPassword,hashedPassword)){
        return true;
    }
    else{
        return false;
    }
}

export {hashPassword,passwordCompare};