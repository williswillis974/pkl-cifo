const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");
const { URL } = require("node:url");

const PORT = 3000;
const ASSETS_FILE = path.join(__dirname, "..", "data", "assets.json");
const REQUIRED_FIELDS = ["name", "category", "price", "stock", "condition"];

async function bacaAssets() {
  const raw = await fs.readFile(ASSETS_FILE, "utf-8");
  const data = JSON.parse(raw);
  if (!Array.isArray(data)) {
    throw new Error("Struktur data assets harus berupa array.");
  }
  return data;
}

async function simpanAssets(data) {
  await fs.writeFile(ASSETS_FILE, JSON.stringify(data, null, 2), "utf-8");
}

function kirimJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function bacaBodyJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString("utf-8");
      if (body.length > 1e6) {
        reject(new Error("Payload terlalu besar."));
        req.destroy();
      }
    });

    req.on("end", () => {
      if (!body.trim()) {
        reject(new Error("Request body tidak boleh kosong."));
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Format JSON pada request body tidak valid."));
      }
    });

    req.on("error", (err) => reject(err));
  });
}

function filterAssets(assets, category) {
  if (!category) return assets;
  const target = category.trim().toLowerCase();
  return assets.filter((item) => String(item.category || "").toLowerCase() === target);
}

function validasiPayloadPost(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return "Body harus berupa object JSON.";
  }

  for (const field of REQUIRED_FIELDS) {
    if (
      payload[field] === undefined ||
      payload[field] === null ||
      (typeof payload[field] === "string" && payload[field].trim() === "")
    ) {
      return `Field wajib "${field}" belum diisi.`;
    }
  }

  if (payload.id !== undefined && (!Number.isInteger(Number(payload.id)) || Number(payload.id) <= 0)) {
    return "Field id harus berupa bilangan bulat positif.";
  }

  if (typeof payload.price !== "number" || Number.isNaN(payload.price) || payload.price < 0) {
    return "Field price harus berupa angka (>= 0).";
  }

  if (!Number.isInteger(payload.stock) || payload.stock < 0) {
    return "Field stock harus berupa bilangan bulat (>= 0).";
  }

  return null;
}

function validasiPayloadPatch(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return "Body harus berupa object JSON.";
  }

  if ("id" in payload) {
    return "Field id tidak boleh diubah.";
  }

  const allowedKeys = Object.keys(payload).filter((key) => REQUIRED_FIELDS.includes(key));
  if (allowedKeys.length === 0) {
    return `Minimal sertakan salah satu field yang valid: ${REQUIRED_FIELDS.join(", ")}.`;
  }

  for (const field of allowedKeys) {
    if (
      payload[field] === undefined ||
      payload[field] === null ||
      (typeof payload[field] === "string" && payload[field].trim() === "")
    ) {
      return `Field "${field}" tidak boleh kosong.`;
    }
  }

  if (payload.price !== undefined && (typeof payload.price !== "number" || Number.isNaN(payload.price) || payload.price < 0)) {
    return "Field price harus berupa angka (>= 0).";
  }

  if (payload.stock !== undefined && (!Number.isInteger(payload.stock) || payload.stock < 0)) {
    return "Field stock harus berupa bilangan bulat (>= 0).";
  }

  return null;
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || "localhost:" + PORT}`);
  const pathname = parsedUrl.pathname.replace(/\/+$/, "") || "/";
  const method = req.method;

  try {
    // GET /
    if (method === "GET" && pathname === "/") {
      return kirimJson(res, 200, {
        status: "ok",
        message: "Server inventaris sekolah aktif"
      });
    }

    // GET /assets & GET /assets?category=...
    if (method === "GET" && pathname === "/assets") {
      const assets = await bacaAssets();
      const category = parsedUrl.searchParams.get("category");
      const hasil = filterAssets(assets, category);
      return kirimJson(res, 200, hasil);
    }

    // POST /assets
    if (method === "POST" && pathname === "/assets") {
      let body;
      try {
        body = await bacaBodyJson(req);
      } catch (err) {
        return kirimJson(res, 400, { error: err.message });
      }

      const pesanError = validasiPayloadPost(body);
      if (pesanError) {
        return kirimJson(res, 400, { error: pesanError });
      }

      const assets = await bacaAssets();
      const idBaru =
        body.id !== undefined
          ? Number(body.id)
          : assets.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;

      const sudahAda = assets.some((item) => Number(item.id) === idBaru);
      if (sudahAda) {
        return kirimJson(res, 400, { error: `ID ${idBaru} sudah digunakan.` });
      }

      const itemBaru = {
        id: idBaru,
        name: String(body.name).trim(),
        category: String(body.category).trim(),
        price: body.price,
        stock: body.stock,
        condition: String(body.condition).trim()
      };

      const diperbarui = [...assets, itemBaru];
      await simpanAssets(diperbarui);

      return kirimJson(res, 201, itemBaru);
    }

    // Routes dengan parameter /assets/:id
    const matchId = pathname.match(/^\/assets\/([^/]+)$/);
    if (matchId) {
      const idParam = matchId[1];
      const idNum = Number(idParam);

      if (!Number.isInteger(idNum) || idNum <= 0) {
        return kirimJson(res, 400, { error: "Parameter id harus berupa angka valid." });
      }

      // GET /assets/:id
      if (method === "GET") {
        const assets = await bacaAssets();
        const item = assets.find((a) => Number(a.id) === idNum);
        if (!item) {
          return kirimJson(res, 404, { error: `Barang dengan ID ${idNum} tidak ditemukan.` });
        }
        return kirimJson(res, 200, item);
      }

      // PATCH /assets/:id
      if (method === "PATCH") {
        let body;
        try {
          body = await bacaBodyJson(req);
        } catch (err) {
          return kirimJson(res, 400, { error: err.message });
        }

        const pesanError = validasiPayloadPatch(body);
        if (pesanError) {
          return kirimJson(res, 400, { error: pesanError });
        }

        const assets = await bacaAssets();
        const index = assets.findIndex((a) => Number(a.id) === idNum);
        if (index === -1) {
          return kirimJson(res, 404, { error: `Barang dengan ID ${idNum} tidak ditemukan.` });
        }

        const itemLama = assets[index];
        const itemDiubah = {
          ...itemLama,
          ...(body.name !== undefined ? { name: String(body.name).trim() } : {}),
          ...(body.category !== undefined ? { category: String(body.category).trim() } : {}),
          ...(body.price !== undefined ? { price: body.price } : {}),
          ...(body.stock !== undefined ? { stock: body.stock } : {}),
          ...(body.condition !== undefined ? { condition: String(body.condition).trim() } : {})
        };

        assets[index] = itemDiubah;
        await simpanAssets(assets);

        return kirimJson(res, 200, itemDiubah);
      }

      // DELETE /assets/:id
      if (method === "DELETE") {
        const assets = await bacaAssets();
        const index = assets.findIndex((a) => Number(a.id) === idNum);
        if (index === -1) {
          return kirimJson(res, 404, { error: `Barang dengan ID ${idNum} tidak ditemukan.` });
        }

        const [terhapus] = assets.splice(index, 1);
        await simpanAssets(assets);

        return kirimJson(res, 200, {
          message: `Barang dengan ID ${idNum} berhasil dihapus.`,
          deleted: terhapus
        });
      }

      return kirimJson(res, 404, { error: `Method ${method} tidak didukung untuk ${pathname}.` });
    }

    // Endpoint lain tidak ditemukan
    return kirimJson(res, 404, { error: "Endpoint tidak ditemukan." });
  } catch (err) {
    console.error("Server error:", err);
    return kirimJson(res, 500, { error: "Terjadi kesalahan internal pada server." });
  }
});

server.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});