import {base64ToByteArray} from '../../Utils';

// TEST BRANCH ONLY (wallet-san-dns-test), do not merge.
//
// Extra CA certificates the wallet trusts for x509_san_dns (and x509_hash)
// verifiers, added to the trust anchors from the environment config
// (openid4vpVerifierTrustAnchors).
//
// To add a CA, add the next entry (CA2, CA3, ...) and paste the certificate
// between the backticks, either as PEM with the BEGIN/END lines or as plain
// base64 DER. Line breaks and spaces are ignored. To stop trusting a CA,
// delete or comment out its entry. An entry that is not a certificate is
// skipped with a warning naming it, so the other CAs keep working.
export const LOCAL_TEST_VERIFIER_CA_CERTIFICATES: Record<string, string> = {
  // walt.id test verifier, client_id x509_san_dns:verifier2.demo.walt.id.
  // Android only: this CA uses the brainpoolP256r1 curve, which iOS (SecTrust) cannot
  // validate, so on iOS test with a verifier whose CA uses P-256 or P-384.
  // EUDIW Unfold "Reader CA Certificate", brainpoolP256r1, valid to 2046-02-26,
  // SHA-256 5D:52:62:CE:E1:9E:0D:3A:D8:8A:58:3C:42:97:3F:F9:66:09:FD:1E:B6:E6:4B:01:9B:0A:5D:F2:CB:10:39:58
  CA1: `
-----BEGIN CERTIFICATE-----
MIIDBDCCAqugAwIBAgIQQEFCQ0RFRkdISUpLTE1OTzAKBggqhkjOPQQDAjCBjzEe
MBwGA1UEAxMVUmVhZGVyIENBIENlcnRpZmljYXRlMQswCQYDVQQGEwJGUjEVMBMG
A1UEChMMRVVESVcgVW5mb2xkMR4wHAYDVQQLExVDZXJ0aWZpY2F0ZSBBdXRob3Jp
dHkxKTAnBgNVBAUTIDQwNDE0MjQzNDQ0NTQ2NDc0ODQ5NEE0QjRDNEQ0RTRGMB4X
DTI2MDIyNjIwMTUxOFoXDTQ2MDIyNjIwMTUxOFowgY8xHjAcBgNVBAMTFVJlYWRl
ciBDQSBDZXJ0aWZpY2F0ZTELMAkGA1UEBhMCRlIxFTATBgNVBAoTDEVVRElXIFVu
Zm9sZDEeMBwGA1UECxMVQ2VydGlmaWNhdGUgQXV0aG9yaXR5MSkwJwYDVQQFEyA0
MDQxNDI0MzQ0NDU0NjQ3NDg0OTRBNEI0QzRENEU0RjBaMBQGByqGSM49AgEGCSsk
AwMCCAEBBwNCAAR0VHKlXD1maqqDkAZl+mYJj7Zr2bmq5RMPb2+qu+HYEHRP3Ssi
LjRerUJvEHwad8iOnOYYLpa/u1XjbAGNZ5b+o4HlMIHiMB0GA1UdDgQWBBQN9xim
ilsuU4x4quk+86Tge3GOoTAOBgNVHQ8BAf8EBAMCAQYwTgYDVR0SBEcwRYYbaHR0
cHM6Ly91bmZvbGQubWRvYy5vbmxpbmUvgSZyZWFkZXJjYWNlcnRpZmljYXRlQHVu
Zm9sZC5tZG9jLm9ubGluZTAPBgNVHRMBAf8EBTADAQH/MFAGA1UdHwRJMEcwRaBD
oEGGP2h0dHBzOi8vdW5mb2xkLm1kb2Mub25saW5lL0NlcnRpZmljYXRlcy9SZWFk
ZXJDYUNlcnRpZmljYXRlLmNybDAKBggqhkjOPQQDAgNHADBEAiBsefFFeTSCN7k0
uyEw1EXPrCFnoYtfJdtwVEOc0K46mgIgNvjUPFl0sRMararb9jDvJ85PfYqDvDjA
6vRDBTsyyak=
-----END CERTIFICATE-----
`,

  // inji-mock-services x509_san_dns verifier (PR inji/inji-mock-services#172), works on Android and iOS.
  // "Inji Mock SAN DNS Root CA", P-256, valid to 2036-12-01, generated locally by
  // openid4vp-service/x509/generate-san-dns-root-ca.sh. Its private key stays in that clone and is never committed.
  // SHA-256 BB:6F:02:45:BD:5B:2F:A1:B3:2D:96:EC:23:90:7C:DD:3F:B4:E6:3C:4E:F2:77:06:B2:E3:69:89:B3:A2:2C:63
  // For each new tunnel host: run generate-san-dns-certificates.sh and restart the mock; this CA stays the same.
  CA2: `
-----BEGIN CERTIFICATE-----
MIICAjCCAaegAwIBAgIUS7dS/Uv42WjrRfVL/T+/IMA6tlEwCgYIKoZIzj0EAwIw
TjELMAkGA1UEBhMCSU4xGzAZBgNVBAoMEkluamkgTW9jayBTZXJ2aWNlczEiMCAG
A1UEAwwZSW5qaSBNb2NrIFNBTiBETlMgUm9vdCBDQTAeFw0yNjEyMDQxMTQ2MTFa
Fw0zNjEyMDExMTQ2MTFaME4xCzAJBgNVBAYTAklOMRswGQYDVQQKDBJJbmppIE1v
Y2sgU2VydmljZXMxIjAgBgNVBAMMGUluamkgTW9jayBTQU4gRE5TIFJvb3QgQ0Ew
WTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAARAcAEgY+bNsg8oopTDM+vikNcBDu4X
uQ0rGXb5dyk7sDhx2jo9I/zKDLs9k7pMoRfLIYPbRKkAV15eOhiZc+JPo2MwYTAd
BgNVHQ4EFgQU6tzQ/eY+w6YJ6GOCSsgarj0Lru8wHwYDVR0jBBgwFoAU6tzQ/eY+
w6YJ6GOCSsgarj0Lru8wDwYDVR0TAQH/BAUwAwEB/zAOBgNVHQ8BAf8EBAMCAQYw
CgYIKoZIzj0EAwIDSQAwRgIhANRfe7p3cax+A1GghyGQzIaMF1PmQDK8kQchLe/8
d3usAiEAyhpvMGKvGHZINWRn3VjQOnTzOf5dBYfFIBZSJtA315U=
-----END CERTIFICATE-----
`,

  // inji-verify x509_san_dns verifier, client_id x509_san_dns:test.example.com (its bundled sample keystore,
  // verify-core/src/main/resources/sample-keystore/test.p12). Self-signed Ed25519 leaf, CA:FALSE, SAN test.example.com,
  // valid to 2029-08-19, so it is pinned as its own trust anchor.
  // SHA-256 2D:80:E7:A8:97:19:E8:BE:77:34:3F:54:4E:77:C7:CC:D0:B2:13:BE:07:53:3C:92:E5:15:4A:5B:0C:D9:34:73
  // Its response_uri is on the inji-verify host, not test.example.com, so it also needs skip_response_uri_host_match
  // (see OpenID4VPHelper.ts).
  CA3: `
-----BEGIN CERTIFICATE-----
MIIBszCCAWWgAwIBAgIUPDfNTe/tumHbOKIuS1RTSS9L+1EwBQYDK2VwMDoxCzAJ
BgNVBAYTAklOMQ0wCwYDVQQKDARUZXN0MQ0wCwYDVQQLDARUZXN0MQ0wCwYDVQQD
DAR0ZXN0MB4XDTI2MDgyMDEzMzUwNFoXDTI5MDgxOTEzMzUwNFowOjELMAkGA1UE
BhMCSU4xDTALBgNVBAoMBFRlc3QxDTALBgNVBAsMBFRlc3QxDTALBgNVBAMMBHRl
c3QwKjAFBgMrZXADIQC5NqEXdbLZXBJRpbIyoN7BR/g3YaIpu1Ccv485cnXbHKN9
MHswHQYDVR0OBBYEFEK1pNdfd5vCSvp38wdTPxBlxwW7MB8GA1UdIwQYMBaAFEK1
pNdfd5vCSvp38wdTPxBlxwW7MAwGA1UdEwEB/wQCMAAwDgYDVR0PAQH/BAQDAgbA
MBsGA1UdEQQUMBKCEHRlc3QuZXhhbXBsZS5jb20wBQYDK2VwA0EA2+o0adKCB6mf
jRSkMZ/D9ZLNeBGc4hDj2EwKYXBPhVnGqDIbzX7jz3Bs/Oeh263dovtAy5NDuqG3
JlVPx+vKBw==
-----END CERTIFICATE-----
`,

  // Hovi x509_hash verifier (client_id x509_hash:m4qccQ8JLdIhBz2APzJB87CxJTQyxLJJtLupZ63wChE). Its leaf
  // (CN=Hovi, SAN core-agent.hovi.id) is issued by the German EUDI sandbox registrar CA "C=DE, CN=German Registrar",
  // listed in https://trustlists-sandbox.eudihub.de/wrpac-provider.jwt. P-256, valid to 2028-01-16.
  // SHA-256 74:21:22:1C:B1:DA:97:B3:ED:B4:AD:2C:CB:4D:00:CB:DC:ED:1E:13:16:BF:67:68:E6:77:21:8C:DB:24:6D:3E
  CA4: `
-----BEGIN CERTIFICATE-----
MIICLzCCAdSgAwIBAgIUHyRjE466YA7tc888k03Ou2QodF4wCgYIKoZIzj0EAwIw
KDELMAkGA1UEBhMCREUxGTAXBgNVBAMMEEdlcm1hbiBSZWdpc3RyYXIwHhcNMjYw
MTE2MTExNTU0WhcNMjgwMTE2MTExNTU0WjAoMQswCQYDVQQGEwJERTEZMBcGA1UE
AwwQR2VybWFuIFJlZ2lzdHJhcjBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABMef
Y2X4ixfRkWEvp9grF2i21z6PKZsr8zzBaJ/+GnotCeH2cJ6GtLhxXhHfJjrETsMN
IGhVaJoHoHcZTBHJrfyjgdswgdgwHQYDVR0OBBYEFKnCo9ovbaxU7s65TugsySwA
g4AzMB8GA1UdIwQYMBaAFKnCo9ovbaxU7s65TugsySwAg4AzMBIGA1UdEwEB/wQI
MAYBAf8CAQAwDgYDVR0PAQH/BAQDAgEGMCoGA1UdEgQjMCGGH2h0dHBzOi8vc2Fu
ZGJveC5ldWRpLXdhbGxldC5vcmcwRgYDVR0fBD8wPTA7oDmgN4Y1aHR0cHM6Ly9z
YW5kYm94LmV1ZGktd2FsbGV0Lm9yZy9zdGF0dXMtbWFuYWdlbWVudC9jcmwwCgYI
KoZIzj0EAwIDSQAwRgIhAIY7ERpRrDRl0lr5H5uxjJ83JR4qua2sfPKxX+pl4Qw+
AiEA2qL6LXVORA2r2VZjSEknfciwIG7laA12kjnyGAD3V/A=
-----END CERTIFICATE-----
`,

  // CA5: `
  // -----BEGIN CERTIFICATE-----
  // paste the certificate here
  // -----END CERTIFICATE-----
  // `,
};

// Base64 DER of each CA above, the format verifier_trust_anchors expects
export function getLocalTestVerifierTrustAnchors(): string[] {
  return Object.entries(LOCAL_TEST_VERIFIER_CA_CERTIFICATES).flatMap(
    ([name, certificate]) => {
      const base64Der = certificate
        .replace(/-----(BEGIN|END) CERTIFICATE-----/g, '')
        .replace(/\s+/g, '');
      if (!isBase64DerCertificate(base64Der)) {
        console.warn(
          `Local test verifier CA ${name} is not a PEM or base64 DER certificate, skipping it`,
        );
        return [];
      }
      return [base64Der];
    },
  );
}

// Standard base64 whose first byte is 0x30, the DER SEQUENCE every
// certificate starts with
function isBase64DerCertificate(value: string): boolean {
  if (value.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(value)) {
    return false;
  }
  try {
    return base64ToByteArray(value)[0] === 0x30;
  } catch (error) {
    return false;
  }
}
