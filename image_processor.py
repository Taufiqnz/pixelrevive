import cv2


def upscale_image(input_path, output_path):
    print("Memproses:", input_path)

    image = cv2.imread(input_path)

    if image is None:
        raise ValueError("Gambar tidak dapat dibaca.")

    height, width = image.shape[:2]

    new_width = width * 2
    new_height = height * 2

    upscaled = cv2.resize(
        image,
        (new_width, new_height),
        interpolation=cv2.INTER_CUBIC
    )

    cv2.imwrite(output_path, upscaled)

    print("Output:", output_path)

    return output_path