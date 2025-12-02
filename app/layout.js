export const metadata = {
  title: 'Samarpit Jain - Portfolio',
  description: 'Software Developer | MERN Stack | Flutter | Next.js Portfolio',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  )
}
