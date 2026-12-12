import "./src/expense-tracker/index.css";

export const metadata = {
  title: "Expense Tracker
  
  
  ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
