import { AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type BaseFieldProps = {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
};

type AdminInputFieldProps = BaseFieldProps & {
  defaultValue?: string | number;
  type?: "text" | "email" | "url" | "number" | "datetime-local";
  placeholder?: string;
  min?: number;
  step?: number;
};

export function AdminInputField({
  name,
  label,
  hint,
  error,
  defaultValue,
  type = "text",
  placeholder,
  min,
  step,
  required,
}: AdminInputFieldProps) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        min={min}
        step={step}
        required={required}
        aria-invalid={error ? true : undefined}
        className={cn(
          "h-10 rounded-lg border bg-white px-3 text-sm text-foreground shadow-sm placeholder:text-muted/55",
          error ? "border-red-400" : "border-zinc-200 hover:border-zinc-300",
        )}
      />
      {hint ? <span className="text-xs leading-5 text-muted">{hint}</span> : null}
      {error ? <span className="text-xs font-medium leading-5 text-red-600">{error}</span> : null}
    </label>
  );
}

type AdminTextareaFieldProps = BaseFieldProps & {
  defaultValue?: string;
  placeholder?: string;
  rows?: number;
};

export function AdminTextareaField({
  name,
  label,
  hint,
  error,
  required,
  defaultValue,
  placeholder,
  rows = 6,
}: AdminTextareaFieldProps) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </span>
      <textarea
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        className={cn(
          "rounded-lg border bg-white px-3 py-2.5 text-sm leading-6 text-foreground shadow-sm placeholder:text-muted/55",
          error ? "border-red-400" : "border-zinc-200 hover:border-zinc-300",
        )}
      />
      {hint ? <span className="text-xs leading-5 text-muted">{hint}</span> : null}
      {error ? <span className="text-xs font-medium leading-5 text-red-600">{error}</span> : null}
    </label>
  );
}

type AdminSelectFieldProps = BaseFieldProps & {
  defaultValue?: string;
  options: Array<{
    value: string;
    label: string;
  }>;
};

export function AdminSelectField({
  name,
  label,
  hint,
  error,
  required,
  defaultValue,
  options,
}: AdminSelectFieldProps) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </span>
      <select
        name={name}
        defaultValue={defaultValue}
        required={required}
        aria-invalid={error ? true : undefined}
        className={cn(
          "h-10 rounded-lg border bg-white px-3 text-sm text-foreground shadow-sm",
          error ? "border-red-400" : "border-zinc-200 hover:border-zinc-300",
        )}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint ? <span className="text-xs leading-5 text-muted">{hint}</span> : null}
      {error ? <span className="text-xs font-medium leading-5 text-red-600">{error}</span> : null}
    </label>
  );
}

type AdminCheckboxFieldProps = {
  name: string;
  label: string;
  hint?: string;
  defaultChecked?: boolean;
};

export function AdminCheckboxField({
  name,
  label,
  hint,
  defaultChecked,
}: AdminCheckboxFieldProps) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-zinc-200 bg-white px-4 py-3 shadow-sm hover:border-zinc-300 has-[:checked]:border-accent/30 has-[:checked]:bg-accent/[0.03]">
      <input
        name={name}
        type="checkbox"
        defaultChecked={defaultChecked}
        className="mt-0.5 size-4 rounded border-foreground/20"
      />
      <span className="min-w-0">
        <span className="block text-sm font-medium text-foreground">{label}</span>
        {hint ? <span className="mt-1 block text-xs leading-5 text-muted">{hint}</span> : null}
      </span>
    </label>
  );
}

type AdminFormNoticeProps = {
  error?: string;
  saved?: boolean;
  successMessage?: string;
  fieldErrors?: Record<string, string>;
};

export function AdminFormNotice({
  error,
  saved,
  successMessage,
  fieldErrors,
}: AdminFormNoticeProps) {
  const hasFieldErrors = Boolean(fieldErrors && Object.keys(fieldErrors).length > 0);

  if (!error && !hasFieldErrors && !saved) {
    return null;
  }

  return (
    <div
      className={cn(
        "flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm leading-6",
        error || hasFieldErrors
          ? "border-red-200 bg-red-50 text-red-700"
          : "border-emerald-200 bg-emerald-50 text-emerald-800",
      )}
    >
      {error || hasFieldErrors ? (
        <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      ) : (
        <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      )}
      <span>
      {error ??
        (hasFieldErrors
          ? "Revisa los campos marcados antes de volver a guardar."
          : successMessage ?? "Cambios guardados correctamente.")}
      </span>
    </div>
  );
}
