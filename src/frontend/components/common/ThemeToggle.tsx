import { useTheme } from '../../hooks/useTheme';
import Icon from './Icon';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return <button type="button" onClick={toggleTheme} className="icon-button" aria-label={`Activar modo ${theme === 'dark' ? 'claro' : 'oscuro'}`} title={`Cambiar a modo ${theme === 'dark' ? 'claro' : 'oscuro'}`}><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>;
}
