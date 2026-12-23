"use client";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  X,
  ArrowUpRight,
  Code2,
  Megaphone,
  PenTool,
  MessageSquarePlus,
} from "lucide-react";
import { fields, schema, services } from "../../lib/contact";

export default function Contact({ close }: { close: () => void }) {
  const id = useId();
  const [status, setStatus] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      services: [],
      message: "",
      website: "",
    },
  });
  async function submit(
    data: Parameters<Parameters<typeof handleSubmit>[0]>[0],
  ) {
    setStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        reset();
        setStatus("Your inquiry was accepted for delivery.");
      } else
        setStatus(
          response.status === 503
            ? "Email delivery requires configuration."
            : response.status === 429
              ? "Too many inquiries. Try again in ten minutes."
              : "Your inquiry could not be sent. Please try again.",
        );
    } catch {
      setStatus("Connection failed. Please try again.");
    }
  }
  return (
    <div className="contact-body">
      <div className="contact-intro">
        <span className="contact-intro-icon" aria-hidden="true">
          <MessageSquarePlus size={20} />
        </span>
        <div>
          <h2 id="collaboration-title">Let’s Collaborate</h2>
          <p>
            Have a project in mind? Let’s create something extraordinary
            together.
          </p>
        </div>
        <button
          className="icon-button dialog-close"
          onClick={close}
          aria-label="Close collaboration form"
        >
          <X size={20} />
        </button>
      </div>
      <form noValidate onSubmit={handleSubmit(submit)}>
        <input
          hidden
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
        {(["name", "email", "phone", "company"] as const).map((key) => (
          <label key={key}>
            {fields[key]}
            {(key === "phone" || key === "company") && <span> (optional)</span>}
            <input
              {...register(key)}
              type={
                key === "email" ? "email" : key === "phone" ? "tel" : "text"
              }
              autoComplete={
                key === "company"
                  ? "organization"
                  : key === "phone"
                    ? "tel"
                    : key
              }
              aria-invalid={!!errors[key]}
              aria-describedby={errors[key] ? id + key : undefined}
            />
            {errors[key] && (
              <span id={id + key} role="alert">
                {errors[key]?.message}
              </span>
            )}
          </label>
        ))}
        <fieldset
          className="wide"
          aria-describedby={errors.services ? id + "services" : undefined}
        >
          <legend>I’m Interested In</legend>
          <div className="service-options">
            {services.map((service, index) => {
              const Icon = [Code2, Megaphone, PenTool][index];
              return (
                <label key={service}>
                  <input
                    type="checkbox"
                    value={service}
                    {...register("services")}
                  />
                  <Icon size={18} />
                  {service}
                </label>
              );
            })}
          </div>
          {errors.services && (
            <span role="alert" id={id + "services"}>
              {errors.services.message}
            </span>
          )}
        </fieldset>
        <label className="wide">
          {fields.message}
          <textarea
            rows={4}
            placeholder="Tell me what you’re building, your goals, or any dates I should know about."
            {...register("message")}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? id + "message" : undefined}
          />
          {errors.message && (
            <span id={id + "message"} role="alert">
              {errors.message.message}
            </span>
          )}
        </label>
        <button className="primary wide" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send Inquiry"}{" "}
          <ArrowUpRight size={17} />
        </button>
        {status && (
          <p className="wide" role="status">
            {status}
          </p>
        )}
      </form>
    </div>
  );
}
