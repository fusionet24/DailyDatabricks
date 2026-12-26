# Point to the exact word with ai_parse_document

`WHEN MATCHED THEN UPDATE` | GA | December 2026

## LinkedIn

"The total is somewhere in this table" is a weak citation. Now you can point to the word.

Since December 17, 2026, ai_parse_document can return the text and position of each word in a document. Set enableWordBoxes to 'true' and each element gets a words array. Before, a box covered a whole element, such as a paragraph or a table.

Details that matter when you draw the highlight:

- Coordinates are pixels of the rendered page image. Scale them before you draw on the original PDF.
- pageRange counts pages from 1, but page_id counts from 0.
- The confidence score stays at element level. Words don't have one.

The function needs Databricks Runtime 17.3 or above and a supported region.

WHEN MATCHED THEN UPDATE SET ai_parse_document = 'word-level boxes'

dailydatabricks.tips/s/word-bounding-boxes

#MergeInto2027 #Databricks #DocumentAI

## X and Bluesky

ai_parse_document on Databricks can now return a bounding box for every word. Set enableWordBoxes to 'true'. Watch the page numbers: pageRange starts at 1, page_id starts at 0. #MergeInto2027

dailydatabricks.tips/s/word-bounding-boxes
