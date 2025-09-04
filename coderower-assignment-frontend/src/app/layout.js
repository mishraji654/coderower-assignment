import "./globals.css";

export const metadata = { title: "Config UI" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="sidebar">
          <h1>⚙️ Config UI</h1>
          <nav>
            <a href="/fetch">📑 Fetch Matrix</a>
            <a href="/update">✏️ Update Remark</a>
          </nav>
        </div>
        <div className="main">{children}</div>
      </body>
    </html>
  );
}
