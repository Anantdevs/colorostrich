// src/lib/uploads.js
import { API_BASE } from "./apiBase.js"; // you said this exists
import { authFetch } from "./authFetch.js"; // optional centralized fetch

export async function uploadArtistFile(targetId, file, { onProgress } = {}) {
  // targetId is expected to be the owning user id (User._id) OR a profile id.
  // The backend we've prepared handles both, so we simply call the route.
  if (!file) return null;

  const url = `${API_BASE}/api/artists/${targetId}/upload`;

  // if caller provided onProgress -> use XHR to get upload progress
  if (typeof onProgress === "function") {
    return uploadWithXhr(url, file, onProgress);
  }

  // simple fetch path
  const fd = new FormData();
  fd.append("file", file);

  const token = localStorage.getItem("token");
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  console.log(url);
  const res = await fetch(url, {
    method: "POST",
    body: fd,
    headers, // don't set content-type
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Upload failed: ${res.status} ${res.statusText} ${text}`);
  }

  const json = await res.json();
  // Normalize response fields
  return {
    url:
      json.image?.url ??
      json.image?.secure_url ??
      json.image?.secureUrl ??
      json.image?.url ??
      json.url,
    publicId: json.image?.publicId ?? json.image?.public_id ?? json.publicId,
    raw: json,
  };
}

// XHR helper for progress
function uploadWithXhr(url, file, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);
    const token = localStorage.getItem("token");
    if (token) xhr.setRequestHeader("Authorization", `Bearer ${token}`);

    xhr.upload.onprogress = (evt) => {
      if (evt.lengthComputable) {
        const percent = Math.round((evt.loaded / evt.total) * 100);
        onProgress(percent);
      }
    };

    xhr.onreadystatechange = () => {
      if (xhr.readyState !== 4) return;
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const json = JSON.parse(xhr.responseText || "{}");
          resolve({
            url: json.image?.url ?? json.image?.secure_url ?? json.url,
            publicId: json.image?.publicId ?? json.image?.public_id,
            raw: json,
          });
        } catch (err) {
          resolve({ url: null, publicId: null, raw: xhr.responseText });
        }
      } else {
        let msg = `Upload failed: ${xhr.status} ${xhr.statusText}`;
        try {
          const parsed = JSON.parse(xhr.responseText || "{}");
          msg = parsed.message ?? JSON.stringify(parsed);
        } catch {}
        reject(new Error(msg));
      }
    };

    const fd = new FormData();
    fd.append("file", file);
    xhr.send(fd);
  });
}
