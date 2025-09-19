// src/lib/commissionFlow.js
import { API_BASE } from "./apiBase.js";
import { uploadArtistFile } from "./uploads.js";
import { authFetch } from "./authFetch.js";

/**
 * Submit commission flow:
 * - first upload reference file (if any) via /api/artists/:id/upload
 * - then call /api/hire with JSON and attachments
 *
 * args:
 *  - artistId: resolved owner id (see resolveOwnerId in frontend)
 *  - artistObj: optional original artist object for debugging
 *  - file: File object or null
 *  - formData: object with title, description, price...
 *  - onUploadProgress: optional callback(percent)
 */
export async function submitCommission({
  artistId,
  artistObj,
  file,
  formData,
  onUploadProgress,
}) {
  if (!artistId) throw new Error("artistId required");

  // 1) upload file (if present)
  let attachments = [];
  if (file) {
    const uploaded = await uploadArtistFile(artistId, file, {
      onProgress: onUploadProgress,
    });
    attachments.push({
      url: uploaded.url,
      publicId: uploaded.publicId,
      meta: uploaded.raw?.image ?? uploaded.raw,
    });
  }

  // 2) create hire request
  const payload = {
    artistId, // important: this is the owner/user id or profile id (server handles both)
    ...formData,
    attachments,
  };

  const res = await authFetch(`/api/hire`, {
    method: "POST",
    body: JSON.stringify(payload),
  });

  // authFetch should throw on non-2xx; otherwise return parsed JSON
  return res;
}
