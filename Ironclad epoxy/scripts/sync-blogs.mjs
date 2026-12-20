import { writeFile, rename } from "node:fs/promises";
import { resolve } from "node:path";

const spreadsheetId = process.env.BLOG_SHEET_ID;
const sheetId = process.env.BLOG_SHEET_GID || "0";
const csvUrl = () => `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=csv&gid=${encodeURIComponent(sheetId)}`;
const outputPath = resolve("src/data/blog-posts.json");

function parseCsv(csv) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < csv.length; index += 1) {
    const character = csv[index];

    if (quoted) {
      if (character === '"' && csv[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        cell += character;
      }
    } else if (character === '"') {
      quoted = true;
    } else if (character === ",") {
      row.push(cell);
      cell = "";
    } else if (character === "\n") {
      row.push(cell.replace(/\r$/, ""));
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += character;
    }
  }

  if (quoted) throw new Error("The spreadsheet CSV contains an unclosed quoted cell.");
  if (cell || row.length) {
    row.push(cell.replace(/\r$/, ""));
    rows.push(row);
  }
  return rows;
}

function requiredCell(row, index, name, rowNumber) {
  const value = row[index]?.trim() || "";
  if (!value) throw new Error(`Row ${rowNumber} is missing required value "${name}".`);
  return value;
}

function normalizeSlug(value, rowNumber) {
  let path = value;
  if (/^https?:\/\//i.test(value)) {
    try {
      path = new URL(value).pathname;
    } catch {
      throw new Error(`Row ${rowNumber} has an invalid URL in "Slug (URL)": "${value}".`);
    }
  }
  return path.replace(/^\/+|\/+$/g, "").replace(/^blogs?\//i, "");
}

async function syncBlogs() {
  if (!spreadsheetId) {
    console.log("BLOG_SHEET_ID is not set, so the blog sync was skipped. Keeping src/data/blog-posts.json as it is.");
    return;
  }
  const response = await fetch(csvUrl(), { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`Google Sheets returned HTTP ${response.status}.`);

  const rows = parseCsv(await response.text());
  const headers = rows.shift()?.map((header) => header.replace(/^\uFEFF/, "").trim()) ?? [];
  const columns = ["No", "H1 Title", "Slug (URL)", "Meta Title", "Meta Description", "Image URL", "Image Alt Text", "Content (HTML)"];
  const positions = Object.fromEntries(columns.map((column) => [column, headers.indexOf(column)]));
  const missingColumns = columns.filter((column) => positions[column] === -1);
  if (missingColumns.length) {
    throw new Error(`The sheet is missing expected columns: ${missingColumns.join(", ")}. Check that the sheet is publicly readable and that the first tab has the expected headers.`);
  }

  const slugs = new Set();
  const posts = rows
    .filter((row) => row.some((value) => value.trim()))
    .map((row, index) => {
      const rowNumber = index + 2;
      const title = requiredCell(row, positions["H1 Title"], "H1 Title", rowNumber);
      const slugValue = requiredCell(row, positions["Slug (URL)"], "Slug (URL)", rowNumber);
      const slug = normalizeSlug(slugValue, rowNumber);
      const metaDescription = requiredCell(row, positions["Meta Description"], "Meta Description", rowNumber);
      const contentHtml = requiredCell(row, positions["Content (HTML)"], "Content (HTML)", rowNumber);
      const imageUrl = row[positions["Image URL"]]?.trim() || "";

      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        throw new Error(`Row ${rowNumber} has an invalid slug URL "${slugValue}". Use a slug, /blog/slug, or a full blog URL with lowercase letters, numbers, and hyphens.`);
      }
      if (slugs.has(slug)) throw new Error(`The slug "${slug}" is repeated in the spreadsheet.`);
      slugs.add(slug);
      const isLocalImagePath = imageUrl.startsWith("/") && !imageUrl.startsWith("//") && !imageUrl.includes("\\");
      if (imageUrl && !isLocalImagePath) {
        let parsedImageUrl;
        try {
          parsedImageUrl = new URL(imageUrl);
        } catch {
          throw new Error(`Row ${rowNumber} has an invalid URL in "Image URL": "${imageUrl}". Use a root-relative path or absolute HTTPS image URL.`);
        }
        if (parsedImageUrl.protocol !== "https:") {
          throw new Error(`Row ${rowNumber} has an image URL that must use HTTPS.`);
        }
      }

      return {
        no: Number(row[positions.No]) || rowNumber - 1,
        title,
        slug,
        metaTitle: row[positions["Meta Title"]]?.trim() || title,
        metaDescription,
        imageUrl,
        imageAltText: row[positions["Image Alt Text"]]?.trim() || title,
        contentHtml,
      };
    });

  if (!posts.length) throw new Error("The spreadsheet contains no blog rows.");
  const temporaryPath = `${outputPath}.tmp`;
  await writeFile(temporaryPath, `${JSON.stringify(posts, null, 2)}\n`, "utf8");
  await rename(temporaryPath, outputPath);
  console.log(`Synced ${posts.length} blog posts from Google Sheets.`);
}

syncBlogs().catch((error) => {
  console.error(`Blog sync failed: ${error.message}`);
  process.exitCode = 1;
});
