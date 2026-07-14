import clsx from "clsx";

export default function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "rounded-2xl bg-bg-card border border-border-subtle p-5 md:p-6",
        className
      )}
    >
      {children}
    </div>
  );
}
