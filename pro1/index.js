// encrypt and decrypt a problem statement and options using AES-256-CBC

const crypto = require('crypto');

const PROBLEM_STATEMENT = ' What is 2+2?';
const op1 = '4';
const op2 = '5';
const op3 = '6';
const op4 = '7';

function encrypt (text, key , iv){
    const algo = 'aes-256-cbc';
    const cipher = crypto.createCipheriv(algo, key, iv);
    let encrypted = cipher.update(text, 'utf-8', 'hex');
    encrypted += cipher.final('hex');
    return encrypted;
}

function decrypt (encrypted, key, iv){
    const algo = 'aes-256-cbc';
    const decipher = crypto.createDecipheriv(algo, key, iv);
    let decrypted = decipher.update(encrypted, 'hex', 'utf-8');
    decrypted += decipher.final('utf-8');
    return decrypted;
}

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const encryptedProblem = encrypt(PROBLEM_STATEMENT, key, iv);
const encryptedOp1 = encrypt(op1, key, iv);
const encryptedOp2 = encrypt(op2, key, iv);
const encryptedOp3 = encrypt(op3, key, iv);
const encryptedOp4 = encrypt(op4, key, iv);

console.log('Encrypted Problem:', encryptedProblem);
console.log('Encrypted Option 1:', encryptedOp1);
console.log('Encrypted Option 2:', encryptedOp2);
console.log('Encrypted Option 3:', encryptedOp3);
console.log('Encrypted Option 4:', encryptedOp4);

const decryptedProblem = decrypt(encryptedProblem, key, iv);
const decryptedOp1 = decrypt(encryptedOp1, key, iv);
const decryptedOp2 = decrypt(encryptedOp2, key, iv);
const decryptedOp3 = decrypt(encryptedOp3, key, iv);
const decryptedOp4 = decrypt(encryptedOp4, key, iv);    

console.log('Decrypted Problem:', decryptedProblem);
console.log('Decrypted Option 1:', decryptedOp1);
console.log('Decrypted Option 2:', decryptedOp2);
console.log('Decrypted Option 3:', decryptedOp3);
console.log('Decrypted Option 4:', decryptedOp4);
