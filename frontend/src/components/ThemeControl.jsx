export default function ThemeControl({ theme, onToggle }) {
  return <button type="button" className="theme-toggle" onClick={onToggle} aria-label={theme === 'light' ? 'Activar tema oscuro' : 'Activar tema claro'} title="Cambiar tema"><span aria-hidden="true">{theme === 'light' ? '◐' : '☼'}</span><span>{theme === 'light' ? 'Modo oscuro' : 'Modo claro'}</span></button>
}
