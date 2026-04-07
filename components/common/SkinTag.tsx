export default function SkinTag({
  children,
  variant = 'mint',
}: {
  children: React.ReactNode;
  variant?: 'mint' | 'coral' | 'gray';
}) {
  const styles = {
    mint: 'bg-brand-mintBg text-brand-mint',
    coral: 'bg-brand-coral text-white',
    gray: 'bg-surface-gray text-text-gray',
  } as const;
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-semibold ${styles[variant]}`}
    >
      {children}
    </span>
  );
}
