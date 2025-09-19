import { secretKeySSS } from '@/constants/common.const';
import CryptoJS from 'crypto-js';

export const encrypt = (password: string): string => {
  return CryptoJS.AES.encrypt(password, secretKeySSS).toString();
};

export const base64ToUint8Array = (b64) => {
  const raw = atob(b64);
  const uint8Array = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) {
    uint8Array[i] = raw.charCodeAt(i);
  }
  return uint8Array;
};

export const getKey = async () => {
  const rawKey = new TextEncoder().encode(secretKeySSS);
  const key = await window.crypto.subtle.importKey(
    'raw',
    rawKey,
    { name: 'AES-GCM' },
    false,
    ['encrypt', 'decrypt'],
  );
  console.log('key', key);

  return key;
};

const makeKey = async (key) => {
  return await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(key),
    { name: 'AES-GCM' },
    false,
    ['encrypt', 'decrypt'],
  );
};

export const encryptIv = async (plaintext) => {
  const key = 'b9b7fdf0b8673165a0ba795842e127df'; // Ensure this is 32 bytes
  const iv = crypto.getRandomValues(new Uint8Array(12)); // Generate a 12-byte IV

  const encodedPlaintext = new TextEncoder().encode(plaintext);
  const secretKey = await makeKey(key);

  // Perform encryption
  const encrypted = await crypto.subtle.encrypt(
    {
      name: 'AES-GCM',
      iv,
      tagLength: 128, // Use 128-bit authentication tag
    },
    secretKey,
    encodedPlaintext,
  );

  // Extract ciphertext and tag
  const encryptedBytes = new Uint8Array(encrypted);
  const tagLength = 16; // 128-bit tag = 16 bytes
  const ciphertext = encryptedBytes.slice(0, -tagLength);
  const tag = encryptedBytes.slice(-tagLength);

  const encryptedData = {
    ciphertext: Buffer.from(ciphertext).toString('base64'),
    iv: Buffer.from(iv).toString('base64'),
    tag: Buffer.from(tag).toString('base64'), // Send tag separately
  };

  return encryptedData;
};
