/*Cryptography means protecting data from unauthorized access it helps with data security authentication privacy 

Types of Cryptography

a)Hadhing (one way): HAshing converts data into a fixed lenght of string cannot be reversed and used for password and file integrity verification
b)Encryption:It converts data into secret forms and can be decrypted using a key ,use for secure msg's ,payment data ,tokens.

##Crypto module:

**Hashing Example:**

*/
const crypto = require('crypto');
const data = "Oppenheimer";
const hash = crypto.createHash('SHA256').update(data).digest('hex');
console.log('hash',hash);


const password= 'mypossword'
const hashedPassword= crypto.createHash('SHA256').update(password).digest('hex')
console.log('Hashed Password',hashedPassword)

//**Encryption Example:**
const algorihm = 'aes-256-cbc';

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const cipher = crypto.createCipheriv(algorihm,key,iv);
let encrypted = cipher.update('Secret Message','utf8','hex');
encrypted+=cipher.final('hex');
console.log('Encrypted:',encrypted);

const decipher = crypto.createDecipheriv(algorihm,key,iv);
let decrypted = decipher.update(encrypted, 'hex', 'utf8');

decrypted+=decipher.final('utf-8')
console.log('Decrypted:',decrypted);
