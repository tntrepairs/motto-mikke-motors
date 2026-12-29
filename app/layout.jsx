import "@fontsource-variable/manrope";
import "./style.css";
export const metadata = {
  title: "Motto Mikke Motors | Gaborone",
  description:
    "Explore new and used imports with Motto Mikke Motors in Gaborone, Botswana.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
