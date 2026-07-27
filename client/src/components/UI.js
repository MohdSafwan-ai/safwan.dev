export function Badge({ children, size = 'sm' }) {
  const base =
    'inline-flex items-center border border-[#232323] rounded-full text-[#b5b5b5] font-mono tracking-tight transition-colors duration-200 hover:border-[#444] hover:text-[#d0d0d0]';
  const sizes = {
    sm: 'px-3 py-1 text-[11px]',
    xs: 'px-2 py-0.5 text-[10px]',
  };
  return <span className={`${base} ${sizes[size]}`}>{children}</span>;
}

export function StatusPill({ status }) {
  const colors = {
    Live: 'bg-[#0d2416] text-[#3dd68c] border-[#1a3d2b]',
    'In Progress': 'bg-[#1a1200] text-[#d4a017] border-[#2e2000]',
    'Open Source': 'bg-[#0d0d1a] text-[#8b9cf4] border-[#1a1a3d]',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono border ${
        colors[status] || ''
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {status}
    </span>
  );
}

export function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="text-[11px] font-mono text-[#555] tracking-[0.2em] uppercase">
        {children}
      </span>
      <div className="flex-1 h-px bg-[#1a1a1a]" />
    </div>
  );
}
