const assets = require("../data/assets");

function validateAssetPayload(payload, { isCreate = false } = {}) {
  const errors = [];

  if (isCreate) {
    if (typeof payload.id !== "number" || !Number.isInteger(payload.id) || payload.id <= 0) {
      errors.push("id wajib berupa bilangan bulat positif.");
    } else if (assets.some((item) => item.id === payload.id)) {
      errors.push(`id ${payload.id} sudah digunakan (tidak boleh duplikat).`);
    }
  } else if ("id" in payload) {
    errors.push("id tidak boleh diubah melalui PATCH.");
  }

  if (isCreate || "name" in payload) {
    if (typeof payload.name !== "string" || payload.name.trim() === "") {
      errors.push("name wajib diisi dan berupa string.");
    }
  }

  if (isCreate || "category" in payload) {
    if (typeof payload.category !== "string" || payload.category.trim() === "") {
      errors.push("category wajib diisi dan berupa string.");
    }
  }

  if (isCreate || "price" in payload) {
    if (typeof payload.price !== "number" || Number.isNaN(payload.price) || payload.price < 0) {
      errors.push("price harus berupa angka lebih dari atau sama dengan 0.");
    }
  }

  if (isCreate || "stock" in payload) {
    if (!Number.isInteger(payload.stock) || payload.stock < 0) {
      errors.push("stock harus berupa bilangan bulat lebih dari atau sama dengan 0.");
    }
  }

  if (isCreate || "condition" in payload) {
    if (typeof payload.condition !== "string" || payload.condition.trim() === "") {
      errors.push("condition wajib diisi.");
    }
  }

  return errors;
}

exports.getAllAssets = (req, res) => {
  const { category, condition } = req.query;
  let result = assets;

  if (category) {
    result = result.filter(
      (item) => item.category.toLowerCase() === String(category).toLowerCase()
    );
  }

  if (condition) {
    result = result.filter(
      (item) => item.condition.toLowerCase() === String(condition).toLowerCase()
    );
  }

  res.status(200).json(result);
};

exports.getAssetById = (req, res) => {
  const id = Number(req.params.id);
  const asset = assets.find((item) => item.id === id);

  if (!asset) {
    return res.status(404).json({
      message: `Barang dengan id ${req.params.id} tidak ditemukan.`
    });
  }

  res.status(200).json(asset);
};

exports.createAsset = (req, res) => {
  const errors = validateAssetPayload(req.body, { isCreate: true });
  if (errors.length > 0) {
    return res.status(400).json({ message: "Validasi gagal.", errors });
  }

  const newAsset = {
    id: req.body.id,
    name: req.body.name.trim(),
    category: req.body.category.trim(),
    price: req.body.price,
    stock: req.body.stock,
    condition: req.body.condition.trim()
  };

  assets.push(newAsset);
  res.status(201).json({ message: "Barang berhasil ditambahkan.", data: newAsset });
};

exports.patchAsset = (req, res) => {
  const id = Number(req.params.id);
  const index = assets.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: `Barang dengan id ${req.params.id} tidak ditemukan.`
    });
  }

  const errors = validateAssetPayload(req.body, { isCreate: false });
  if (errors.length > 0) {
    return res.status(400).json({ message: "Validasi gagal.", errors });
  }

  const current = assets[index];
  const updatedAsset = {
    ...current,
    name: "name" in req.body ? req.body.name.trim() : current.name,
    category: "category" in req.body ? req.body.category.trim() : current.category,
    price: "price" in req.body ? req.body.price : current.price,
    stock: "stock" in req.body ? req.body.stock : current.stock,
    condition: "condition" in req.body ? req.body.condition.trim() : current.condition
  };

  assets[index] = updatedAsset;
  res.status(200).json({ message: "Data barang berhasil diperbarui.", data: updatedAsset });
};

exports.deleteAsset = (req, res) => {
  const id = Number(req.params.id);
  const index = assets.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: `Barang dengan id ${req.params.id} tidak ditemukan.`
    });
  }

  const [deletedAsset] = assets.splice(index, 1);
  res.status(200).json({ message: "Barang berhasil dihapus.", data: deletedAsset });
};