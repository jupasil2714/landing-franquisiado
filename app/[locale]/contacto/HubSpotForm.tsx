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
      data-form-id="df6c4996-896c-47d6-84d5-5ca8c588d590"
      data-portal-id="146929315"
    />
  );
}
