import pandas as pd
import json
import sys
import os

def read_excel_data():
    try:
        # Đường dẫn file
        file_path = os.path.join(os.getcwd(), 'Cafe (1).xlsx')
        if not os.path.exists(file_path):
            # Tìm trong thư mục dulieu nếu không thấy ở gốc
            file_path = os.path.join(os.getcwd(), 'dulieu', 'Cafe.xlsx')

        if not os.path.exists(file_path):
            return {"error": "File not found"}

        # Đọc bằng Pandas
        df = pd.read_excel(file_path)

        # Ánh xạ cột (Mapping) dựa trên tên cột trong ảnh bạn gửi
        # Chúng ta dùng "case-insensitive" và "partial match" để đảm bảo luôn đọc đúng
        
        column_map = {
            'avgPrice': [c for c in df.columns if 'giá trung bình' in c.lower()],
            'customersPerDay': [c for c in df.columns if 'lượng khách' in c.lower()],
            'location': [c for c in df.columns if 'vị trí' in c.lower()],
            'staffCount': [c for c in df.columns if 'nhân viên' in c.lower()],
            'area': [c for c in df.columns if 'diện tích' in c.lower()],
            'competitors': [c for c in df.columns if 'đối thủ' in c.lower()]
        }

        # Tạo DataFrame mới với các cột chuẩn
        result_df = pd.DataFrame()
        
        for key, cols in column_map.items():
            if cols:
                result_df[key] = df[cols[0]]

        # Xử lý làm sạch dữ liệu
        if 'avgPrice' in result_df.columns:
            # Xóa chữ 'đ' và dấu chấm nếu có
            result_df['avgPrice'] = result_df['avgPrice'].astype(str).str.replace(r'[^0-9]', '', regex=True).astype(float)
        
        # Chuyển sang JSON list
        data_json = result_df.to_json(orient='records', force_ascii=False)
        return json.loads(data_json)

    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    result = read_excel_data()
    print(json.dumps(result, ensure_ascii=False))
