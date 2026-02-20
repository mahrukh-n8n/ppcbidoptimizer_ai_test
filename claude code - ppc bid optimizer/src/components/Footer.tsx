// Footer component with dynamic copyright year

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="text-center py-6 bg-white border-t border-gray-200 mt-8">
      <p className="text-sm text-gray-600">
        &copy; {currentYear} consologist.com
      </p>
    </footer>
  );
}
