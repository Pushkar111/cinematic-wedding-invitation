"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { wedding } from "@/config/wedding";
import "@/styles/response.css";

const { deadline, endpoint, maxGuests } = wedding.rsvp;
type Field = "name" | "attendance" | "guests" | "note";
type Stage = "editing" | "sending" | "prepared" | "confirmed";

const subscribe = () => () => {};

async function validate(data: FormData) {
  const { z } = await import("zod");
  const attending = data.get("attendance") === "yes";
  return z
    .object({
      name: z.string().trim().min(1, "Please enter your name.").max(80),
      attendance: z.enum(["yes", "no"], { error: "Please choose a response." }),
      guests: z
        .number()
        .int()
        .min(attending ? 1 : 0)
        .max(maxGuests),
      note: z.string().trim().max(500),
    })
    .safeParse({
      name: data.get("name"),
      attendance: data.get("attendance"),
      guests: attending ? Number(data.get("guests") ?? 1) : 0,
      note: data.get("note"),
    });
}

async function deliver(reply: object, signal: AbortSignal) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(reply),
    redirect: "error",
    signal,
  });
  if (
    response.status !== 204 &&
    (!response.ok || (await response.json())?.ok !== true)
  ) {
    throw new Error("Unconfirmed response");
  }
}

export function Response() {
  // Keep private form data out of native submissions while React loads.
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [stage, setStage] = useState<Stage>("editing");
  const [attending, setAttending] = useState(false);
  const [message, setMessage] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLHeadingElement>(null);
  const draft = useRef<HTMLTextAreaElement>(null);
  const request = useRef<AbortController | null>(null);
  const focusInvalid = useRef(false);
  const finished = stage === "prepared" || stage === "confirmed";

  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (finished) result.current?.focus();
    else if (message)
      form.current?.querySelector<HTMLInputElement>("input:checked")?.focus();
  }, [finished, message]);
  useEffect(() => {
    if (focusInvalid.current) {
      focusInvalid.current = false;
      form.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    }
  }, [errors]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (request.current) return;
    const formData = new FormData(event.currentTarget);
    const controller = new AbortController();
    request.current = controller;
    setStage("sending");
    setAnnouncement("");
    let timeout: number | undefined;
    try {
      const parsed = await validate(formData);
      if (controller.signal.aborted) return;
      if (!parsed.success) {
        focusInvalid.current = true;
        setErrors(
          Object.fromEntries(
            parsed.error.issues.map((issue) => [issue.path[0], issue.message]),
          ),
        );
        setStage("editing");
        return;
      }
      setErrors({});
      if (endpoint) {
        timeout = window.setTimeout(() => controller.abort(), 15000);
        await deliver(parsed.data, controller.signal);
        setStage("confirmed");
      } else {
        const { name, guests, note } = parsed.data;
        const response =
          guests === 0
            ? "I’m sorry I won’t be able to attend. I’ll be thinking of you both."
            : guests === 1
              ? "I’d love to join you! I’ll be coming on my own."
              : `We’d love to join you! There will be ${guests} of us, including me.`;
        setMessage(
          [
            `Dear ${wedding.bride} & ${wedding.groom},`,
            response,
            note,
            `With love,\n${name}`,
          ]
            .filter(Boolean)
            .join("\n\n"),
        );
        setStage("prepared");
      }
    } catch {
      setAnnouncement(
        endpoint
          ? "We couldn’t confirm delivery. Check with the hosts before trying again. Your reply is still here."
          : "We couldn’t prepare your reply. Check your connection and try again.",
      );
      setStage("editing");
    } finally {
      window.clearTimeout(timeout);
      request.current = null;
    }
  }

  async function sendDraft(method: "copy" | "share") {
    setAnnouncement("");
    try {
      if (method === "share") {
        await navigator.share({ text: message });
      } else {
        await navigator.clipboard.writeText(message);
        setAnnouncement(
          "Copied. Paste your reply into a message to the hosts.",
        );
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      draft.current?.focus();
      draft.current?.select();
      setAnnouncement(
        "Please copy the selected text and send it to the hosts.",
      );
    }
  }

  function fieldProps(field: Field) {
    return {
      name: field,
      "aria-invalid": !!errors[field],
      "aria-describedby": errors[field] ? `reply-${field}-error` : undefined,
    };
  }

  function warning(field: Field) {
    return (
      errors[field] && (
        <span className="reply-error" role="alert" id={`reply-${field}-error`}>
          {errors[field]}
        </span>
      )
    );
  }

  return (
    <section tabIndex={-1} id="rsvp" aria-labelledby="reply-heading">
      <div className="reply-wrap">
        <p className="kicker">RSVP</p>
        <h2 id="reply-heading">Will you join us?</h2>
        <p>Please respond by {deadline}.</p>
        <noscript>
          <style>{`#rsvp form{display:none}`}</style>
          <p>
            Reply directly to the hosts with your name, whether you can attend
            and how many will be joining you.
          </p>
        </noscript>
        <form
          method="post"
          ref={form}
          hidden={finished}
          onSubmit={submit}
          onChange={(event) => {
            const key = event.target.name as Field;
            if (errors[key]) setErrors({ ...errors, [key]: undefined });
            if (announcement) setAnnouncement("");
          }}
          noValidate
        >
          <fieldset
            disabled={!ready || stage === "sending"}
            className="reply-fields"
          >
            <legend className="reply-legend">Your response</legend>
            <div className="reply-options">
              <label>
                <input
                  type="radio"
                  {...fieldProps("attendance")}
                  value="yes"
                  required
                  onChange={() => setAttending(true)}
                />
                Joyfully attending
              </label>
              <label>
                <input
                  type="radio"
                  {...fieldProps("attendance")}
                  value="no"
                  required
                  onChange={() => setAttending(false)}
                />
                Unable to attend
              </label>
            </div>
            {warning("attendance")}
            <div className="reply-person">
              <label>
                Your name
                <input
                  type="text"
                  {...fieldProps("name")}
                  autoComplete="name"
                  required
                  maxLength={80}
                  dir="auto"
                />
                {warning("name")}
              </label>
              {attending && maxGuests > 1 && (
                <label>
                  Party size
                  <select {...fieldProps("guests")} defaultValue="1">
                    {Array.from({ length: maxGuests }, (_, i) => (
                      <option key={i} value={i + 1}>
                        {i + 1} {i === 0 ? "guest" : "guests"} incl. you
                      </option>
                    ))}
                  </select>
                  {warning("guests")}
                </label>
              )}
            </div>
            <label>
              A note for the couple (optional)
              <textarea
                {...fieldProps("note")}
                maxLength={500}
                rows={2}
                dir="auto"
              />
              {warning("note")}
            </label>
            {!endpoint && (
              <p>You’ll review your reply and send it to the hosts yourself.</p>
            )}
            <button type="submit" className="action">
              {stage === "sending"
                ? endpoint
                  ? "Sending…"
                  : "Preparing…"
                : endpoint
                  ? "Send RSVP"
                  : "Prepare reply"}
            </button>
          </fieldset>
        </form>
        {finished && (
          <div className="reply-result">
            <h3 ref={result} tabIndex={-1}>
              {stage === "confirmed"
                ? "Thank you for your reply"
                : "Your reply is ready"}
            </h3>
            {stage === "confirmed" ? (
              <p>Your RSVP has been received.</p>
            ) : (
              <>
                <p>
                  Your reply hasn’t been sent. Share it with the hosts or copy
                  it into a message.
                </p>
                <textarea
                  ref={draft}
                  aria-label="Prepared reply"
                  rows={7}
                  value={message}
                  readOnly
                />
                <div className="reply-buttons">
                  <button
                    type="button"
                    className="action"
                    onClick={() => sendDraft("copy")}
                  >
                    Copy reply
                  </button>
                  {typeof navigator !== "undefined" &&
                    typeof navigator.share === "function" && (
                      <button
                        type="button"
                        className="action"
                        onClick={() => sendDraft("share")}
                      >
                        Share reply
                      </button>
                    )}
                  <button
                    type="button"
                    className="reply-edit"
                    onClick={() => {
                      setAnnouncement("");
                      setStage("editing");
                    }}
                  >
                    Edit reply
                  </button>
                </div>
              </>
            )}
          </div>
        )}
        <p className="reply-status" role="status">
          {announcement}
        </p>
      </div>
    </section>
  );
}
