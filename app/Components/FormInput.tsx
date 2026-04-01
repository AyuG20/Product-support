type FormFieldElement = HTMLTextAreaElement | HTMLSelectElement | HTMLInputElement;
type SelectOption = {
  label: string;
  value: string;
};

type FormField = {
  label: string;
  name: string;
  value: string;
  type: string;
  placeholder: string;
  error: string | null;
  options?: SelectOption[];
  required?: boolean;
};

interface FormInputProps {
  fields: FormField[];
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onChange: (e: React.ChangeEvent<FormFieldElement>) => void;
  buttonText: string;
}

export default function FormInput({
  fields,
  onClick,
  onChange,
  buttonText,
}: FormInputProps) {
  const hasErrors = fields.some((field) => Boolean(field.error?.trim()));

  return (
    <form className="flex flex-col gap-4 w-full">
      {fields.map((field) => {
        const baseClasses = `w-full px-4 py-3 rounded-lg border transition-all text-black outline-none text-sm font-medium
          ${field.error 
            ? 'border-rose-500 bg-rose-50 focus:ring-1 focus:ring-rose-500' 
            : 'border-slate-200 focus:border-[#2874f0] focus:ring-1 focus:ring-[#2874f0] bg-white'
          }`;

        return (
          <div key={field.name} className="flex flex-col gap-1.5 w-full">
            <label htmlFor={field.name} className="text-[11px] font-bold uppercase tracking-widest text-slate-500 ml-1">
              {field.label} {field.required && <span className="text-rose-500">*</span>}
            </label>

            {/* Logic for different field types */}
            {field.type === 'textarea' ? (
              <textarea
                id={field.name}
                name={field.name}
                placeholder={field.placeholder}
                value={field.value}
                onChange={onChange}
                rows={4}
                className={`${baseClasses} resize-none`}
              />
            ) : field.type === 'select' ? (
              <select
                id={field.name}
                name={field.name}
                value={field.value}
                onChange={onChange}
                className={baseClasses}
              >
                <option value="" disabled>
                  {field.placeholder || 'Select an option'}
                </option>
                {field.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                value={field.value}
                onChange={onChange}
                className={baseClasses}
              />
            )}

            {/* Validation Message (Story 6 Requirement) */}
            {field.error && (
              <p className="text-[10px] font-bold text-rose-600 ml-1 animate-pulse">
                {field.error}
              </p>
            )}
          </div>
        );
      })}
      <button
        onClick={onClick}
        disabled={hasErrors}
        className={`mt-2 rounded-lg px-4 py-2 font-medium text-white transition-colors ${
          hasErrors
            ? "cursor-not-allowed bg-slate-400"
            : "bg-[#2874f0] hover:cursor-pointer hover:bg-blue-600"
        }`}
      >
        {buttonText}
      </button>
    </form>
  );
}
