export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <a href="/" className="text-xl font-bold text-gray-900">
          🛒 MyShop
        </a>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            className="w-full rounded-full border px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <a href="/products" className="text-sm text-gray-600 hover:text-gray-900">
            Sản phẩm
          </a>
          <a href="/cart" className="relative text-sm text-gray-600 hover:text-gray-900">
            🛒 Giỏ hàng
          </a>
          <a
            href="/auth/login"
            className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Đăng nhập
          </a>
        </div>
      </nav>
    </header>
  );
}
