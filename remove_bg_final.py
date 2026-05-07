from PIL import Image
import sys

def make_transparent(input_path, output_path):
    try:
        img = Image.open(input_path).convert("RGBA")
        datas = img.getdata()
        
        newData = []
        for item in datas:
            # Check if it's black (for the black bg logo)
            # Or check if it's white (for the original logo)
            # Let's target the black background one since it's cleaner
            if item[0] < 50 and item[1] < 50 and item[2] < 50:
                newData.append((0, 0, 0, 0))
            else:
                newData.append(item)
        
        img.putdata(newData)
        img.save(output_path, "PNG")
        print(f"Successfully created {output_path}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    # We'll use the black bg logo we just generated
    input_file = "c:/Users/MR ASUS/my-ecommerce/public/logo_icon.png"
    output_file = "c:/Users/MR ASUS/my-ecommerce/public/logo_final.png"
    make_transparent(input_file, output_file)
