export const generateTTL=(tokenExp:number)=>{
    const currentTime=Math.floor(Date.now()/1000)
    const secoundsToExpire=tokenExp -currentTime

    return secoundsToExpire>0?secoundsToExpire:0
}

export const generateRedisKey=(userId:String)=>{


    return 'user'+userId
}
