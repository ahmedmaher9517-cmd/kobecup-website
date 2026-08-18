# Catalog Sheet Audit

Source: `Kobecup product sheet.xlsx`, inspected 2026-08-13 by reading the workbook XML
directly (cell values, hyperlink relationships, and archive contents).

This audits the **existing** sheet, not the target template. It records what the real data
looks like so the template and importer are designed against reality.

An earlier version of this audit, based on a PDF export, concluded that images were bare
filenames. That was wrong — the PDF export dropped the hyperlinks. Corrected below.

---

## What is in the sheet

21 products across 5 groupings, in rows 3–28.

| Grouping | Products |
|---|---|
| Turkish coffee | Regular Plain, Regular محوج, Special سادة, Special محوج |
| Espresso | Espresso regular, Espresso special |
| Flavor turkish coffee | Chocolate, Lotus, Hazelnut, French |
| (Single origin) | Guatemala, Yirgacheffe, Nicaragua, Costa Rica, Yemeni, Peru, Kenyan, Brazilian, Decaf |
| Ungrouped | Instant coffee, 200 ml cold brew |

Columns actually in use:

| Col | Header | Contents |
|---|---|---|
| A | `Product name` | Name, with Arabic mixed into English (`Regular turkish محوج`) |
| B | `weight` | `250 gm`, `250gm`, `200gm`, `100`, or empty |
| C | `Price` | Number, no currency |
| D | `Products' Description` | English marketing copy, multi-paragraph |
| E | `Vareints` | Almost entirely empty — see below |
| F | *(no header)* | Image filenames as text, with a Google Drive hyperlink behind the cell |

---

## Images

**Images are Google Drive links.** Column F displays filenames like `1 (3).jpg`, but each
cell carries a hyperlink to a Google Drive file. There are 20 such links, one per product
row that has an image.

Three problems follow from this.

### 1. Only one link per product, but up to three images listed

A cell can hold exactly one hyperlink. Several products list three filenames in the text
but have a single link behind the cell, so the other images are unreachable.

| Product | Filenames listed | Links available |
|---|---|---|
| Regular turkish Plain | `1 (7).jpg`, `1 (3).jpg`, `1 (10).jpg` | 1 |
| Regular turkish محوج | `1 (8).jpg`, `1 (4).jpg`, `1 (11).jpg` | 1 |
| Special turkish سادة | `1 (1).jpg`, `1 (5).jpg`, `1 (9).jpg` | 1 |
| Special turkish محوج | `1 (6).jpg`, `1 (2).jpgh1 (10).jpg` | 1 |

Roughly two thirds of the intended product photography has no retrievable link.

### 2. One link is malformed

Row 3 (Regular turkish Plain) has two URLs pasted into a single hyperlink, joined by
encoded spaces. The result is not a valid URL and will not resolve.

### 3. Google Drive `/view` links cannot be used as image sources

Every link is of the form `https://drive.google.com/file/d/<id>/view`. That is an HTML
viewer page, not an image file. It cannot be placed in an `<img>` tag. Drive also throttles
and blocks hotlinking, and any sharing-permission change silently breaks every product photo
at once.

Drive is fine as the place the photos are *kept*. It is not viable as the place the
storefront *serves* them from. The images need to be copied to real image hosting, and the
catalog should store those URLs. This is D12.

### 4. Decaf has no image and no description

Row 26 has a name, weight, and price only.

---

## Variants

The column labelled `Vareints` contains exactly one value in the entire sheet: `وسط` on
row 3. Every other product row leaves it empty, and no product has more than one weight.

So variants are intended but have not been entered yet. Since variants are confirmed as
wanted, the dimensions need defining before the template is built — see D10.

The two candidate dimensions visible in the data are **weight** (250 gm, 200 gm, 100) and
**grind** (`وسط`).

---

## Missing columns

- **SKU** — no column exists. Without a stable identity, re-uploading the sheet cannot tell
  an edited product from a new one, and will create duplicates. This is D13.
- **Stock quantity** — no column. Nothing can be sold without it.
- **Category** — groupings exist only as bare label rows sitting inside the data
  (`Turkish coffee` in A2, `Espresso` in A9, `Flavor turkish coffee` in A12,
  `(Single origin)` in A17). A parser cannot reliably tell a label row from a product row.
  Category must become a real column.
- **Arabic name** — Arabic is mixed into the English name field, so the two languages
  cannot be rendered separately. Needs splitting into two columns.
- **Arabic description** — descriptions are English only.

---

## Data quality issues to fix in the sheet

- `1 (2).jpgh1 (10).jpg` in row 8 — two filenames run together with a stray `h`.
- Separators between filenames are inconsistent: a comma on row 3, spaces elsewhere.
- Weight formatting varies: `250 gm`, `250gm`, `200gm`, and bare `100`.
- Row 28 (200 ml cold brew) has no weight; the size is in the product name instead.
- Rows 5, 6 are empty, sitting between products.
- Column F has no header.
- Misspellings in names, which will end up in URLs and search results: `Esspreso`,
  `Choclate`, `Gutimala`, `Nicragwa`, `Yemini`, and `Barzilian`/`Barzilly` in the
  Brazilian description.
- `Inatnant Coffee` in the Instant coffee description.
- Row 21 describes Costa Rica coffee as `Castrica` twice.

---

## Effect on the blueprint

- **Categories.** Phase 1 originally listed Turkish, Espresso, Filter, Specialty. The real
  data is Turkish, Flavored Turkish, Espresso, Single Origin, plus instant and cold brew.
  Phase 1 has been corrected to follow the data.
- **D9** — images are links after all, but Google Drive viewer links, which are unusable
  as image sources. Reframed rather than simply resolved.
- **D10** — variants are confirmed as wanted but absent from the data. Dimensions must be
  chosen before the template is designed.
- **D12** — image hosting is now a blocker, not a nicety.
- **D13** — SKU scheme is required for safe re-import.
