from PIL import Image
import os

def remove_background(image_path, output_path):
    img = Image.open(image_path)
    img = img.convert("RGBA")
    
    datas = img.getdata()
    
    newData = []
    for item in datas:
        # If the pixel is very white, make it transparent
        if item[0] > 240 and item[1] > 240 and item[2] > 240:
            newData.append((255, 255, 255, 0))
        else:
            newData.append(item)
            
    img.putdata(newData)
    img.save(output_path, "PNG")

if __name__ == "__main__":
    image_path = "c:/Users/MR ASUS/my-ecommerce/public/logo.png"
    output_path = "c:/Users/MR ASUS/my-ecommerce/public/logo_transparent.png"
    remove_background(image_path, output_path)
    print("Background removed successfully!")
