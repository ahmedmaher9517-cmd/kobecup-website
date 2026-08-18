export function EmptyState({
  title,
  body,
  children,
}: {
  title: string;
  body?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="border border-ink/15 bg-cream p-10 text-center space-y-4">
      <p className="font-bold text-lg">{title}</p>
      {body ? <p className="opacity-70 text-sm">{body}</p> : null}
      {children}
    </div>
  );
}
