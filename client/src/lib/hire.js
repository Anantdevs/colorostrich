// src/lib/hire.js
import { authFetch } from "./authFetch.js";

/**
 * payload: {
 *   artistId, title, description, size, medium, numberOfHeads,
 *   deliveryAddress, totalPrice, currency, attachments: [{ url, publicId }]
 * }
 */

export async function createHireRequest(payload) {
  return await authFetch("/api/hire", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
