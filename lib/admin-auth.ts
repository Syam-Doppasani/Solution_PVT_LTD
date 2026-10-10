"use client";

export interface BiometricCredential {
  id: string;
  rawId: number[];
  deviceName: string;
  registeredAt: string;
}

export interface AdminUser {
  id: string;
  username: string;
  fullName: string;
  email: string;
  passwordHash: string;
  role: "Super Admin" | "CRM Admin" | "Sales Manager";
  createdAt: string;
  biometrics: BiometricCredential[];
}

const AUTH_SESSION_KEY = "whitesea_admin_current_session";
const ADMIN_USERS_LIST_KEY = "whitesea_admin_users_list";

const INITIAL_ADMINS: AdminUser[] = [
  {
    id: "admin_101",
    username: "admin",
    fullName: "Primary Super Admin",
    email: "admin@whitesealabs.com",
    passwordHash: "admin123",
    role: "Super Admin",
    createdAt: "2026-10-10",
    biometrics: [],
  },
  {
    id: "admin_102",
    username: "sarah",
    fullName: "Sarah Jenkins",
    email: "sarah@whitesealabs.com",
    passwordHash: "sarah2026",
    role: "CRM Admin",
    createdAt: "2026-10-10",
    biometrics: [],
  },
];

export function getAdminUsers(): AdminUser[] {
  if (typeof window === "undefined") return INITIAL_ADMINS;
  try {
    const raw = localStorage.getItem(ADMIN_USERS_LIST_KEY);
    if (!raw) {
      localStorage.setItem(ADMIN_USERS_LIST_KEY, JSON.stringify(INITIAL_ADMINS));
      return INITIAL_ADMINS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_ADMINS;
  }
}

export function getCurrentAdmin(): AdminUser | null {
  if (typeof window === "undefined") return null;
  try {
    const currentId = localStorage.getItem(AUTH_SESSION_KEY);
    if (!currentId) return null;
    const users = getAdminUsers();
    return users.find((u) => u.id === currentId) || null;
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return getCurrentAdmin() !== null;
}

export function loginWithPassword(
  user: string,
  pass: string
): { success: boolean; admin?: AdminUser; error?: string } {
  if (typeof window === "undefined") return { success: false, error: "Browser required" };
  const users = getAdminUsers();
  const found = users.find(
    (u) => u.username.toLowerCase() === user.trim().toLowerCase() && u.passwordHash === pass
  );

  if (found) {
    localStorage.setItem(AUTH_SESSION_KEY, found.id);
    return { success: true, admin: found };
  }
  return { success: false, error: "Invalid username or password" };
}

export function logoutAdmin(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_SESSION_KEY);
}

export function addAdminUser(
  data: Omit<AdminUser, "id" | "createdAt" | "biometrics">
): AdminUser {
  const current = getAdminUsers();
  const newAdmin: AdminUser = {
    id: `admin_${Date.now().toString().slice(-6)}`,
    ...data,
    createdAt: new Date().toISOString().slice(0, 10),
    biometrics: [],
  };
  const updated = [...current, newAdmin];
  if (typeof window !== "undefined") {
    localStorage.setItem(ADMIN_USERS_LIST_KEY, JSON.stringify(updated));
  }
  return newAdmin;
}

export function deleteAdminUser(adminId: string): boolean {
  const current = getAdminUsers();
  if (current.length <= 1) return false; // Prevent deleting last admin
  const updated = current.filter((u) => u.id !== adminId);
  if (typeof window !== "undefined") {
    localStorage.setItem(ADMIN_USERS_LIST_KEY, JSON.stringify(updated));
  }
  return true;
}

export function updateAdminUser(adminId: string, updates: Partial<AdminUser>): AdminUser[] {
  const current = getAdminUsers();
  const updated = current.map((u) => (u.id === adminId ? { ...u, ...updates } : u));
  if (typeof window !== "undefined") {
    localStorage.setItem(ADMIN_USERS_LIST_KEY, JSON.stringify(updated));
  }
  return updated;
}

// WebAuthn / Biometric Functions for Multi-Admin
export function isBiometricSupported(): boolean {
  if (typeof window === "undefined") return false;
  return !!(
    window.PublicKeyCredential &&
    typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable === "function"
  );
}

// Total number of registered fingerprints across all admin users
export function getTotalRegisteredBiometrics(): number {
  const users = getAdminUsers();
  return users.reduce((acc, user) => acc + (user.biometrics?.length || 0), 0);
}

// Register Fingerprint for a specific Admin user
export async function registerBiometricForAdmin(
  adminId: string,
  deviceName: string = "Mobile Fingerprint Scanner"
): Promise<{ success: boolean; message: string }> {
  if (!isBiometricSupported()) {
    return { success: false, message: "Biometric authentication is not supported on this device." };
  }

  const users = getAdminUsers();
  const targetAdmin = users.find((u) => u.id === adminId);
  if (!targetAdmin) {
    return { success: false, message: "Admin user not found." };
  }

  try {
    const challenge = new Uint8Array(32);
    window.crypto.getRandomValues(challenge);

    const userId = new Uint8Array(16);
    window.crypto.getRandomValues(userId);

    const publicKeyCredentialCreationOptions: PublicKeyCredentialCreationOptions = {
      challenge,
      rp: {
        name: "WhiteSea CRM Admin",
        id: window.location.hostname === "localhost" ? "localhost" : window.location.hostname,
      },
      user: {
        id: userId,
        name: targetAdmin.email,
        displayName: `${targetAdmin.fullName} (${targetAdmin.username})`,
      },
      pubKeyCredParams: [
        { alg: -7, type: "public-key" },
        { alg: -257, type: "public-key" },
      ],
      authenticatorSelection: {
        authenticatorAttachment: "platform",
        userVerification: "required",
      },
      timeout: 60000,
      attestation: "none",
    };

    const credential = (await navigator.credentials.create({
      publicKey: publicKeyCredentialCreationOptions,
    })) as PublicKeyCredential | null;

    if (credential) {
      const newBiometric: BiometricCredential = {
        id: credential.id,
        rawId: Array.from(new Uint8Array(credential.rawId)),
        deviceName: deviceName || "Mobile Device Fingerprint",
        registeredAt: new Date().toISOString().slice(0, 16).replace("T", " "),
      };

      const updatedBiometrics = [...(targetAdmin.biometrics || []), newBiometric];
      updateAdminUser(adminId, { biometrics: updatedBiometrics });

      return {
        success: true,
        message: `Fingerprint linked successfully for ${targetAdmin.fullName}!`,
      };
    }
    return { success: false, message: "Failed to register fingerprint." };
  } catch (err: any) {
    console.error("Biometric registration error:", err);
    return {
      success: false,
      message: err.message || "Biometric registration was cancelled or failed.",
    };
  }
}

// Authenticate using WebAuthn Fingerprint across all Admin users
export async function loginWithBiometric(): Promise<{
  success: boolean;
  admin?: AdminUser;
  message: string;
}> {
  if (!isBiometricSupported()) {
    return { success: false, message: "Biometrics not supported on this device." };
  }

  const users = getAdminUsers();
  const allCreds: { id: string; rawId: number[]; admin: AdminUser }[] = [];

  users.forEach((user) => {
    (user.biometrics || []).forEach((b) => {
      allCreds.push({ id: b.id, rawId: b.rawId, admin: user });
    });
  });

  if (allCreds.length === 0) {
    return {
      success: false,
      message:
        "No fingerprints registered yet. Please log in with Username & Password first to link your phone's fingerprint scanner.",
    };
  }

  try {
    const challenge = new Uint8Array(32);
    window.crypto.getRandomValues(challenge);

    const publicKeyCredentialRequestOptions: PublicKeyCredentialRequestOptions = {
      challenge,
      timeout: 60000,
      rpId: window.location.hostname === "localhost" ? "localhost" : window.location.hostname,
      allowCredentials: allCreds.map((c) => ({
        id: new Uint8Array(c.rawId),
        type: "public-key",
        transports: ["internal"],
      })),
      userVerification: "required",
    };

    const assertion = (await navigator.credentials.get({
      publicKey: publicKeyCredentialRequestOptions,
    })) as PublicKeyCredential | null;

    if (assertion) {
      const assertionRawId = Array.from(new Uint8Array(assertion.rawId));

      // Strict match by credential string ID or exact byte array match
      const matched = allCreds.find(
        (c) =>
          c.id === assertion.id ||
          (c.rawId.length === assertionRawId.length &&
            c.rawId.every((val, index) => val === assertionRawId[index]))
      );

      if (matched && matched.admin) {
        localStorage.setItem(AUTH_SESSION_KEY, matched.admin.id);
        return {
          success: true,
          admin: matched.admin,
          message: `Fingerprint verified! Welcome back, ${matched.admin.fullName}.`,
        };
      } else {
        return {
          success: false,
          message: "Fingerprint credential was not recognized for any registered admin account.",
        };
      }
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

// Backward Compatibility Aliases for Next.js Fast Refresh
export function hasRegisteredBiometric(): boolean {
  return getTotalRegisteredBiometrics() > 0;
}

export async function registerBiometricPasskey(): Promise<{ success: boolean; message: string }> {
  const current = getCurrentAdmin();
  const targetId = current ? current.id : "admin_101";
  return registerBiometricForAdmin(targetId);
}

export function updateAdminCredentials(newUsername: string, newPassword: string): void {
  const current = getCurrentAdmin();
  const targetId = current ? current.id : "admin_101";
  updateAdminUser(targetId, { username: newUsername, passwordHash: newPassword });
}

