"use client";
// Google login button (Google Identity Services).
// Client ID .env.local / Vercel env theke ase: NEXT_PUBLIC_GOOGLE_CLIENT_ID
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { googleLogin } from "../lib/auth";

declare global {
  interface Window { google?: any }
}

export default function GoogleButton() {
  const router = useRouter();
  const boxRef = useRef<HTMLDivElement>(null);
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!clientId || !boxRef.current) return;
    let cancelled = false;

    async function onCredential(response: any) {
      try {
        await googleLogin(response.credential);
        toast.success("Google diye login hoyeche! 🎉");
        router.push("/");
      } catch (err: any) {
        toast.error(err.message || "Google login hoy ni");
      }
    }

    function render() {
      if (cancelled || !window.google || !boxRef.current) return;
      window.google.accounts.id.initialize({ client_id: clientId, callback: onCredential });
      boxRef.current.innerHTML = "";
      window.google.accounts.id.renderButton(boxRef.current, {
        theme: "outline",
        size: "large",
        shape: "pill",
        text: "continue_with",
        width: Math.min(boxRef.current.offsetWidth || 320, 400),
      });
    }

    if (window.google) {
      render();
    } else {
      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.onload = render;
      script.onerror = () => toast.error("Google login load hoy ni, abar try koro");
      document.head.appendChild(script);
    }
    return () => { cancelled = true; };
  }, [clientId, router]);

  if (!clientId) {
    // Client ID na thakle button dekhabe, click korle bujhiye dibe setup baki
    return (
      <button
        type="button"
        onClick={() => toast.info("Google login setup baki ache")}
        className="w-full border border-teal-200 text-teal-800 px-4 py-2.5 rounded-full font-semibold bg-white hover:bg-teal-50"
      >
        <span className="font-bold text-teal-700">G</span>&nbsp; Google diye login
      </button>
    );
  }

  return <div ref={boxRef} className="w-full flex justify-center min-h-[44px]" />;
}
