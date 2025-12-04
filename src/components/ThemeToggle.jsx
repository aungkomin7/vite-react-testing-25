import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    // 1. Check saved preference
    if (localStorage.theme === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    } else if (localStorage.theme === "light") {
      document.documentElement.classList.remove("dark");
      setDark(false);
    } else {
      // 2. No preference → follow system
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      if (prefersDark) {
        document.documentElement.classList.add("dark");
        setDark(true);
      } else {
        document.documentElement.classList.remove("dark");
        setDark(false);
      }
    }
  }, []);

  const handleClick = () => {
    const newTheme = !dark;
    setDark(newTheme);

    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    }
  };

  return (
    <button onClick={handleClick} type="button">
      {dark ? (
        <Sun className="pointer-events-none" />
      ) : (
        <Moon className="pointer-events-none" />
      )}
    </button>
  );
};

export default ThemeToggle;
