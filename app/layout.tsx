import type { Metadata } from 'next';
import { MantineProvider, createTheme } from '@mantine/core';
import '@mantine/core/styles.css';
import './globals.css';

const theme = createTheme({
  primaryColor: 'blue',
  defaultRadius: 'md',
});

export const metadata: Metadata = {
  title: 'Student Checks Tool',
  description: 'Theoretical check tool for interns',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="en">
      <body>
        <MantineProvider theme={theme}>{children}</MantineProvider>
      </body>
    </html>
  );
}

