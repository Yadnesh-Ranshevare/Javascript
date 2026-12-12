import crypto from "crypto";    // inbuilt node module for cryptography

const SECRET = "my-secret-key";

// Encode data into Base64URL
function encode(data) {
    return Buffer.from(JSON.stringify(data)).toString("base64url");
}

// Generate signature using HMAC SHA256
function generateSignature(data) {
    return crypto.createHmac("sha256", SECRET).update(data).digest("base64url");
}

// Generate JWT
function generateJWT(payload) {
    const header = {
        alg: "HS256",
        typ: "JWT",
    };

    // Encode header and payload
    const encodedHeader = encode(header);
    const encodedPayload = encode(payload);

    // Combine header and payload
    const data = encodedHeader + "." + encodedPayload;

    // Generate signature using secret key
    const signature = generateSignature(data);

    // Return final JWT
    return data + "." + signature;
}

// Verify JWT
function verifyJWT(token) {
    // Split token into parts
    const [header, payload, signature] = token.split(".");

    // Combine header and payload
    const data = header + "." + payload;
    
    // Generate signature again
    const newSignature = generateSignature(data);

    // Compare signatures
    if (signature !== newSignature) {
        return "Invalid Token!";
    }

    // Decode payload
    return JSON.parse(Buffer.from(payload, "base64url").toString());
}

// Testing
const user = {
    id: 101,
    name: "Yadnesh",
    role: "admin",
};

const token = generateJWT(user);

console.log("JWT:", token); 
// output: JWT: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTAxLCJuYW1lIjoiWWFkbmVzaCIsInJvbGUiOiJhZG1pbiJ9.NlsrqNFS_yjikTXRW5Z1hGCDKPSwauHWhj6nKG1Ce6M

console.log("Verified:", verifyJWT(token));
// output: Verified: { id: 101, name: 'Yadnesh', role: 'admin' }
