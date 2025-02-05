
import "../globals.css";
import { ContextDataProvider } from "../context/navigationConstext";



export const metadata = {
  title: "Authentication-project",
  description: "This is Authentication Project with next js,node js,mongodb,JWT,Session,cookies,Otp verification Features.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body >
      <ContextDataProvider>
        {children}
      </ContextDataProvider>
      </body>
    </html>
  );
}
