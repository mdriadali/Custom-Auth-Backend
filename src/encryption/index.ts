import crypto from 'crypto'
import { config } from 'dotenv'
config()
// KEY => 32 Byets Base -64 --> Convert into Buffer --> env --> Base64 -->Buffer
// KEY => 16 Byets Base -64 --> Convert into Buffer --> dynamic  -->  Buffer

const key = Buffer.from(process.env.JWT_SECRET_KEY!, "hex")
const iv = crypto.randomBytes(16)
const algorithm='aes-256-cbc'

 export const encryptData = (data:string) => {

    const cipher = crypto.createCipheriv(algorithm, key, iv)
    let encrypted=cipher.update(data,'utf8','hex')
    encrypted+=cipher.final('hex')

    return encrypted
}


export const decryptData =(encrypted:string)=>{

    const deCipher=crypto.createDecipheriv(algorithm,key,iv)
    let decrypted=deCipher.update(encrypted,'utf8','hex')
    decrypted+=deCipher.final('utf8')

    return decrypted
}