import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from "react";

// Cloudflare's public test key always passes. Set VITE_TURNSTILE_SITE_KEY to your real key for production.
const TEST_SITE_KEY = "1x00000000000000000000AA";
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || TEST_SITE_KEY;

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let scriptPromise;

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve(window.turnstile);
      script.onerror = () => {
        scriptPromise = undefined;
        reject(new Error("Turnstile failed to load"));
      };
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
}

/**
 * Cloudflare Turnstile widget. Renders inside a <form>, where it adds the hidden
 * `cf-turnstile-response` field that is submitted with the rest of the form data.
 */
export const Turnstile = forwardRef(function Turnstile({ onToken, onExpire, onError, className = "" }, ref) {
  const containerRef = useRef(null);
  const widgetRef = useRef(null);
  const handlers = useRef({ onToken, onExpire, onError });
  useLayoutEffect(() => {
    handlers.current = { onToken, onExpire, onError };
  });

  useImperativeHandle(ref, () => ({
    reset: () => {
      if (widgetRef.current !== null) window.turnstile?.reset(widgetRef.current);
    },
  }));

  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !containerRef.current) return;
        widgetRef.current = turnstile.render(containerRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "dark",
          size: "flexible",
          callback: (token) => handlers.current.onToken?.(token),
          "expired-callback": () => handlers.current.onExpire?.(),
          "error-callback": (code) => handlers.current.onError?.(code),
        });
      })
      .catch(() => handlers.current.onError?.("script-load"));
    return () => {
      cancelled = true;
      if (widgetRef.current !== null) window.turnstile?.remove(widgetRef.current);
      widgetRef.current = null;
    };
  }, []);

  return <div ref={containerRef} className={className} />;
});
