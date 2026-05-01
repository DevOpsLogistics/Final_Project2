export default function Footer() {
  return (
    <footer className="mt-auto border-t bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold">🛒 MyShop</h3>
            <p className="mt-2 text-sm text-gray-600">
              Nền tảng mua sắm trực tuyến đáng tin cậy
            </p>
          </div>
          <div>
            <h4 className="font-semibold">Liên kết</h4>
            <ul className="mt-2 space-y-1 text-sm text-gray-600">
              <li><a href="/products" className="hover:text-gray-900">Sản phẩm</a></li>
              <li><a href="/about" className="hover:text-gray-900">Về chúng tôi</a></li>
              <li><a href="/contact" className="hover:text-gray-900">Liên hệ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Hỗ trợ</h4>
            <ul className="mt-2 space-y-1 text-sm text-gray-600">
              <li><a href="#" className="hover:text-gray-900">Chính sách đổi trả</a></li>
              <li><a href="#" className="hover:text-gray-900">Hướng dẫn mua hàng</a></li>
              <li><a href="#" className="hover:text-gray-900">FAQ</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-gray-500">
          © 2026 MyShop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
