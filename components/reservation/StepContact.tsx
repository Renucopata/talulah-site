"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { useForm } from "react-hook-form";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre completo"),
  email: z.string().trim().email("Revisa tu correo, parece incompleto"),
  phone: z
    .string()
    .transform((v) => v.replace(/\D/g, ""))
    .refine((v) => /^[67]\d{7}$/.test(v), "Celular de 8 dígitos (empieza con 6 o 7)"),
  notes: z.string().max(240, "Máximo 240 caracteres").optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export const CONTACT_FORM_ID = "contact-form";

function Field({
  label,
  error,
  children,
  hint,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[11px] tracking-[0.2em] text-ink/60 uppercase">{label}</span>
      <div className="mt-1.5">{children}</div>
      <AnimatePresence initial={false}>
        {error ? (
          <motion.span
            key="err"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold"
          >
            <span className="flex size-4 items-center justify-center rounded-full bg-ink text-[10px] text-paper">!</span>
            {error}
          </motion.span>
        ) : hint ? (
          <span className="mt-1.5 block text-[12px] text-ink/50">{hint}</span>
        ) : null}
      </AnimatePresence>
    </label>
  );
}

// text-base (16px) on inputs prevents iOS Safari from zooming on focus.
const inputCls =
  "h-14 w-full rounded-xl border-2 border-ink/25 bg-paper px-4 text-base outline-none transition-colors placeholder:text-ink/30 focus:border-ink focus-visible:outline-none aria-[invalid=true]:border-ink aria-[invalid=true]:border-dashed";

export function StepContact({
  defaultValues,
  onSubmit,
}: {
  defaultValues?: Partial<ContactInput>;
  onSubmit: (data: ContactData) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactInput, unknown, ContactData>({ resolver: zodResolver(contactSchema), defaultValues, mode: "onTouched" });

  return (
    <div>
      <h2 className="font-display text-4xl leading-none uppercase">Datos del pasajero</h2>
      <p className="mt-2 text-[15px] text-ink/70">Te enviaremos la confirmación por correo.</p>

      <form id={CONTACT_FORM_ID} noValidate onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
        <Field label="Nombre y apellido" error={errors.name?.message}>
          <input {...register("name")} autoComplete="name" placeholder="Ej. Ana Quispe" aria-invalid={!!errors.name} className={inputCls} />
        </Field>
        <Field label="Correo electrónico" error={errors.email?.message}>
          <input
            {...register("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="off"
            placeholder="tu@correo.com"
            aria-invalid={!!errors.email}
            className={inputCls}
          />
        </Field>
        <Field label="Celular" error={errors.phone?.message} hint="Para avisarte por WhatsApp si hay cambios.">
          <div className="flex gap-2">
            <span className="flex h-14 shrink-0 items-center rounded-xl bg-ink px-3 font-mono text-sm font-bold text-paper">+591</span>
            <input
              {...register("phone")}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="7xxxxxxx"
              maxLength={11}
              aria-invalid={!!errors.phone}
              className={inputCls}
            />
          </div>
        </Field>
        <Field label="Notas (opcional)" error={errors.notes?.message}>
          <textarea
            {...register("notes")}
            rows={3}
            placeholder="Cumpleaños, silla para bebé, alergias…"
            className={`${inputCls} h-auto py-3`}
          />
        </Field>
      </form>
    </div>
  );
}
