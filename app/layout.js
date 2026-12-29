import './globals.css';

export const metadata = {
  title: 'CareMatch Seniors',
  description: 'Find reliable home caregivers in high-demand US markets',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50">{children}</body>
    </html>
  );
}
