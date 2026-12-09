import { useTheme } from '../contexts/ThemeContext.jsx'
import ThemeControl from './ThemeControl.jsx'
export default function ThemeToggle() { const { theme, toggleTheme } = useTheme(); return <ThemeControl theme={theme} onToggle={toggleTheme} /> }
