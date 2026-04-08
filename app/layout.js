import './globals.css';

export const metadata = {
  title: 'Sirène — The Art of Magnetic Attraction',
  description: 'Your AI-powered dating confidence coach',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
