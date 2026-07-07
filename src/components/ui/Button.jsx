export default function Button({
  children,
  className = "",
  ...props
}) {
  return (
    <button
      className={`
      bg-blue-600
      hover:bg-blue-700
      transition-all
      duration-300
      rounded-xl
      px-6
      py-3
      font-semibold
      shadow-lg
      hover:scale-105
      active:scale-95
      ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}