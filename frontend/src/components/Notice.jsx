export function ErrorNotice({ error }) { return error ? <div className="notice notice-error" role="alert">{error}</div> : null }
export function SuccessNotice({ children }) { return children ? <div className="notice notice-success" role="status">{children}</div> : null }
export function LoadingNotice() { return <p className="loading-line">Cargando información…</p> }
export function EmptyNotice({ children = 'No hay registros disponibles.' }) { return <div className="empty-state"><p>{children}</p></div> }
