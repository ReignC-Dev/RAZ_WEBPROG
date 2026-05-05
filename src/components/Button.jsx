import { Link } from "react-router-dom";

const variantClasses = {
  primary:
    "bg-[#111827] text-white shadow-[0_14px_30px_rgba(17,24,39,0.18)] hover:-translate-y-0.5 hover:bg-[#1f2937]",
  secondary:
    "bg-white text-[#111827] hover:-translate-y-0.5 hover:bg-[#f3f4f6]",
};

const Button = ({
  children,
  to,
  type = "button",
  variant = "secondary",
  className = "",
}) => {
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-full border border-[#111827] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827]/20",
    variantClasses[variant] ?? variantClasses.secondary,
    className,
  ]
    .join(" ")
    .trim();

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  );
};

export default Button;