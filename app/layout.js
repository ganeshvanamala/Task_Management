import "./globals.css";
import SessionProviderWrapper from "../components/SessionProviderWrapper";

export const metadata = {
  title: "Task Management App",
  description: "A premium full-stack task management application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SessionProviderWrapper>
          {children}
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
