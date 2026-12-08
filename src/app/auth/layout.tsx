export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="theme-tecgen">{children}</div>;
}
