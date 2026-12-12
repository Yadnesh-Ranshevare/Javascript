# Content
1. [Introduction](#introduction)
2. [Coding Implementation](#coding-implementation)
3. [Structure of JWT Token](#structure-of-jwt-token)
4. [How Does JWT Provide Data Integrity?](#how-does-jwt-provide-data-integrity)
5. [Access Token VS Refresh Token](#access-token-vs-refresh-token)

---

# Introduction
JWT (JSON Web Token) is a compact, URL-safe token used to securely transmit information between a client and a server. It is commonly used for **authentication and authorization** in web applications.    

- It allows servers to identify authenticated users.
- It enables secure communication between clients and servers.
- It is digitally signed to ensure data integrity and authenticity.
- It helps implement stateless authentication, reducing the need for server-side session storage.

In simple terms, JWT allows a server to identify a user without asking them to log in with their password on every request.

> JWT is a token format, not an authentication architecture.

### How JWT works
Consider a login system in a MERN application.

<img src="./img/jwt-flow.png" style="width:500px"/>

1. **User Login:** Client sends email and password to the server.
2. **Backend Server:** Verifies credentials using the database.
3. **JWT Generated:** Server signs a token using a secret key.
4. **Token Sent to Client:** Client stores the token, commonly in an HttpOnly cookie.
5. **Subsequent API Requests:** Client sends the token with protected requests.
6. **Server Verifies JWT:** If token is valid, the server allows the request to proceed.

### Difference Between JWT and Session-Based Authentication

**1. session-based authentication:**
- when a user logs in, the server verifies the credentials and creates a session containing the user's information. 
- The server stores this session in its memory or database and sends a unique Session ID to the client. 
- The client sends this Session ID with every subsequent request, and the server uses it to identify and authenticate the user.

**2. JWT-based authentication:**
- when a user logs in, the server verifies the credentials and generates a digitally signed JWT containing user-related information. 
- The client stores this token and sends it with every subsequent request. 
- The server verifies the token's signature and expiration to authenticate the user without needing to store session information.

**Key Difference:** Session-based authentication relies on server-side session storage, whereas JWT-based authentication relies on client-held, digitally signed tokens that can be independently verified by the server.

| JWT                                     | Session                                 |
| --------------------------------------- | --------------------------------------- |
| Token-based                             | Session-based                           |
| Usually stateless                       | Server maintains session state          |
| Client stores token                     | Client stores session ID                |
| Server verifies token signature         | Server looks up session                 |
| Revocation requires additional handling | Sessions can be invalidated server-side |

### Stateful vs Stateless Authentication

**1. Stateful Authentication:**

- In stateful authentication, the server maintains user session information after login.
- When a user logs in, the server creates and stores a session and sends a unique Session ID to the client.
- The client sends this Session ID with every request, and the server uses it to identify the user.
- Example: Session-based authentication.

**2. Stateless Authentication:**

- In stateless authentication, the server does not maintain session information for each user.
- After login, the server generates a signed authentication token and sends it to the client.
- The client sends this token with every request, and the server verifies it to authenticate the user.
- Example: JWT-based authentication.

**Key Difference:** Stateful authentication depends on server-side session storage, whereas stateless authentication relies on verifying client-provided tokens without maintaining individual session records on the server.

[Go To Top](#content)

---
# Coding Implementation
Installation:
```bash
npm install jsonwebtoken
```
Generating a JWT token
```js
import jwt from "jsonwebtoken";

const user = {      //this is random data from the data base
    id:"tu4f22324023",
    name:"yadnesh",
    age:19,
    address:"kalyan",
    profession:"student"
}

const payload = {       //payload required to create the jwt token
    id : user.id,
    // ...user      //we can give as many info fromm the user as we want
}

const tokenSecrete = "any-secrete-key-you-want" //secrete required to create the jwt token

const jwtToken = jwt.sign(payload,tokenSecrete) //creating the token

console.log("this is your token:- ",jwtToken)
```
output:
```
this is your token:-  eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6InR1NGYyMjMyNDAyMyIsImlhdCI6MTc5NzA2OTkyMn0.1-nZAOc5zyiIvs-BDF-D4Z4ilWaAnU6OIeJ5TSoPVVU
```

### Verifying a JWT token
continue with previous example:

```js
import jwt from "jsonwebtoken"

const user = {      //this is random data from the data base
    id:"tu4f22324023",
    name:"yadnesh",
    age:19,
    address:"kalyan",
    profession:"student"
}

const payload = {       //payload required to create the jwt token
    id : user.id,
    // ...user      //we can give as many info fromm the user as we want
}

const tokenSecrete = "any-secrete-key-you-want" //secrete required to create the jwt token

const jwtToken = jwt.sign(payload,tokenSecrete) //creating the token

const verifyToken = jwt.verify(jwtToken,tokenSecrete)   //verifying the token

if(verifyToken){    //if verifyToken exist condition will be true
    console.log("this is what your token is made of", verifyToken)
}
```
output:
```bash
this is what your token is made of { id: 'tu4f22324023', iat: 1797069922 }
```
Here, `iat` stands for **Issued At** that represents the timestamp (in Unix seconds) when the token was generated.

Convert iat into a readable date
```js
const issuedAt = new Date(1797069922 * 1000);

console.log(issuedAt);
```
Why multiply by 1000?
- JWT timestamps use seconds.
- JavaScript Date expects milliseconds.

Other important JWT claims:

| Claim | Meaning                   |
| ----- | ------------------------- |
| `iat` | Issued At                 |
| `exp` | Expiration Time           |
| `nbf` | Not Before                |
| `iss` | Issuer                    |
| `sub` | Subject (usually user ID) |
| `aud` | Audience                  |
| `jti` | Unique JWT ID             |


[Go To Top](#content)

---
# Structure of JWT Token
A JWT consists of three parts separated by dots (`.`).
```
xxxxx.yyyyy.zzzzz
Header.Payload.Signature
```
1. **Header**

    Contains token type and signing algorithm.
    ```json
    {
      "alg": "HS256",
      "typ": "JWT"
    }
    ```
2. **Payload**

    Contains user-related information (called claims).
    ```json
    {
      "userId": "12345",
      "email": "user@gmail.com",
      "role": "admin",
      "iat": 1760000000,
      "exp": 1760003600
    }
    ```
3. **Signature**

    Generated using the header, payload and secret key.

    It ensures that the token has not been modified.

    Important: JWT payload is encoded, NOT encrypted. Anyone possessing the token can decode and read its payload. Never store passwords or sensitive information inside it.
### JWT token is encoded not encrypted
JWT does not encrypt the Header and Payload. It Base64URL encodes and then generates a cryptographic signature using a secret key.

Suppose we have the following Header:
```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```
And Payload:
```json
{
  "id": 101,
  "role": "admin"
}
```
First, JSON is converted into a string and then encoded using Base64URL.

Header:
- Original JSON
    ```json
    {"alg":"HS256","typ":"JWT"}
    ```
- Base64URL encoded:
    ```json
    eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
    ```

payload:
- Original JSON
    ```json
    {"id":101,"role":"admin"}
    ```
- Base64URL encoded:
    ```json
    eyJpZCI6MTAxLCJyb2xlIjoiYWRtaW4ifQ
    ```

> understand that base64 is an encoding and anyone can decode it, so make sure not to pass any sensitive information inside the payload

### Generate the Signature
```js
const signature = hash(base64UrlEncode(header) + "." + base64UrlEncode(payload), secretKey)
```
here:
- `hash()` is a cryptographic hash function, HMAC-SHA256 in our case (mention inside the header).
- `base64UrlEncode(header)` is the Base64URL encoded header.
- `base64UrlEncode(payload)` is the Base64URL encoded payload.
- `secretKey` is the secret key used to sign the token.

Finally, JWT combines the three components using dots.
```
HEADER.PAYLOAD.SIGNATURE
```

checkout the [jwt-from-scratch.ts](./jwt-from-scratch.js) to see how to implement this in code.

[Go To Top](#content)

---

# How Does JWT Provide Data Integrity?
JWT ensures data integrity using a cryptographic technique called HMAC (Hash-based Message Authentication Code).

The key idea is:

If even one character in the Header or Payload changes, the generated signature will be completely different.

When the server generates a JWT

**Payload:**
```json
{
  "id": 101,
  "role": "user"
}
```
**Secret key:**
```
my_secret_key
```
**The server generates a signature:**
```js
signature = HMAC_SHA256(
  base64Url(header) + "." + base64Url(payload),
  secretKey
);
```
### Suppose an attacker intercepts the JWT and changes it:
Remember, the attacker can decode and modify the Payload because Base64URL is not encryption.
```json
{
  "id": 101,
  "role": "admin"   // change the role from user to admin 
}
```
But there is a problem for the attacker as the original signature was generated using:
```
Original Header + Original Payload + Secret Key
```
The attacker changes the Payload, but doesn't know the server's secret key.

When the modified JWT reaches the server:
- Server extracts the modified Header and Payload.
- Server generates a new signature using its secret key.
- Server compares the new signature with the signature attached to the JWT.
- Signatures don't match → JWT rejected

> The attacker cannot generate the correct signature without knowing the secret key.

### But why can't the attacker generate the same signature?
Because of HMAC-SHA256.

It uses:
- A cryptographic hash function (SHA-256).
- A secret key.
- The input data (Header + Payload).

SHA-256 has an important property called the Avalanche Effect.

Even a tiny change in input produces a drastically different hash output.

For example:
```
Input 1: Hello
SHA256: 185f8db3...

Input 2: hello
SHA256: 2cf24dba...
```
The outputs are completely different.

However, SHA-256 alone is not enough. HMAC combines the hash function with a secret key, making it difficult to forge a valid signature.

[Go To Top](#content)

---
# Access Token VS Refresh Token
In JWT authentication, Access Token and Refresh Token are two different tokens used to authenticate users while maintaining security.

The main difference is:
- **Access Token:** Used to access protected APIs.
- **Refresh Token:** Used to generate a new access token when the old one expires.

### 1. Access Token
An access token is a short-lived JWT issued by the server after successful login.

Purpose: To authorize users to access protected resources.  

Example:
- User logs in successfully.
- Server generates an access token.
- Frontend sends it with every protected API request.
- Backend verifies the token and allows or rejects the request.

Typical expiration: 5–15 minutes (depends on the application).

### 2. Refresh Token
A refresh token is a longer-lived token used to obtain a new access token without requiring the user to log in again.

Purpose: Maintain the user's login session even after the access token expires.

Example:
- Access token expires after 15 minutes.
- Frontend sends the refresh token to /api/auth/refresh.
- Backend validates the refresh token.
- Backend generates and returns a new access token.
- User continues using the application without logging in again.

Typical expiration: 7–30 days (depends on the application).

<img src="./img/refresh-access-token.png" style="width:500px"/>

### Difference between Access Token and Refresh Token

| Feature                   | Access Token                          | Refresh Token                           |
| ------------------------- | ------------------------------------- | --------------------------------------- |
| Purpose                   | Access APIs                           | Generate new access tokens              |
| Lifetime                  | Short                                 | Long                                    |
| Frequency of use          | Every protected request               | When access expires                     |
| Storage                   | Memory (recommended)                  | HttpOnly Secure Cookie (web apps) or Database       |
| Sent to                   | Protected APIs                        | Refresh endpoint                        |
| Security impact if stolen | Attacker can access APIs until expiry | Attacker may maintain access for longer |

### Stateful + stateless nature
JWT authentication is generally called stateless authentication, but the refresh-token mechanism can introduce statefulness.


**1. Stateful Authentication:**

- In stateful authentication, the server maintains user session information after login.
- When a user logs in, the server creates and stores a session and sends a unique Session ID to the client.
- The client sends this Session ID with every request, and the server uses it to identify the user.
- Example: Session-based authentication.

**2. Stateless Authentication:**

- In stateless authentication, the server does not maintain session information for each user.
- After login, the server generates a signed authentication token and sends it to the client.
- The client sends this token with every request, and the server verifies it to authenticate the user.
- Example: JWT-based authentication.

**Key Difference:** Stateful authentication depends on server-side session storage, whereas stateless authentication relies on verifying client-provided tokens without maintaining individual session records on the server.

Let's look at a typical JWT architecture.

| Operation                               | Stateless or Stateful?     |
| --------------------------------------- | -------------------------- |
| Generate access token                   | Stateless                  |
| Verify access token                     | Stateless                  |
| Access protected API                    | Stateless                  |
| Generate refresh token                  | Can be stateless           |
| Validate refresh token against database | Stateful                   |
| Revoke refresh token                    | Requires server-side state |

A refresh token itself does not automatically make authentication stateful. It depends on how you implement refresh-token management.

### Two ways to implement refresh tokens
**Approach A: Completely stateless refresh flow**
- Server generates an access token and refresh token.
- Both are JWTs.
- Server doesn't store either token in a database.
- When access token expires, client sends refresh token.
- Server verifies its signature and expiration.
- Server generates a new access token.
The server maintains no session or token records.

Problem: How do you revoke a refresh token before its expiration?

Suppose someone steals your refresh token. Even if the user logs out, the stolen token remains valid until it expires unless you introduce additional server-side checks.

**Approach B: Stateful refresh-token management (commonly recommended)**

This approach combines stateless access tokens with stateful refresh-token management.

When the user logs in:
1. Generate access token (15 minutes).
2. Generate refresh token (7 days).
3. Store a hash of the refresh token in the database.
4. Send tokens to the client.

When the access token expires:
1. Client sends refresh token.
2. Server verifies its JWT signature and expiration.
3. Server checks whether its hash exists in the database and is not revoked.
4. Server generates a new access token.
5. Optionally rotates the refresh token and updates the database.

This is called a hybrid approach because:
- Access-token authentication is stateless.
- Refresh-token management is stateful.

#### One distinction worth remembering: JWT is a token format, not an authentication architecture. You can build both stateful and stateless authentication systems using JWT.

[Go To Top](#content)

---
