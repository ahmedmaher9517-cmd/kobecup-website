export function Panel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`bg-cream p-5 md:p-6 ${className}`}>{children}</div>;
}
