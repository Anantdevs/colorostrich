import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "react-feather"; // optional
import { useAuth } from "../auth/AuthProvider";

export default function Sidebar({ open, onClose, user, onLogout }) {
  const { logout: setLogout } = useAuth();

  // We start with mounted=false to avoid racing into visible=true during first render.
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  // Animation duration in ms (must match Tailwind duration-XXX)
  const ANIM_MS = 300;

  // When `open` prop changes, control mount/visible with small delays.
  useEffect(() => {
    let t;
    if (open) {
      console.log("[Sidebar] open=true -> mount and show");
      setMounted(true); // put DOM in place
      // small timeout ensures browser paints initial off-screen state first
      // requestAnimationFrame is good; fallback to setTimeout if needed
      const scheduleShow = () => {
        try {
          requestAnimationFrame(() => setVisible(true));
        } catch {
          // fallback (safe)
          t = setTimeout(() => setVisible(true), 20);
        }
      };
      scheduleShow();
    } else {
      console.log("[Sidebar] open=false -> hide then unmount");
      setVisible(false); // start exit animation
      // wait for animation to finish then unmount
      t = setTimeout(() => {
        setMounted(false);
      }, ANIM_MS);
    }

    return () => {
      if (t) clearTimeout(t);
    };
  }, [open]);

  // Prevent body scroll while mounted
  useEffect(() => {
    if (!mounted) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = prev);
  }, [mounted]);

  // Close on Escape
  useEffect(() => {
    if (!mounted) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mounted, onClose]);

  // debug logs — shows live state while developing
  useEffect(() => {
    console.log("[Sidebar] mounted:", mounted, "visible:", visible);
    return () => console.log("[Sidebar] cleanup (mounted:", mounted, ")");
  }, [mounted, visible]);

  // If not mounted then nothing in the DOM
  if (!mounted) return null;

  // Classes that animate based on `visible`
  const overlayClasses = [
    "fixed inset-0 z-50 bg-black/40 transition-opacity duration-300",
    visible ? "opacity-100" : "opacity-0",
  ].join(" ");

  const panelClasses = [
    "fixed right-0 top-0 z-60 h-screen w-80 max-w-full bg-white shadow-2xl p-6 overflow-auto transform transition-transform duration-300",
    visible ? "translate-x-0" : "translate-x-full",
  ].join(" ");

  const handleOverlayClick = () => onClose();

  const portalContent = (
    <>
      <div
        className={overlayClasses}
        onClick={handleOverlayClick}
        aria-hidden="true"
      />
      <aside
        className={panelClasses}
        role="dialog"
        aria-modal="true"
        aria-label="User sidebar"
      >
        <div className="absolute top-4 right-4">
          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-300"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center text-white font-bold text-lg overflow-hidden">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            ) : (
              (user?.name || "U")
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()
            )}
          </div>
          <div>
            <div className="text-lg font-semibold">{user?.name}</div>
            <div className="text-sm text-gray-500">{user?.email}</div>
          </div>
        </div>

        {/* menu */}
        <nav className="flex flex-col gap-3">
          <button className="text-left py-2 px-3 rounded hover:bg-gray-100">
            View Profile
          </button>
          <button className="text-left py-2 px-3 rounded hover:bg-gray-100">
            Settings
          </button>
          <button
            className="text-left py-2 px-3 rounded hover:bg-gray-100"
            onClick={() => {
              setLogout();
              onClose();
            }}
          >
            Logout
          </button>
          <div className="border-t my-4" />
          <button
            className="py-2 px-3 rounded bg-gradient-to-r from-purple-600 to-pink-600 text-white self-start"
            onClick={() => alert("My Collections")}
          >
            My Collections
          </button>
        </nav>
      </aside>
    </>
  );

  return createPortal(portalContent, document.body);
}
