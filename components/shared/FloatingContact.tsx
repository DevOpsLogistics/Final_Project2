"use client";

export default function FloatingContact() {
  // Thay thế các thông tin dưới đây bằng ID của bạn
  const MESSENGER_URL = "https://www.messenger.com/e2ee/t/1324604416075384/?locale=vi_VN";
  const ZALO_URL = "https://zalo.me/0869233973";

  return (
    <div className="fixed bottom-10 right-10 z-[1001] flex flex-col gap-5">
      {/* Nút Zalo */}
      <a
        href={ZALO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#0068ff] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 group relative"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/9/91/Icon_of_Zalo.svg"
          alt="Zalo"
          className="w-8 h-8 object-contain"
        />
        {/* Tooltip thủ công để tránh lỗi CSS phức tạp */}
        <div className="absolute right-full mr-4 px-3 py-1.5 bg-[#1a1412] text-white text-xs rounded border border-[#ce9f43] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
          Chat Zalo
          <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#1a1412] border-r border-t border-[#ce9f43] rotate-45"></div>
        </div>
      </a>

      {/* Nút Messenger */}
      <a
        href={MESSENGER_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 group relative"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/b/be/Facebook_Messenger_logo_2020.svg"
          alt="Messenger"
          className="w-9 h-9 object-contain"
        />
        <div className="absolute right-full mr-4 px-3 py-1.5 bg-[#1a1412] text-white text-xs rounded border border-[#ce9f43] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
          Messenger
          <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#1a1412] border-r border-t border-[#ce9f43] rotate-45"></div>
        </div>
      </a>
    </div>
  );
}
