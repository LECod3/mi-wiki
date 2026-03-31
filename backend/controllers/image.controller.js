export const uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).send("No se subió ningún archivo");

    // Convertimos el Buffer de Multer para enviarlo a Cloudinary
    const b64 = Buffer.from(req.file.buffer).toString("base64");
    const dataURI = "data:" + req.file.mimetype + ";base64," + b64;

    const result = await cloudinary.uploader.upload(dataURI, {
      resource_type: "auto",
      folder: "galeria_fotos",
      width: 150,
      height: 150,
      crop: "fill",
      quality: "auto",
      fetch_format: "auto",
    });

    res.json({
      message: "¡Subida exitosa!",
      url: result.secure_url,
      public_id: result.public_id,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
