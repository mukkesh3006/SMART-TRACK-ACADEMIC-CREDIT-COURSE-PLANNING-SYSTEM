import { Toaster as SonnerToaster } from "sonner";

/**
 * Central toast host, mounted once in App.jsx. Use the `toast()` API from
 * "sonner" anywhere to trigger notifications — styling is themed here.
 */
export function Toaster() {
  return (
    <SonnerToaster
      position="top-right"
      closeButton
      richColors
      toastOptions={{
        style: {
          fontFamily: "var(--font-body)",
          borderRadius: "0.625rem",
          border: "1px solid var(--color-hairline)",
        },
      }}
    />
  );
}
