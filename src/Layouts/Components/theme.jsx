import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();
export function ThemeProvider({ children })
{
  // Etat
  const [ theme, setTheme ] = useState('light');
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light' );

  // Affichage
  return(
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
export function useTheme()
{
  return useContext(ThemeContext);
}