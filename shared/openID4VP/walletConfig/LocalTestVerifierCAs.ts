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

  // CA2: `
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
