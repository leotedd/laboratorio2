type Props = { page: number; totalPages: number; onChange: (p: number) => void; };
export default function Pagination({ page, totalPages, onChange }: Props) {
  return (
    <div className="flex items-center justify-center gap-2 py-4">
      <button className="btn" onClick={() => onChange(1)} disabled={page === 1} aria-label="Primera página">«</button>
      <button className="btn" onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Página anterior">‹</button>
      <span className="text-sm">Página {page} de {totalPages}</span>
      <button className="btn" onClick={() => onChange(page + 1)} disabled={page === totalPages} aria-label="Página siguiente">›</button>
      <button className="btn" onClick={() => onChange(totalPages)} disabled={page === totalPages} aria-label="Última página">»</button>
    </div>
  );
}
