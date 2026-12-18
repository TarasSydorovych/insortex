import { mongooseConnect } from "../../lib/mongoose";
import { publishedProductFilter } from "../../lib/publishedCatalog";
import { Product } from "../../models/Product";
import { languages } from "../../app/i18n/settings";
import { validCatalogPlacements } from "../../app/components/main/homeRefresh/equipmentData";

const translatedFields = ["name", "shortDescription", "longDescription", "seotitle", "seodescriptions", "seoText"];
const otherFields = ["images", "characteristics", "videoUrl", "model3dFile", "category", "catalogPlacements"];

export default async function handler(req, res) {
  const { method } = req;
  if (method === "DELETE") {
    await handleDeleteRequest(req, res);
    return;
  }

  if ((method === "POST" || method === "PUT") &&
    req.body?.catalogPlacements !== undefined &&
    !validCatalogPlacements(req.body.catalogPlacements)) {
    return res.status(400).json({ message: "Некоректні розділи каталогу." });
  }

  await mongooseConnect();

  switch (method) {
    case "GET":
      await handleGetRequest(req, res);
      break;
    case "POST":
      await handlePostRequest(req, res);
      break;
    case "PUT":
      await handlePutRequest(req, res);
      break;
    default:
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      res.status(405).end(`Метод ${method} не дозволений`);
      break;
  }
}

async function handleGetRequest(req, res) {
  res.setHeader("Cache-Control", "no-store");
  try {
    const { categoryId } = req.query;
    const filter = categoryId
      ? { $and: [publishedProductFilter, { category: categoryId }] }
      : publishedProductFilter;
    const products = await Product.find(filter);
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Помилка при отриманні товарів", error });
  }
}

async function handlePostRequest(req, res) {
  try {
    const {
      name,
      shortDescription,
      longDescription,
      seotitle,
      seodescriptions,
      seoText,
      images,
      characteristics,
      videoUrl,
      model3dFile,
      category,
      catalogPlacements,
    } = req.body;

    const product = new Product({
      name,
      shortDescription,
      longDescription,
      seotitle, // Додаємо поля SEO Title
      seodescriptions, // Додаємо поля SEO Опис
      seoText,
      images,
      characteristics,
      videoUrl,
      model3dFile,
      category,
      catalogPlacements,
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    console.error("Error while creating product:", error);
    res.status(500).json({ message: "Помилка при створенні товару", error });
  }
}

async function handlePutRequest(req, res) {
  try {
    const { id } = req.query;
    const body = req.body ?? {};
    const changes = {};
    for (const field of translatedFields) {
      for (const lang of languages) {
        const value = body[field]?.[lang];
        if (value !== undefined) changes[`${field}.${lang}`] = value;
      }
    }
    for (const field of otherFields) {
      if (body[field] !== undefined) changes[field] = body[field];
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: changes },
      { new: true }
    );

    if (!updatedProduct) {
      res.status(404).json({ message: "Товар не знайдено" });
      return;
    }
    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: "Помилка при оновленні товару", error });
  }
}

async function handleDeleteRequest(req, res) {
  const { id } = req.query;
  if (typeof id !== "string" || !/^[0-9a-f]{24}$/i.test(id)) {
    return res.status(400).json({ message: "Некоректний ідентифікатор товару" });
  }

  try {
    await mongooseConnect();
    const deletedProduct = await Product.findByIdAndDelete(id);
    if (!deletedProduct) {
      return res.status(404).json({
        code: "PRODUCT_NOT_FOUND",
        message: "Товар не знайдено",
      });
    }
    return res.status(204).end();
  } catch (error) {
    console.error("Помилка при видаленні товару", error);
    return res.status(500).json({ message: "Не вдалося видалити товар" });
  }
}
