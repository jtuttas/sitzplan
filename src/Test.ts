import * as NodeRSA from 'node-rsa';

const key = new NodeRSA('-----BEGIN RSA PRIVATE KEY-----REMOVED-----END RSA PRIVATE KEY-----');
 
const text = 'Hello RSA!';
const encrypted = key.encrypt(text, 'base64');
console.log('encrypted: ', encrypted);
const decrypted = key.decrypt(encrypted, 'utf8');
console.log('decrypted: ', decrypted);
//const d2 = key.decrypt("J3Tb5Ch6a6yVgfofsJo7Zj2fUCpsD2Zwhh59aPTXQDk0BNG1KiCv9O7LKHvZg3U+epbFLQ5NtX2DLyI2oJ5nwQ==", 'utf8');
//console.log('decrypted: ', decrypted);