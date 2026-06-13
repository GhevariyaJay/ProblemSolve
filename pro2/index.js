const sss = require('shamir-secret-sharing');

const secret = Buffer.from('Encryption key');
const shares = sss.split(secret, { shares: 5, threshold: 4})
const smallershares = shares.slice(0,4);
const recovered = sss.combine(smallershares);

console.log(shares.map(x => x.Buffer));
console.log('Recovered secret:', recovered.toString());  //Encryption key

