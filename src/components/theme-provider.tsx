export function ThemeProvider({ children, ...props }: any) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}import { ThemeProvider as NextThemesProvider } from "next-themes"