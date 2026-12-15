import { useTheme } from "../hooks/useTheme";
import { Moon, Sun } from "./Icons";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <div className="theme">
      <span id="theme-label">{dark ? "Dark" : "Light"} mode</span>
      <button
        type="button"
        role="switch"
        aria-checked={dark}
        aria-labelledby="theme-label"
        className="theme__switch"
        onClick={toggle}
      >
        <span className="theme__knob">{dark ? <Moon /> : <Sun />}</span>
      </button>
    </div>
  );
}
