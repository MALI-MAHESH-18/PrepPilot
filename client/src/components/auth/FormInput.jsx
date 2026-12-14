import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

/**
 * Reusable labeled form input with optional left icon, inline error message,
 * and an independent show/hide toggle when type="password".
 */
export default function FormInput({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  icon,
  error,
}) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const Icon = icon;
  const isPasswordField = type === "password";
  const resolvedType =
    isPasswordField && isPasswordVisible ? "text" : type;

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-medium tracking-wide text-zinc-300"
      >
        {label}
      </label>

      <div className="relative mt-1.5">
        {Icon && (
          <Icon
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500"
            aria-hidden="true"
          />
        )}

        <input
          id={id}
          name={name}
          type={resolvedType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full rounded-xl border bg-zinc-950/90 py-2.5 text-sm text-white placeholder-zinc-500 transition outline-none ${
            Icon ? "pl-10" : "pl-3.5"
          } ${isPasswordField ? "pr-11" : "pr-3.5"} ${
            error
              ? "border-rose-500/60 focus:border-rose-400 focus:ring-2 focus:ring-rose-500/20"
              : "border-white/10 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          }`}
        />

        {isPasswordField && (
          <button
            type="button"
            onClick={() => setIsPasswordVisible((prev) => !prev)}
            aria-label={isPasswordVisible ? `Hide ${label}` : `Show ${label}`}
            className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white/5 hover:text-zinc-200"
          >
            {isPasswordVisible ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
}

