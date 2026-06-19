"use client";

import { useEffect } from "react";

export default function HubSpotForm() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://js-eu1.hsforms.net/forms/embed/146929315.js";
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div
      className="hs-form-frame"
      data-region="eu1"
      data-form-id="88fc8691-1d99-4d01-947f-0dc8cb6383b2"
      data-portal-id="146929315"
    />
  );
}
