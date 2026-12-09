---
title: "How HTTPS Really Works: From Public Keys to AES Encryption and MITM Protection"
description: "Follow a browser-to-Google TLS 1.3 connection, from ECDHE public points and certificate authentication to HKDF traffic keys, AES, and MITM defenses."
publishedAt: "2026-11-07"
updatedAt: "2026-12-09"
type: article
tags: [security, ssl, tls, https, cryptography]
draft: false
---

When you open `https://www.google.com`, the browser and Google need to agree on encryption keys over a network that anyone may observe or alter. They also need to establish that the server on the other end is authorized to speak for `www.google.com`.

TLS solves these as separate problems. A key exchange creates shared secret material; a certificate and a handshake signature authenticate the server; a key derivation function turns the secret material into separate traffic keys; and an authenticated cipher protects HTTP data. This article follows that process in TLS 1.3 and shows where the familiar public-key, AES, and man-in-the-middle (MITM) ideas fit.

For the related question of what an inspection proxy can see on a managed device, including passkeys and session cookies, read [HTTPS, passkeys, and what your employer can see](/it/https-passkeys-and-employer-visibility/).
> **Scope:** The examples describe a conventional TLS 1.3 handshake using ephemeral elliptic-curve Diffie-Hellman (ECDHE), a certificate, and an AEAD cipher. They explain a common configuration, not a claim about the algorithms selected by every Google edge, every browser, or every connection. TLS 1.3 also supports other key-establishment modes, and servers can change their configuration over time.

## The short version

1. The browser sends a `ClientHello`: supported TLS versions and cipher suites, the hostname it wants, and usually an ephemeral ECDHE public point.
2. Google replies with a `ServerHello`, choosing compatible options and sending its own ephemeral public point.
3. Both sides independently calculate the same ECDHE shared secret. An observer sees the public points, but should not be able to recover the private scalars.
4. The server sends a certificate chain and signs the handshake transcript with the private key corresponding to its certificate. The browser validates the chain, hostname, dates, and signature.
5. TLS 1.3 uses HKDF and the handshake transcript to derive distinct client-to-server and server-to-client traffic keys and IVs.
6. The browser and server confirm the handshake, then protect HTTP records with the negotiated authenticated-encryption algorithm. The certificate authenticates the peer; it is not the AES key.

## 1. What the browser and Google negotiate

HTTPS is HTTP carried inside TLS. The connection often begins with DNS resolution and a TCP connection (or a QUIC connection for HTTP/3). TLS 1.3 over TCP begins with a `ClientHello`; TLS over QUIC carries the TLS handshake in QUIC frames, but the core TLS key schedule and authentication concepts still apply.

The `ClientHello` can include:

- **Supported versions:** which TLS versions the client can use.
- **Cipher suites:** supported record-protection algorithms and the hash used by the TLS key schedule.
- **Key shares and supported groups:** the ECDHE group(s) and any ephemeral public points the client is ready to use.
- **Server Name Indication (SNI):** the requested hostname, such as `www.google.com`, so a shared front end can select a certificate and configuration.
- **ALPN:** application protocols such as HTTP/2 (`h2`) or HTTP/1.1.

The client does not ask the server to encrypt a randomly generated AES key with a long-term RSA public key. That is a description of an older family of TLS handshakes. In TLS 1.3, a common full handshake uses ephemeral Diffie-Hellman, while the certificate key signs handshake data to authenticate the server.

The server's `ServerHello` selects compatible parameters and sends its key share. At this point, an observer can see the initial handshake messages, including the public key shares. TLS 1.3 encrypts most later handshake messages after the parties have derived handshake traffic keys.

## 2. ECDHE: public points, private scalars, one shared result

ECDHE means **Elliptic-Curve Diffie-Hellman Ephemeral**. "Ephemeral" means the endpoint creates a fresh private scalar for this handshake and normally discards it afterward. The curve group and its parameters are public and agreed by the protocol. They include a base point (also called a generator) `G` and a large prime-order subgroup.

Let the browser choose a secret scalar `a` and Google choose a secret scalar `b`:

```text
Browser: private a                 Google: private b
         public A = aG                       public B = bG

Browser receives B; computes aB = a(bG) = abG
Google receives A; computes bA = b(aG) = abG
```

Both get the same curve point, `abG`, without sending `a`, `b`, or `abG` across the network. An observer gets `G`, `A`, and `B`. For a properly selected curve and implementation, finding `a` from `A = aG` is the elliptic-curve discrete-logarithm problem, which is computationally infeasible with ordinary computers at the intended security level.

### What is the predefined generator `G`?

`G` is a standardized, public starting point in the selected group. It is not generated by Google for each visitor, and it is not secret. Both parties use the same group parameters and compatible representations. Multiplying `G` by a private scalar walks through points in the group:

```text
G, 2G, 3G, 4G, ...
```

The curve operation is the group operation, often written as `+`. Scalar multiplication `aG` means adding `G` to itself `a` times. Real TLS groups use very large fields; the small example below is only for arithmetic you can check by hand.

### A tiny point-addition example

Take the toy curve over the finite field modulo 17:

```text
y^2 = x^3 + 2x + 2  (mod 17)
G = (5, 1)
```

For two distinct points `P=(x1,y1)` and `Q=(x2,y2)`, the slope and sum are:

```text
lambda = (y2 - y1) / (x2 - x1)  (mod 17)
x3 = lambda^2 - x1 - x2           (mod 17)
y3 = lambda * (x1 - x3) - y1     (mod 17)
P + Q = (x3, y3)
```

Division modulo 17 means multiplying by the modular inverse. To calculate `2G`, use the tangent (point-doubling) slope instead:

```text
lambda = (3*x1^2 + 2) / (2*y1) = (3*5^2 + 2) / 2 = 77 / 2 = 13 (mod 17)
x3 = 13^2 - 5 - 5 = 6 (mod 17)
y3 = 13 * (5 - 6) - 1 = 3 (mod 17)
Therefore 2G = (6, 3).
```

As a small Diffie-Hellman check, choose `a=5` and `b=7`. Repeated point addition gives `5G=(9,16)` and `7G=(0,6)`. Then:

```text
Browser: 5(7G) = 5(0,6) = (10,11)
Google:  7(5G) = 7(9,16) = (10,11)
```

The matching point is the shared result. These tiny numbers are deliberately insecure; they demonstrate the algebra only. Production TLS uses standardized groups and cryptographic library implementations, not this toy curve.

### TLS 1.3 handshake sequence

The diagram shows one common full certificate-authenticated handshake over TCP. It omits optional extensions and the details of transcript hashing, but shows which messages are public, which keys appear, and when application data begins. The layout is a responsive SVG; on narrow screens it switches to a vertical sequence.

<style>
.tls-sequence-wide { display:block; width:100%; height:auto; }
.tls-sequence-narrow { display:none; width:100%; height:auto; }
@media (max-width: 640px) {
  .tls-sequence-wide { display:none; }
  .tls-sequence-narrow { display:block; }
}
</style>
<figure aria-labelledby="tls-sequence-caption">
<svg class="tls-sequence-wide" viewBox="0 0 900 560" role="img" aria-labelledby="tls-wide-title tls-wide-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="tls-wide-title">A typical TLS 1.3 handshake between browser and Google</title>
  <desc id="tls-wide-desc">Browser and server exchange ClientHello and ServerHello key shares, derive handshake keys, exchange the certificate, signature and Finished messages, then send encrypted application data.</desc>
  <rect width="900" height="560" rx="18" fill="#f6f8fb"/>
  <text x="225" y="42" text-anchor="middle" font-size="22" font-weight="700" fill="#18324b">Browser</text>
  <text x="675" y="42" text-anchor="middle" font-size="22" font-weight="700" fill="#18324b">Google server</text>
  <line x1="225" y1="58" x2="225" y2="525" stroke="#7390a7" stroke-width="3" stroke-dasharray="8 8"/>
  <line x1="675" y1="58" x2="675" y2="525" stroke="#7390a7" stroke-width="3" stroke-dasharray="8 8"/>
  <g font-family="system-ui, sans-serif" font-size="16" fill="#18324b">
    <line x1="245" y1="105" x2="655" y2="105" stroke="#1769aa" stroke-width="3"/><path d="M655 105l-12-7v14z" fill="#1769aa"/>
    <text x="450" y="92" text-anchor="middle">1. ClientHello: options + client key share A</text>
    <line x1="655" y1="170" x2="245" y2="170" stroke="#1769aa" stroke-width="3"/><path d="M245 170l12-7v14z" fill="#1769aa"/>
    <text x="450" y="157" text-anchor="middle">2. ServerHello: selected options + server key share B</text>
    <rect x="302" y="188" width="296" height="42" rx="10" fill="#e5f2ff"/><text x="450" y="215" text-anchor="middle" font-weight="700">Both compute ECDHE secret, then handshake keys</text>
    <line x1="655" y1="275" x2="245" y2="275" stroke="#61758a" stroke-width="3"/><path d="M245 275l12-7v14z" fill="#61758a"/>
    <text x="450" y="262" text-anchor="middle">3. EncryptedExtensions + Certificate chain</text>
    <line x1="655" y1="340" x2="245" y2="340" stroke="#61758a" stroke-width="3"/><path d="M245 340l12-7v14z" fill="#61758a"/>
    <text x="450" y="327" text-anchor="middle">4. CertificateVerify signature + Finished</text>
    <line x1="245" y1="405" x2="655" y2="405" stroke="#61758a" stroke-width="3"/><path d="M655 405l-12-7v14z" fill="#61758a"/>
    <text x="450" y="392" text-anchor="middle">5. Browser validates identity; sends Finished</text>
    <rect x="302" y="430" width="296" height="42" rx="10" fill="#e6f6ed"/><text x="450" y="457" text-anchor="middle" font-weight="700">Both derive directional application traffic keys</text>
    <line x1="245" y1="505" x2="655" y2="505" stroke="#167348" stroke-width="3"/><path d="M655 505l-12-7v14z" fill="#167348"/>
    <text x="450" y="494" text-anchor="middle">6. Encrypted HTTP request and response records</text>
  </g>
</svg>
<svg class="tls-sequence-narrow" viewBox="0 0 390 850" role="img" aria-labelledby="tls-narrow-title tls-narrow-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="tls-narrow-title">TLS 1.3 handshake sequence on a narrow screen</title>
  <desc id="tls-narrow-desc">Six steps flow vertically from ClientHello and key shares through certificate validation and encrypted HTTP data.</desc>
  <rect width="390" height="850" rx="16" fill="#f6f8fb"/>
  <g font-family="system-ui, sans-serif" fill="#18324b">
    <text x="24" y="38" font-size="16" font-weight="700">Browser and Google server</text>
    <g font-size="14">
      <rect x="20" y="58" width="350" height="90" rx="12" fill="#fff" stroke="#b7c9d8"/><text x="36" y="86" font-weight="700">1. Browser to server</text><text x="36" y="111">ClientHello, options, key share A</text><text x="36" y="132">(public handshake message)</text>
      <path d="M195 150v24m0 0l-7-10m7 10l7-10" stroke="#1769aa" stroke-width="2" fill="none"/>
      <rect x="20" y="180" width="350" height="90" rx="12" fill="#fff" stroke="#b7c9d8"/><text x="36" y="208" font-weight="700">2. Server to browser</text><text x="36" y="233">ServerHello, selected options, key share B</text><text x="36" y="254">Both sides can now derive handshake keys</text>
      <path d="M195 272v24m0 0l-7-10m7 10l7-10" stroke="#1769aa" stroke-width="2" fill="none"/>
      <rect x="20" y="302" width="350" height="82" rx="12" fill="#e5f2ff" stroke="#9bbfe0"/><text x="36" y="333" font-weight="700">3. Both endpoints</text><text x="36" y="358">ECDHE secret to HKDF handshake keys</text>
      <path d="M195 386v24m0 0l-7-10m7 10l7-10" stroke="#61758a" stroke-width="2" fill="none"/>
      <rect x="20" y="416" width="350" height="92" rx="12" fill="#fff" stroke="#b7c9d8"/><text x="36" y="444" font-weight="700">4. Server to browser (encrypted)</text><text x="36" y="469">Certificate chain, CertificateVerify</text><text x="36" y="490">and Finished</text>
      <path d="M195 510v24m0 0l-7-10m7 10l7-10" stroke="#61758a" stroke-width="2" fill="none"/>
      <rect x="20" y="540" width="350" height="92" rx="12" fill="#fff" stroke="#b7c9d8"/><text x="36" y="568" font-weight="700">5. Browser checks identity</text><text x="36" y="593">Chain, hostname, validity, signature;</text><text x="36" y="614">then sends its Finished message</text>
      <path d="M195 634v24m0 0l-7-10m7 10l7-10" stroke="#167348" stroke-width="2" fill="none"/>
      <rect x="20" y="664" width="350" height="92" rx="12" fill="#e6f6ed" stroke="#a6d3b8"/><text x="36" y="692" font-weight="700">6. Both endpoints</text><text x="36" y="717">Derive client/server application keys;</text><text x="36" y="738">send encrypted HTTP records</text>
    </g>
  </g>
</svg>
<figcaption id="tls-sequence-caption">One typical TLS 1.3 full handshake. The exact messages and algorithms depend on negotiation and whether the connection is resumed.</figcaption>
</figure>

## 3. Certificate authentication: why the public key exchange is not enough

ECDHE by itself does not tell the browser who supplied the server's public point. An attacker could otherwise sit between the endpoints, make one key exchange with the browser and another with Google, and translate traffic between those two connections.

The server's certificate chain binds a hostname (or set of hostnames) to a public key, through signatures from certificate authorities (CAs) the browser trusts. For a normal public-Web-PKI connection, the browser checks, among other things:

- The chain leads to a trusted root and the signatures and constraints are valid.
- The certificate is currently valid and names the requested host, here `www.google.com`.
- The server demonstrates possession of the private key corresponding to the certificate's public key.
- The server's `CertificateVerify` signature covers the handshake transcript, tying the authenticated identity to this particular negotiation and its key shares.
- The `Finished` message authenticates the handshake transcript using a key derived from the handshake secret.

The certificate private key and the ephemeral ECDHE private scalar are different roles. The certificate key signs; ECDHE creates shared secret material. The certificate usually does not contain a session AES key. The TLS 1.3 RFC explains `CertificateVerify` and `Finished` in sections 4.4.3 and 4.4.4.

### How this stops an ordinary MITM

Suppose an attacker controls the Wi-Fi router or DNS response and redirects the browser to an impostor. The impostor can create its own ECDHE key share, but it cannot produce a valid certificate chain and handshake signature for `www.google.com` unless a trusted authority has issued such a certificate, the attacker has compromised an appropriate key or trust path, or the user or software has disabled/bypassed validation. With normal validation, the browser stops and reports a certificate error.

Merely forwarding packets or knowing the destination IP address does not let the attacker decrypt TLS records. The protection depends on correct certificate validation and uncompromised endpoints and trust infrastructure; TLS does not make a compromised browser, server, or trusted inspection proxy harmless.

### MITM diagram: interception requires a trusted termination point

The left path is an attempted impersonation that fails validation. The right path shows a managed inspection proxy whose CA is deliberately trusted by the browser. It creates two TLS sessions, so it can read and re-encrypt the HTTP data between them.

<style>
.mitm-wide { display:block; width:100%; height:auto; }
.mitm-narrow { display:none; width:100%; height:auto; }
@media (max-width: 640px) {
  .mitm-wide { display:none; }
  .mitm-narrow { display:block; }
}
</style>
<figure aria-labelledby="mitm-caption">
<svg class="mitm-wide" viewBox="0 0 900 490" role="img" aria-labelledby="mitm-wide-title mitm-wide-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="mitm-wide-title">MITM attempt versus trusted TLS inspection</title>
  <desc id="mitm-wide-desc">A fake server cannot pass browser certificate validation. A trusted inspection proxy terminates separate TLS connections and can see HTTP content.</desc>
  <rect width="900" height="490" rx="18" fill="#f6f8fb"/>
  <g font-family="system-ui, sans-serif" fill="#18324b">
    <text x="450" y="38" text-anchor="middle" font-size="21" font-weight="700">A packet forwarder is not automatically a decryptor</text>
    <text x="30" y="93" font-size="17" font-weight="700">Attempted impersonation</text>
    <rect x="38" y="115" width="160" height="58" rx="10" fill="#fff" stroke="#9db4c7"/><text x="118" y="150" text-anchor="middle" font-size="16">Browser</text>
    <rect x="370" y="115" width="175" height="58" rx="10" fill="#fff4e5" stroke="#d7a967"/><text x="457" y="150" text-anchor="middle" font-size="16">Attacker / fake</text>
    <rect x="700" y="115" width="160" height="58" rx="10" fill="#fff" stroke="#9db4c7"/><text x="780" y="150" text-anchor="middle" font-size="16">Real website</text>
    <line x1="200" y1="132" x2="360" y2="132" stroke="#bb4a42" stroke-width="3"/><path d="M360 132l-12-7v14z" fill="#bb4a42"/><text x="280" y="120" text-anchor="middle" font-size="13">fake certificate</text>
    <line x1="360" y1="158" x2="208" y2="158" stroke="#bb4a42" stroke-width="2" stroke-dasharray="7 6"/><path d="M208 158l12-7v14z" fill="#bb4a42"/>
     <text x="450" y="202" text-anchor="middle" font-size="15" font-weight="700" fill="#a3312c">Certificate/hostname check fails; connection blocked</text>
    <line x1="38" y1="225" x2="860" y2="225" stroke="#d6e0e8"/>
    <text x="30" y="265" font-size="17" font-weight="700">Trusted inspection proxy</text>
    <rect x="38" y="290" width="160" height="58" rx="10" fill="#fff" stroke="#9db4c7"/><text x="118" y="325" text-anchor="middle" font-size="16">Browser</text>
    <rect x="370" y="290" width="175" height="58" rx="10" fill="#e5f2ff" stroke="#82add2"/><text x="457" y="315" text-anchor="middle" font-size="15">Inspection</text><text x="457" y="336" text-anchor="middle" font-size="15">proxy</text>
    <rect x="700" y="290" width="160" height="58" rx="10" fill="#fff" stroke="#9db4c7"/><text x="780" y="325" text-anchor="middle" font-size="16">Real website</text>
    <line x1="200" y1="304" x2="360" y2="304" stroke="#1769aa" stroke-width="3"/><path d="M360 304l-12-7v14z" fill="#1769aa"/><text x="280" y="291" text-anchor="middle" font-size="13">TLS session 1</text>
    <line x1="360" y1="334" x2="208" y2="334" stroke="#1769aa" stroke-width="2"/><path d="M208 334l12-7v14z" fill="#1769aa"/>
    <line x1="555" y1="304" x2="690" y2="304" stroke="#1769aa" stroke-width="3"/><path d="M690 304l-12-7v14z" fill="#1769aa"/><text x="622" y="291" text-anchor="middle" font-size="13">TLS session 2</text>
    <line x1="690" y1="334" x2="563" y2="334" stroke="#1769aa" stroke-width="2"/><path d="M563 334l12-7v14z" fill="#1769aa"/>
    <rect x="260" y="385" width="380" height="54" rx="10" fill="#e6f6ed"/><text x="450" y="408" text-anchor="middle" font-size="15" font-weight="700">Proxy can read HTTP between its two TLS sessions</text><text x="450" y="429" text-anchor="middle" font-size="13">because its CA is trusted and it terminates both connections</text>
  </g>
</svg>
<svg class="mitm-narrow" viewBox="0 0 390 840" role="img" aria-labelledby="mitm-narrow-title mitm-narrow-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="mitm-narrow-title">MITM paths on a narrow screen</title>
  <desc id="mitm-narrow-desc">A fake server is rejected by certificate checks. A trusted inspection proxy terminates TLS on both sides and can read HTTP.</desc>
  <rect width="390" height="840" rx="16" fill="#f6f8fb"/>
  <g font-family="system-ui, sans-serif" fill="#18324b" font-size="14">
    <text x="20" y="34" font-size="17" font-weight="700">Attempted impersonation</text>
     <rect x="20" y="58" width="350" height="56" rx="10" fill="#fff" stroke="#9db4c7"/><text x="195" y="92" text-anchor="middle">Browser to fake server: fake certificate</text>
    <path d="M195 118v26m0 0l-7-10m7 10l7-10" stroke="#bb4a42" stroke-width="2" fill="none"/>
    <rect x="20" y="152" width="350" height="70" rx="10" fill="#fff1ef" stroke="#d69b96"/><text x="36" y="180" font-weight="700">Hostname / trust check fails</text><text x="36" y="203">Browser blocks the connection</text>
    <line x1="20" y1="250" x2="370" y2="250" stroke="#d6e0e8"/>
    <text x="20" y="286" font-size="17" font-weight="700">Trusted inspection proxy</text>
     <rect x="20" y="312" width="350" height="62" rx="10" fill="#fff" stroke="#9db4c7"/><text x="195" y="350" text-anchor="middle">Browser to proxy: TLS session 1</text>
    <path d="M195 378v26m0 0l-7-10m7 10l7-10" stroke="#1769aa" stroke-width="2" fill="none"/>
    <rect x="20" y="412" width="350" height="86" rx="10" fill="#e5f2ff" stroke="#82add2"/><text x="36" y="442" font-weight="700">Proxy decrypts the browser-side TLS</text><text x="36" y="468">and can inspect the HTTP content</text>
    <path d="M195 502v26m0 0l-7-10m7 10l7-10" stroke="#1769aa" stroke-width="2" fill="none"/>
     <rect x="20" y="536" width="350" height="62" rx="10" fill="#fff" stroke="#9db4c7"/><text x="195" y="574" text-anchor="middle">Proxy to website: TLS session 2</text>
    <path d="M195 602v26m0 0l-7-10m7 10l7-10" stroke="#167348" stroke-width="2" fill="none"/>
    <rect x="20" y="636" width="350" height="84" rx="10" fill="#e6f6ed" stroke="#a6d3b8"/><text x="36" y="667" font-weight="700">Why this works</text><text x="36" y="693">Browser trusts the proxy's CA; proxy</text><text x="36" y="712">terminates both connections</text>
  </g>
</svg>
<figcaption id="mitm-caption">A trusted inspection proxy is a TLS endpoint on both sides. The browser-facing connection can look valid because the device trusts the proxy's issuing CA.</figcaption>
</figure>

An inspection proxy can also make its presence visible through device policy, logs, or a managed certificate store. On a personal unmanaged device, ordinary Wi-Fi access alone does not install a trusted CA certificate or automatically expose HTTPS contents.

## 4. From the ECDHE result to traffic keys: HKDF

The ECDHE result is input key material, not an AES key that TLS simply copies into a cipher. TLS 1.3 uses HKDF (HMAC-based Extract-and-Expand Key Derivation Function) with the hash chosen by the cipher suite. Conceptually:

```text
HKDF-Extract(salt, input_key_material) -> pseudorandom key (PRK)
HKDF-Expand(PRK, context/info, output_length) -> derived key material
```

In TLS 1.3, the schedule also incorporates the handshake transcript-the hash of the handshake messages-and uses distinct labels for distinct purposes. A simplified view of the full handshake is:

```text
handshake_secret = HKDF-Extract(derived_early_secret, ECDHE_shared_secret)
client_handshake_traffic_secret = Derive-Secret(handshake_secret, "c hs traffic", transcript_hash)
server_handshake_traffic_secret = Derive-Secret(handshake_secret, "s hs traffic", transcript_hash)

client_application_traffic_secret = Derive-Secret(master_secret, "c ap traffic", transcript_hash)
server_application_traffic_secret = Derive-Secret(master_secret, "s ap traffic", transcript_hash)
```

The real RFC schedule includes intermediate `derived` secrets, an early secret (which can incorporate a pre-shared key in a resumed/PSK handshake), a master secret, and precise transcript boundaries. The simplified lines above are a map of the stages, not copy-and-paste key-schedule code.

For each traffic secret, TLS derives a record-protection key and IV using labels such as `key` and `iv`. It derives client and server directions separately, so the key for browser-to-server records differs from the key for server-to-browser records. This prevents accidental key reuse across directions and contexts. The peers' `Finished` messages confirm that both derived compatible handshake secrets and saw the same handshake transcript.

HKDF does not encrypt the page. It turns secret input into context-bound keys. The negotiated AEAD cipher then encrypts and authenticates the TLS records.

## 5. What AES does-and what the TLS cipher suite means

AES is a symmetric block cipher: the same secret key is used by its encryption and decryption operations. In TLS, AES is commonly used in the Galois/Counter Mode (GCM) authenticated-encryption construction, which encrypts records and checks their integrity. A record is accepted only if its authentication tag verifies.

TLS 1.3 cipher-suite names pair an AEAD record algorithm with a hash for HKDF. For example:

| TLS 1.3 cipher suite | Record protection | HKDF hash | What the name does not specify |
| --- | --- | --- | --- |
| `TLS_AES_128_GCM_SHA256` | AES-128-GCM | SHA-256 | It does not specify an RSA certificate or an ECDHE curve. |
| `TLS_AES_256_GCM_SHA384` | AES-256-GCM | SHA-384 | It does not mean the certificate uses AES or RSA. |
| `TLS_CHACHA20_POLY1305_SHA256` | ChaCha20-Poly1305 | SHA-256 | ChaCha20 is an alternative AEAD, not an AES mode. |

**Important distinction:** in TLS 1.3, the cipher suite does not choose the certificate signature algorithm or the ECDHE group. Those are negotiated through other parameters. A certificate could use an RSA-PSS, ECDSA, or EdDSA signing key while the session uses an ECDHE group and AES-GCM. A server may also choose ChaCha20-Poly1305. Do not infer "Google uses AES-256," "Google uses an RSA certificate," or "ECDHE always uses this curve" just from the URL or from the fact that the site uses HTTPS.

### How the algorithms differ

| Algorithm or family | Kind | Role in the connection | Does not do |
| --- | --- | --- | --- |
| ECDHE (for example, a standardized elliptic-curve group) | Key agreement | Combines each endpoint's private scalar with the other endpoint's public point to create shared secret material. | It does not authenticate the peer or encrypt HTTP records by itself. |
| RSA-PSS, ECDSA, or EdDSA | Digital signatures | A certificate public key verifies the server's `CertificateVerify` proof over the handshake transcript. | It does not provide the TLS 1.3 record cipher or the ECDHE shared secret. TLS 1.3 does not use RSA key transport. |
| AES-GCM or ChaCha20-Poly1305 | Symmetric authenticated encryption (AEAD) | Protects TLS records after TLS derives the traffic keys. | It does not establish the key or identify the website. |
| HKDF with SHA-256 or SHA-384 | Key derivation | Turns handshake secret material and transcript context into separate keys and IVs. | It is not an encryption algorithm or a public-key exchange. |
| ML-KEM (FIPS 203) | Post-quantum key encapsulation | Can establish shared secret material in a supported post-quantum or hybrid key-establishment design. | It is not a record cipher or a digital-signature algorithm. |
### Why brute-forcing AES-256 is not a practical plan

An AES-256 key has `2^256` possible bit strings:

```text
2^256 approx 1.16 x 10^77 candidate keys
```

Even granting an implausibly capable attacker a sustained rate of **10^18 independent key tests per second**, exhaustive search would take about `3.67 x 10^51` years in the worst case, or half that on average if the right key is uniformly positioned in the search order. This is an illustrative calculation: it assumes a perfect test for a candidate key and ignores hardware, energy, communication, and implementation constraints. It is not a forecast of a real attacker's hardware.

Real attacks usually look for a weaker link: stolen endpoint keys, malware, weak passwords, bad random-number generation, software bugs, misissued certificates, or a compromised trust root. The security of the whole HTTPS session is not summarized by one AES key length.

## 6. What quantum computers change

Large, fault-tolerant quantum computers would change the public-key picture more than the symmetric-key picture:

- **ECDHE and RSA:** Shor's algorithm would make the underlying discrete-logarithm and integer-factorization problems tractable on a sufficiently capable fault-tolerant quantum computer. That would break the current public-key mechanisms used for ECDHE and many certificate signatures.
- **AES:** Grover's algorithm gives an idealized quadratic speed-up for unstructured search, reducing generic exhaustive-search work for an `n`-bit key from roughly `2^n` to roughly `2^(n/2)` quantum queries. That is not a practical real-time conversion factor; fault-tolerant circuits, error correction, query depth, and hardware scale matter. AES-256 is often selected to retain a large symmetric-key margin in a post-quantum setting.
- **Captured traffic:** An attacker could record encrypted traffic today and try to decrypt it later if a future quantum computer can break the key establishment used for that traffic. Ephemeral ECDHE provides forward secrecy against later theft of the server's long-term certificate private key, but it does not protect a recorded session from a future cryptographically relevant quantum computer that can solve the ECDHE problem.

NIST has finalized post-quantum standards including ML-KEM (FIPS 203) for key encapsulation, ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) for digital signatures. ML-KEM is a key-establishment building block; it is not a replacement for AES and it is not itself a certificate signature scheme. TLS deployment requires protocol and implementation support, certificate ecosystem changes for signatures, and careful migration testing. Hybrid key establishment can combine a classical exchange with a post-quantum KEM during the transition, but the exact groups and support are implementation- and version-dependent. Do not assume a given public website already uses a post-quantum or hybrid handshake; inspect the connection made by your own client.

## 7. Inspect a real connection with `curl` and OpenSSL

These commands let your own machine report one connection's negotiated details. Results can vary by client version, network, DNS answer, edge location, TLS resumption, and server configuration. They describe the connection you made at that moment, not a permanent configuration for Google.

### With curl

```sh
curl -v --http2 https://www.google.com/ -o /dev/null
```

Look in verbose output for the negotiated TLS version, cipher, and ALPN protocol. On Windows Command Prompt or PowerShell, use `-o NUL` instead of `/dev/null`:

```powershell
curl.exe -v --http2 https://www.google.com/ -o NUL
```

To print the TLS and cipher fields supported by your curl build:

```sh
curl -sS -o /dev/null -w 'TLS=%{ssl_version} cipher=%{ssl_cipher}\n' https://www.google.com/
```

If those fields are blank or unavailable, your curl build may not expose them through its TLS backend. `curl -V` shows which TLS library the build uses.

### With OpenSSL

```sh
openssl s_client -connect www.google.com:443 \
  -servername www.google.com -tls1_3 -brief </dev/null
```

`-servername` sends SNI; `-tls1_3` asks for TLS 1.3; `-brief` summarizes the negotiated protocol and cipher. OpenSSL versions differ in how much handshake detail `-brief` shows. To inspect and verify the certificate, use:

```sh
openssl s_client -connect www.google.com:443 \
  -servername www.google.com -tls1_3 -verify_hostname www.google.com \
  -verify_return_error -showcerts
```

On Unix-like shells, add `</dev/null` to end the interactive session after the handshake. In PowerShell, `</dev/null` is not valid; press `Ctrl+C` after you have captured the output or use a compatible input redirection. The certificate chain printed is what this connection presented. It may not reveal every TLS extension or the negotiated group in every OpenSSL version; use `-msg` or `-trace` if supported and consult that OpenSSL build's help. These flags are diagnostic and can produce verbose output.

To query a certificate's subject, issuer, and validity dates from a saved PEM file:

```sh
openssl x509 -in server-cert.pem -noout -subject -issuer -dates -ext subjectAltName
```

These are inspection examples, not a recipe for disabling verification. Do not use options such as `curl -k` or `openssl s_client -verify 0` for a normal security check; they hide the very authentication failure that prevents a simple MITM.

## What to remember

- Public-key exchange lets the browser and server derive shared secret material; it does not send the secret itself.
- The standardized generator `G` and curve parameters are public. The ephemeral private scalars are not.
- A certificate authenticates a hostname and public key; `CertificateVerify` binds the server's proof to this handshake.
- HKDF derives context-specific secrets and separate directional keys. AES-GCM or ChaCha20-Poly1305 protects records after the handshake.
- An ordinary MITM fails certificate validation. A trusted inspection proxy can read traffic because it terminates two TLS sessions and is trusted by the device.
- TLS cipher-suite names do not tell you the certificate algorithm or the ECDHE group. Inspect a specific connection to learn what it negotiated.
- Post-quantum migration affects key establishment and signatures. AES remains useful; current public-key algorithms need a quantum-resistant transition plan.

## References

- [RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3](https://www.rfc-editor.org/rfc/rfc8446) - handshake, `CertificateVerify`, `Finished`, cipher suites, and the TLS 1.3 key schedule.
- [RFC 5869: HMAC-based Extract-and-Expand Key Derivation Function (HKDF)](https://www.rfc-editor.org/rfc/rfc5869).
- [NIST SP 800-56A Rev. 3](https://csrc.nist.gov/pubs/sp/800/56/a/r3/final) - pair-wise key establishment using discrete-logarithm cryptography, including elliptic-curve schemes.
- [NIST FIPS 197: Advanced Encryption Standard (AES)](https://csrc.nist.gov/pubs/fips/197/final) - AES standard, editorially updated in 2023 without changing the algorithm.
- [NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM)](https://csrc.nist.gov/pubs/fips/203/final).
- [NIST FIPS 204: Module-Lattice-Based Digital Signature Standard (ML-DSA)](https://csrc.nist.gov/pubs/fips/204/final).
- [NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (SLH-DSA)](https://csrc.nist.gov/pubs/fips/205/final).
- [NIST Post-Quantum Cryptography project and standards](https://csrc.nist.gov/projects/post-quantum-cryptography).

