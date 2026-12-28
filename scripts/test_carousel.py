"""Run with python scripts/test_carousel.py. No workspace or network required."""

from pathlib import Path
from shutil import which
import subprocess
from tempfile import TemporaryDirectory
import unittest

from generate_carousel import CODE_WIDTH, SITE, _code_pages, _font, _guide_for, generate_carousel
from qmd_parser import CodeBlock, parse_qmd


class CarouselTests(unittest.TestCase):
    def setUp(self):
        self.folder = TemporaryDirectory()
        self.addCleanup(self.folder.cleanup)
        self.article = Path(self.folder.name) / "example.qmd"
        self.article.write_text("""---
title: Finding the largest sale
description: Compute the maximum value using SQL or Python.
---
```{python}
#| include: false
## Summary
- hidden setup instructions
```
```{r, echo=FALSE}
secret <- "hidden"
```
```{=html}
<div>Raw HTML</div>
```
## Summary
* One **aggregate** is enough.

* Use `max` with a column.
## Python
```{python}
#| eval: false
#| output: false
# Keep the rows
print(max(sales))
```
## SQL
``` sql
SELECT MAX(amount) FROM sales
```
""", encoding="utf-8")

    def test_visible_examples_only(self):
        tip = parse_qmd(self.article)
        self.assertEqual(tip.summary_points, ["One aggregate is enough.", "Use max with a column."])
        self.assertEqual([(b.lang, b.heading) for b in tip.code_blocks],
                         [("python", "Python"), ("sql", "SQL")])
        self.assertEqual(tip.code_snippet, "# Keep the rows\nprint(max(sales))")

    def test_long_code_is_preserved(self):
        code = "\n".join(f'  value_{i} = "{"x" * 156}"' for i in range(39))
        block = CodeBlock("python", code)
        pages = _code_pages(block)
        self.assertGreater(len(pages), 1)
        rebuilt = []
        for _, size, rows, _, _ in pages:
            for number, text, offset in rows:
                self.assertEqual(text, code[offset:offset + len(text)])
                self.assertLessEqual(_font("mono", size).getlength(text), CODE_WIDTH + 1)
                if number is not None:
                    rebuilt.append("")
                rebuilt[-1] += text
        self.assertEqual(code, "\n".join(rebuilt))

    def test_pdf_and_indices(self):
        for indices in ([0], [-1], [3]):
            with self.assertRaises(SystemExit):
                generate_carousel(self.article, self.folder.name, indices)
        path = generate_carousel(self.article, self.folder.name, [2, 1])
        self.assertTrue(Path(path).read_bytes().startswith(b"%PDF-"))

    def test_guide_matching(self):
        for path, key in [
            ("tips/Data Engineering/TimeBucket.qmd", "bucket"),
            ("Tutorials/TellR-GettingStarted/index.qmd", "tellr"),
            ("tips/Errors/INVALID_STATE.RESTORATION_PERIOD_EXPIRED .qmd", "undrop"),
        ]:
            self.assertEqual(_guide_for(SITE / path)["key"], key)
        # A draft outside the site can have the same filename as a published article.
        draft = self.article.rename(self.article.with_name("TimeBucket.qmd"))
        self.assertIsNone(_guide_for(draft))
        path = generate_carousel(draft, self.folder.name)
        self.assertTrue(Path(path).read_bytes().startswith(b"%PDF-"))

    def test_explicit_indices_override_reviewed_guide(self):
        article = SITE / "tips/Performance/NOOP.qmd"
        with self.assertRaisesRegex(SystemExit, "out of range"):
            generate_carousel(article, self.folder.name, [0])
        path = generate_carousel(article, self.folder.name, [1, 2])
        self.assertTrue(Path(path).read_bytes().startswith(b"%PDF-"))

    @unittest.skipUnless(all(which(t) for t in ("node", "inkscape", "pdfunite", "pdfinfo")),
                         "Requires Node, Inkscape and Poppler")
    def test_reviewed_pdf(self):
        article = SITE / "tips/Data Engineering/TimeBucket.qmd"
        folder = Path(self.folder.name) / "output folder"
        pdf = Path(generate_carousel(article, folder))
        self.assertEqual(pdf, folder / "TimeBucket-carousel.pdf")
        self.assertEqual(list(folder.iterdir()), [pdf])
        info = subprocess.check_output(["pdfinfo", str(pdf)], text=True)
        self.assertRegex(info, r"(?m)^Pages:\s+5$")


if __name__ == "__main__":
    unittest.main()
