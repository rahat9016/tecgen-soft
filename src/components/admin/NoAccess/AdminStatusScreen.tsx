import { ReactNode } from "react";

/** Full-screen card for states where the admin panel can't open. */
export default function AdminStatusScreen({
  icon,
  title,
  children,
  actions,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-light flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-xl border border-light-dark p-8 text-center">
        <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-rose-50 text-rose-600">
          {icon}
        </div>
        <h1 className="text-2xl font-semibold text-secondary-dark">{title}</h1>
        <div className="mt-2 text-secondary-foreground">{children}</div>
        {actions && (
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
