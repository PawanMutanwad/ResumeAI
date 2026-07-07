export default function Badge({ children }) {
  return (
    <span
      className="
      inline-block
      rounded-full
      bg-blue-600/20
      text-blue-400
      px-4
      py-1
      text-sm
      font-medium
      border
      border-blue-500/30
      "
    >
      {children}
    </span>
  );
}