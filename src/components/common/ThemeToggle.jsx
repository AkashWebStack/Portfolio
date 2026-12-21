import data from 'data';
import Icon from './Icon';

export default function ThemeToggle({ theme, onToggle }) {
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={dark ? data.hero.themeToLightAria : data.hero.themeToDarkAria}
    >
      <Icon name={dark ? 'sun' : 'moon'} className={`sm ${dark ? 'c-em' : 'c-gold'}`} />
      <span>{dark ? data.hero.lightMode : data.hero.darkMode}</span>
    </button>
  );
}
