import ArrowIcon from "./ArrowIcon";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) {
  const base =
    "group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300";
  const variants = {
    primary: "bg-accent text-white hover:bg-accent-dark",
    secondary:
      "border border-foreground/10 text-foreground hover:border-foreground/30",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
        <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
      <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}
