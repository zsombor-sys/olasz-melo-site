export const metadata = {
  title: 'Olasz Meló | Pizzéria Budapest',
  description: 'Olasz Meló pizzéria, nápolyi stílusú pizzák Budapesten.',
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
