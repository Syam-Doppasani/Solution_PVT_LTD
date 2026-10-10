"use client";

const AUTH_KEY = "whitesea_admin_session";
const BIOMETRIC_CREDENTIAL_KEY = "whitesea_admin_webauthn_cred";
const ADMIN_CONFIG_KEY = "whitesea_admin_credentials";

export interface AdminCredentials {
  username: string;
  passwordHash: string; // Plain/simple comparison for client admin auth
}

const DEFAULT_ADMIN: AdminCredentials = {
  username: "admin",
  passwordHash: "admin123", // Default credentials: admin / admin123
};

// Check if user is currently logged in
export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const session = localStorage.getItem(AUTH_KEY);
    return session === "authenticated";
  } catch {
    return false;
  }
}

// Log in with Username and Password
export function loginWithPassword(user: string, pass: string): boolean {
  if (typeof window === "undefined") return false;
  
  const savedConfigRaw = localStorage.getItem(ADMIN_CONFIG_KEY);
  const currentConfig: AdminCredentials = savedConfigRaw
    ? JSON.parse(savedConfigRaw)
    : DEFAULT_ADMIN;

  if (
    user.trim().toLowerCase() === currentConfig.username.toLowerCase() &&
    pass === currentConfig.passwordHash
  ) {
    localStorage.setItem(AUTH_KEY, "authenticated");
    return true;
  }
  return false;
}

// Log out admin
export function logoutAdmin(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_KEY);
}

// Update Admin Credentials
export function updateAdminCredentials(newUsername: string, newPassword: string): void {
  if (typeof window === "undefined") return;
  const config: AdminCredentials = {
    username: newUsername,
    passwordHash: newPassword,
  };
  localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify(config));
}

// WebAuthn / Biometric Helper Functions
export function isBiometricSupported(): boolean {
  if (typeof window === "undefined") return false;
  return !!(
    window.PublicKeyCredential &&
    typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable === "function"
  );
}

// Check if biometric credential is already registered on this device
export function hasRegisteredBiometric(): boolean {
  if (typeof window === "undefined") return false;
  return !!localStorage.getItem(BIOMETRIC_CREDENTIAL_KEY);
}

// Register Fingerprint / Biometric Passkey on device
export async function registerBiometricPasskey(): Promise<{ success: boolean; message: string }> {
  if (!isBiometricSupported()) {
    return { success: false, message: "Biometric authentication is not supported on this device/browser." };
  }

  try {
    const challenge = new Uint8Array(32);
    window.crypto.getRandomValues(challenge);

    const userId = new Uint8Array(16);
    window.crypto.getRandomValues(userId);

    const publicKeyCredentialCreationOptions: PublicKeyCredentialCreationOptions = {
      challenge,
      rp: {
        name: "WhiteSea Labs CRM Admin",
        id: window.location.hostname === "localhost" ? "localhost" : window.location.hostname,
      },
      user: {
        id: userId,
        name: "admin@whitesealabs.com",
        displayName: "CRM Admin",
      },
      pubKeyCredParams: [
        { alg: -7, type: "public-key" },  // ES256
        { alg: -257, type: "public-key" } // RS256
      ],
      authenticatorSelection: {
        authenticatorAttachment: "platform", // Use device fingerprint / FaceID sensor
        userVerification: "required",
      },
      timeout: 60000,
      attestation: "none",
    };

    const credential = (await navigator.credentials.create({
      publicKey: publicKeyCredentialCreationOptions,
    })) as PublicKeyCredential | null;

    if (credential) {
      // Save registration marker
      const credData = {
        id: credential.id,
        rawId: Array.from(new Uint8Array(credential.rawId)),
        registeredAt: new Date().toISOString(),
      };
      localStorage.setItem(BIOMETRIC_CREDENTIAL_KEY, JSON.stringify(credData));
      return { success: true, message: "Fingerprint / Biometric registered successfully!" };
    }
    return { success: false, message: "Failed to register biometric credential." };
  } catch (err: any) {
    console.error("Biometric registration error:", err);
    return {
      success: false,
      message: err.message || "Biometric registration was cancelled or failed.",
    };
  }
}

// Authenticate using Fingerprint / Biometric Passkey
export async function loginWithBiometric(): Promise<{ success: boolean; message: string }> {
  if (!isBiometricSupported()) {
    return { success: false, message: "Biometrics not supported on this device." };
  }

  const registeredData = localStorage.getItem(BIOMETRIC_CREDENTIAL_KEY);
  if (!registeredData) {
    return {
      success: false,
      message: "No fingerprint registered yet. Please log in with Username & Password first to enable fingerprint login.",
    };
  }

  try {
    const credObj = JSON.parse(registeredData);
    const challenge = new Uint8Array(32);
    window.crypto.getRandomValues(challenge);

    const publicKeyCredentialRequestOptions: PublicKeyCredentialRequestOptions = {
      challenge,
      timeout: 60000,
      rpId: window.location.hostname === "localhost" ? "localhost" : window.location.hostname,
      allowCredentials: [
        {
          id: new Uint8Array(credObj.rawId),
          type: "public-key",
          transports: ["internal"],
        },
      ],
      userVerification: "required",
    };

    const assertion = (await navigator.credentials.get({
      publicKey: publicKeyCredentialRequestOptions,
    })) as PublicKeyCredential | null;

    if (assertion) {
      localStorage.setItem(AUTH_KEY, "authenticated");
      return { success: true, message: "Fingerprint verified successfully!" };
    }
    return { success: false, message: "Fingerprint verification failed." };
  } catch (err: any) {
    console.error("Biometric login error:", err);
    return {
      success: false,
      message: err.message || "Biometric authentication failed or was cancelled.",
    };
  }
}
