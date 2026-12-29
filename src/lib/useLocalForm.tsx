import { useState, type FormEvent } from "react";
import { Byte } from "../components/Byte";

/**
 * Checks a form with the browser's own rules and, since there's no server yet,
 * shows what it would have sent instead of sending it.
 */
export const useLocalForm = () => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<Record<string, string> | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const found: Record<string, string> = {};
    let first: HTMLElement | null = null;
    form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea").forEach((f) => {
      if (f.disabled || f.closest("[hidden]") || !f.name) return;
      if (!f.checkValidity()) { found[f.name] = f.validationMessage; first ??= f; }
    });
    setErrors(found);
    if (first) { (first as HTMLElement).focus(); setSent(null); return; }
    const data: Record<string, string> = {};
    new FormData(form).forEach((v, k) => { if (String(v).trim()) data[k] = String(v); });
    setSent(data);
    requestAnimationFrame(() => form.querySelector(".result")?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };

  /** The error under a field, if it has one. */
  const err = (name: string) => (errors[name] ? <span className="err">{errors[name]}</span> : null);

  const result = (
    <div className="result" aria-live="polite">
      {sent && (
        <>
          <div className="form-warn"><strong>Not sent.</strong><span>This form isn't connected to anywhere yet, so nothing was saved or sent. This is what it would send:</span></div>
          <div className="byte-says"><Byte pose="laptop2" /><p>&gt; saved nowhere yet. this is what Byte would send:</p></div>
          <pre>{JSON.stringify(sent, null, 2)}</pre>
        </>
      )}
    </div>
  );

  return { onSubmit, err, result };
};
