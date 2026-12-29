// One storyboard per published article. Social copy stays in the private studio.
window.DD_STORIES = [
{
  "id": "withColumnsRenamed",
  "key": "rename",
  "tag": "PySpark",
  "name": "Rename columns in one call",
  "headline": [
    "Rename columns",
    "in one call."
  ],
  "summary": "Pass a dictionary to withColumnsRenamed() to turn messy field names into a clean schema.",
  "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.withColumnsRenamed.html",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Rename columns",
        "in one call."
      ],
      "label": "PySpark 3.4+",
      "note": [
        "Replace a loop of renames with one",
        "dictionary and one DataFrame method."
      ],
      "voice": "Your supplier sends three awkward column names. How many rename calls do you need?",
      "hook": [
        "CustID   trnxAmt   pmtStatus",
        "184      72.50     paid"
      ],
      "pen": "What’s trnxAmt?",
      "focus": [
        0,
        "trnxAmt"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Start with the",
        "source names."
      ],
      "flow": [
        "3 names",
        "3 projections"
      ],
      "label": "Input schema",
      "rows": [
        [
          "Field",
          "Example"
        ],
        [
          "CustID",
          "184"
        ],
        [
          "trnxAmt",
          "72.50"
        ],
        [
          "pmtStatus",
          "paid"
        ]
      ],
      "note": [
        "A loop adds a projection for each rename",
        "to the initial logical plan."
      ],
      "voice": "You could loop over the columns. But each rename adds another projection to the initial logical plan.",
      "focus": [
        2,
        1
      ],
      "pen": "Follow the 72.50."
    },
    {
      "seconds": 7,
      "title": [
        "Map old names",
        "to new ones."
      ],
      "flow": [
        "trnxAmt",
        "amount"
      ],
      "label": "Python dictionary",
      "code": [
        "names = {",
        "  \"CustID\": \"customer_id\",",
        "  \"trnxAmt\": \"amount\",",
        "  \"pmtStatus\": \"status\"",
        "}"
      ],
      "note": [
        "Put the existing name on the left and",
        "the name you want on the right."
      ],
      "voice": "Build one dictionary instead. Put each source name on the left and its new name on the right.",
      "focus": [
        2,
        "\"amount\""
      ],
      "pen": "I’d call it amount."
    },
    {
      "seconds": 8,
      "title": [
        "Apply the whole",
        "dictionary."
      ],
      "flow": [
        "df",
        "clean"
      ],
      "label": "PySpark",
      "code": [
        "clean = df.withColumnsRenamed(",
        "    names",
        ")",
        "",
        "print(clean.columns)"
      ],
      "note": [
        "Look for the extra s in Columns. The call",
        "returns a new DataFrame."
      ],
      "voice": "Pass that dictionary to with Columns Renamed. Listen for the extra S in columns. The result is a new DataFrame.",
      "focus": [
        0,
        "withColumnsRenamed"
      ],
      "pen": "One projection here."
    },
    {
      "seconds": 8,
      "title": [
        "Check the",
        "result."
      ],
      "flow": [
        "pmtStatus",
        "status"
      ],
      "label": "Output schema",
      "rows": [
        [
          "Field",
          "Example"
        ],
        [
          "customer_id",
          "184"
        ],
        [
          "amount",
          "72.50"
        ],
        [
          "status",
          "paid"
        ]
      ],
      "note": [
        "Spark ignores missing source names.",
        "Check the schema if a field is required."
      ],
      "voice": "Same values, three readable names. Spark ignores missing source names, so check the schema if those fields are required.",
      "focus": [
        2,
        1
      ],
      "pen": "Still 72.50."
    }
  ],
  "style": "review"
},
{
  "id": "windowfunctions",
  "key": "window",
  "tag": "Databricks SQL",
  "name": "Reuse a named SQL window",
  "headline": [
    "One window,",
    "two calculations."
  ],
  "summary": "Define a partition once, then reuse it for both the total and the average without losing a row.",
  "source": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-named-window",
  "scenes": [
    {
      "seconds": 4,
      "title": [
        "I need all",
        "three sales."
      ],
      "label": "sales",
      "note": [
        "I want the total and average",
        "beside each sale."
      ],
      "voice": "Two teas and a coffee. I need all three sales in the result.",
      "rows": [
        [
          "Product",
          "Sale"
        ],
        [
          "Tea",
          "10"
        ],
        [
          "Tea",
          "30"
        ],
        [
          "Coffee",
          "12"
        ]
      ],
      "pen": "Keep this £10 sale."
    },
    {
      "seconds": 4,
      "title": [
        "Where’s",
        "my £10?"
      ],
      "label": "GROUP BY product",
      "note": [
        "The tea total is right. Both sales",
        "have collapsed into one row."
      ],
      "voice": "The total is right, but grouping by product has cost me a row.",
      "flow": [
        "3 sales",
        "2 products"
      ],
      "rows": [
        [
          "Product",
          "Sum",
          "Avg"
        ],
        [
          "Tea",
          "40",
          "20"
        ],
        [
          "Coffee",
          "12",
          "12"
        ]
      ],
      "pen": "Where’s the other row?"
    },
    {
      "seconds": 4,
      "title": [
        "Let’s go",
        "back a step."
      ],
      "label": "sales",
      "note": [
        "Keep the sales. Use a window",
        "to decide which rows to add up."
      ],
      "voice": "Go back to the original sales. Both tea rows belong in the same window.",
      "flow": [
        "2 products",
        "3 sales"
      ],
      "rows": [
        [
          "Product",
          "Sale"
        ],
        [
          "Tea",
          "10"
        ],
        [
          "Tea",
          "30"
        ],
        [
          "Coffee",
          "12"
        ]
      ],
      "pen": "These go together."
    },
    {
      "seconds": 7,
      "title": [
        "Name the",
        "window once."
      ],
      "label": "Databricks SQL",
      "note": [
        "Both calculations use w. I only",
        "have to define the partition once."
      ],
      "voice": "I’ve called the window w. It partitions by product. Both the sum and the average use that same definition.",
      "flow": [
        "WINDOW w",
        "OVER w twice"
      ],
      "code": [
        "SELECT product, amount,",
        "  SUM(amount) OVER w AS total,",
        "  AVG(amount) OVER w AS avg",
        "FROM sales",
        "WINDOW w AS (",
        "  PARTITION BY product",
        ");"
      ],
      "pen": "Same w, twice."
    },
    {
      "seconds": 5,
      "title": [
        "There’s",
        "my £10."
      ],
      "label": "Query result",
      "note": [
        "Both tea sales show £40 and £20.",
        "Coffee has its own partition."
      ],
      "voice": "There’s my tenner, right next to the forty pound total and twenty pound average.",
      "flow": [
        "10 + 30",
        "40 total, 20 average"
      ],
      "rows": [
        [
          "Product",
          "Sale",
          "Sum",
          "Avg"
        ],
        [
          "Tea",
          "10",
          "40",
          "20"
        ],
        [
          "Tea",
          "30",
          "40",
          "20"
        ],
        [
          "Coffee",
          "12",
          "12",
          "12"
        ]
      ],
      "pen": "All three sales."
    }
  ],
  "style": "review"
},
{
  "id": "userMetdataData",
  "key": "history",
  "tag": "Delta Lake",
  "name": "Trace a Delta write",
  "headline": [
    "Which run wrote",
    "this version?"
  ],
  "summary": "Attach a run ID to a Delta commit and find it later with DESCRIBE HISTORY.",
  "source": "https://learn.microsoft.com/en-us/azure/databricks/tables/operations/custom-metadata",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Which run wrote",
        "this version?"
      ],
      "label": "Commit metadata",
      "note": [
        "Put a run ID on the commit so you can",
        "trace a write from table history."
      ],
      "voice": "A row looks wrong. You know the table version, but which pipeline run wrote it?",
      "hook": [
        "orders   v18   WRITE",
        "orders   v17   WRITE"
      ],
      "pen": "Both say WRITE.",
      "focus": [
        1,
        "WRITE"
      ],
      "compare": [
        0,
        "WRITE"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Add a label to",
        "the write."
      ],
      "flow": [
        "run_id",
        "orders-42"
      ],
      "label": "PySpark",
      "code": [
        "run_id = \"orders-42\"",
        "",
        "writer = (df.write",
        "  .format(\"delta\")",
        "  .mode(\"append\"))"
      ],
      "note": [
        "Use the ID from your pipeline. Here the",
        "example run is orders-42."
      ],
      "voice": "Take the run ID from your pipeline. We’ll call ours orders forty-two. Start an append to a Delta table.",
      "focus": [
        0,
        "orders-42"
      ],
      "pen": "Keep the 42 handy."
    },
    {
      "seconds": 7,
      "title": [
        "Store it on",
        "the commit."
      ],
      "flow": [
        "orders-42",
        "commit"
      ],
      "label": "DataFrameWriter",
      "code": [
        "(writer",
        "  .option(\"userMetadata\",",
        "          run_id)",
        "  .saveAsTable(\"orders\"))"
      ],
      "note": [
        "This option applies to this write. It also",
        "works on serverless compute."
      ],
      "voice": "Set the user metadata option to the run ID, then save the table. The label goes on this specific commit.",
      "focus": [
        1,
        "userMetadata"
      ],
      "pen": "Spelling counts here."
    },
    {
      "seconds": 8,
      "title": [
        "Look up the",
        "table history."
      ],
      "flow": [
        "orders",
        "history"
      ],
      "label": "Databricks SQL",
      "code": [
        "DESCRIBE HISTORY orders;"
      ],
      "note": [
        "Look for version, operation and",
        "userMetadata in the result."
      ],
      "voice": "Run describe history on orders. The newest commits come first. Look for the version, the operation and the user metadata column.",
      "focus": [
        0,
        "DESCRIBE HISTORY"
      ],
      "pen": "Newest first."
    },
    {
      "seconds": 8,
      "title": [
        "Match version",
        "to run ID."
      ],
      "flow": [
        "version 18",
        "orders-42"
      ],
      "label": "Example history",
      "rows": [
        [
          "Version",
          "Operation",
          "userMetadata"
        ],
        [
          "18",
          "WRITE",
          "orders-42"
        ],
        [
          "17",
          "WRITE",
          "orders-41"
        ],
        [
          "16",
          "WRITE",
          "orders-40"
        ]
      ],
      "note": [
        "Version 18 came from orders-42. No",
        "extra column in the orders table."
      ],
      "voice": "There it is. Version eighteen came from orders forty-two. We can trace the write without adding a column to the orders table.",
      "focus": [
        1,
        2
      ],
      "pen": "There’s our 42."
    }
  ],
  "style": "review"
},
{
  "id": "TimeBucket",
  "key": "bucket",
  "tag": "Databricks SQL",
  "name": "Shift a 15-minute window",
  "headline": [
    "One second,",
    "two buckets?"
  ],
  "summary": "Set the origin in time_bucket to keep requests from the same batch together.",
  "source": "https://learn.microsoft.com/en-us/azure/databricks/sql/language-manual/functions/time_bucket",
  "scenes": [
    {
      "seconds": 4,
      "title": [
        "One second",
        "apart."
      ],
      "label": "Requests · UTC",
      "note": [
        "The batch started at 09:05.",
        "These two belong together."
      ],
      "voice": "A second apart. Same batch. Surely these go in the same bucket?",
      "rows": [
        [
          "Request",
          "Latency"
        ],
        [
          "09:14:59",
          "95 ms"
        ],
        [
          "09:15:00",
          "880 ms"
        ]
      ],
      "pen": "Same batch."
    },
    {
      "seconds": 5,
      "title": [
        "Two different",
        "buckets?"
      ],
      "label": "15-minute buckets · UTC",
      "note": [
        "The default boundary is 09:15.",
        "The second request is right on it."
      ],
      "voice": "At exactly quarter past, the next bucket opens. That splits the batch.",
      "flow": [
        "09:14:59",
        "09:15:00"
      ],
      "rows": [
        [
          "Request",
          "Starts at"
        ],
        [
          "09:14:59",
          "09:00"
        ],
        [
          "09:15:00",
          "09:15"
        ],
        [
          "09:22:30",
          "09:15"
        ]
      ],
      "pen": "Right on the boundary."
    },
    {
      "seconds": 4,
      "title": [
        "Move the",
        "boundary."
      ],
      "label": "Window starts · UTC",
      "note": [
        "Start five minutes later.",
        "Keep the width at 15 minutes."
      ],
      "voice": "Slide the boundaries along five minutes. The requests stay put.",
      "flow": [
        "09:00",
        "09:05"
      ],
      "rows": [
        [
          "Default",
          "Shifted"
        ],
        [
          "09:00",
          "09:05"
        ],
        [
          "09:15",
          "09:20"
        ]
      ],
      "pen": "Still 15 minutes."
    },
    {
      "seconds": 6,
      "title": [
        "Set the",
        "origin."
      ],
      "label": "Databricks SQL",
      "note": [
        "The third argument sets the grid.",
        "Here it starts at five past."
      ],
      "voice": "The third argument sets the origin. Five past the hour gives us the offset we need.",
      "flow": [
        "00:05:00",
        "5 minutes later"
      ],
      "code": [
        "SELECT time_bucket(",
        "  INTERVAL '15' MINUTE,",
        "  request_at,",
        "  TIMESTAMP",
        "    '1970-01-01 00:05:00'",
        ") AS start_at",
        "FROM requests;"
      ],
      "pen": "That’s the offset."
    },
    {
      "seconds": 5,
      "title": [
        "Back in the",
        "same batch."
      ],
      "label": "Shifted buckets · UTC",
      "note": [
        "The pair now share the 09:05 start.",
        "09:22:30 goes in the next bucket."
      ],
      "voice": "Both requests now land at nine oh five. The next bucket starts at nine twenty.",
      "flow": [
        "2 requests",
        "09:05"
      ],
      "rows": [
        [
          "Request",
          "Starts at"
        ],
        [
          "09:14:59",
          "09:05"
        ],
        [
          "09:15:00",
          "09:05"
        ],
        [
          "09:22:30",
          "09:20"
        ]
      ],
      "pen": "Same start time."
    }
  ],
  "style": "review"
},
{
  "id": "Transactions",
  "key": "atomic",
  "tag": "Unity Catalog",
  "name": "Roll back two table writes together",
  "headline": [
    "The last write",
    "failed."
  ],
  "summary": "Use a failed debit to check whether the transfer log rolls back too.",
  "source": "https://learn.microsoft.com/en-us/azure/databricks/transactions/",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "The last write",
        "failed."
      ],
      "label": "BEGIN ATOMIC",
      "note": [
        "The log insert ran before the debit.",
        "Will the log entry roll back too?"
      ],
      "voice": "What happens to the audit row if the last write in a transfer fails?",
      "hook": [
        "Grace     225",
        "Debit     500",
        "CHECK failed"
      ],
      "pen": "Did Ada get paid?",
      "focus": [
        2,
        "failed"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Set up the",
        "test."
      ],
      "label": "Example starting state",
      "note": [
        "Both tables are Unity Catalog managed",
        "Delta tables with catalog commits."
      ],
      "voice": "Start with two managed Delta tables, both using catalog commits. Grace has two hundred and twenty-five.",
      "flow": [
        "2 tables",
        "1 transfer"
      ],
      "rows": [
        [
          "Item",
          "Before"
        ],
        [
          "Ada’s balance",
          "400"
        ],
        [
          "Grace’s balance",
          "225"
        ],
        [
          "Transfer log rows",
          "1"
        ]
      ],
      "focus": [
        1,
        1
      ],
      "pen": "Ada starts at 400."
    },
    {
      "seconds": 7,
      "title": [
        "Make the last",
        "write fail."
      ],
      "label": "SQL setup outside the block",
      "note": [
        "Grace is account 2. A debit of 500",
        "would leave her balance below zero."
      ],
      "voice": "Add a check constraint outside the transaction. Debiting five hundred from Grace will break that rule.",
      "flow": [
        "225 - 500",
        "-275"
      ],
      "code": [
        "ALTER TABLE accounts",
        "  ADD CONSTRAINT non_negative",
        "  CHECK (balance >= 0);"
      ],
      "focus": [
        2,
        "balance >= 0"
      ],
      "pen": "Zero would pass."
    },
    {
      "seconds": 8,
      "title": [
        "Wrap all three",
        "writes."
      ],
      "label": "Databricks SQL",
      "note": [
        "This demo logs first, then credits",
        "Ada. The debit breaks the constraint."
      ],
      "voice": "Put the log, credit and debit in one atomic block. The final update fails the balance check.",
      "flow": [
        "3 writes",
        "rollback"
      ],
      "code": [
        "BEGIN ATOMIC",
        "INSERT INTO logs VALUES(2,1,500);",
        "UPDATE accounts SET balance=",
        "  balance + 500 WHERE id = 1;",
        "UPDATE accounts SET balance=",
        "  balance - 500 WHERE id = 2;",
        "END;"
      ],
      "focus": [
        3,
        "balance + 500"
      ],
      "pen": "Ada’s credit is here."
    },
    {
      "seconds": 8,
      "title": [
        "Check both",
        "tables."
      ],
      "label": "After the error",
      "note": [
        "The credit rolls back too. The log",
        "still contains just one entry."
      ],
      "voice": "Read both tables again. The balances are unchanged and the transfer log still has one row.",
      "flow": [
        "1 error",
        "0 changes"
      ],
      "rows": [
        [
          "Item",
          "Before",
          "After"
        ],
        [
          "Ada",
          "400",
          "400"
        ],
        [
          "Grace",
          "225",
          "225"
        ],
        [
          "Log rows",
          "1",
          "1"
        ]
      ],
      "focus": [
        1,
        2
      ],
      "pen": "Still 400. Good."
    }
  ],
  "style": "review"
},
{
  "id": "FineGrainedDMLPrivileges",
  "key": "grants",
  "tag": "Unity Catalog",
  "name": "Give a loader just enough access",
  "headline": [
    "Can a loader",
    "erase orders?"
  ],
  "summary": "Test the difference between appending orders and replacing them with INSERT OVERWRITE.",
  "source": "https://learn.microsoft.com/en-us/azure/databricks/data-governance/unity-catalog/access-control/fine-grained-dml-privileges",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Can a loader",
        "erase orders?"
      ],
      "label": "Fine-grained DML · Beta",
      "note": [
        "An ingestion job needs to add orders.",
        "Check what else its grants allow."
      ],
      "voice": "If your loader can append an order, can it also replace the whole table?",
      "hook": [
        "INSERT INTO orders",
        "INSERT OVERWRITE orders"
      ],
      "pen": "Same permission?",
      "focus": [
        1,
        "OVERWRITE"
      ],
      "compare": [
        0,
        "INTO"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Check parent",
        "access."
      ],
      "label": "Unity Catalog prerequisites",
      "note": [
        "Use a SQL warehouse with the feature",
        "enabled. Check inherited grants too."
      ],
      "voice": "First check the loader can reach the catalogue and schema, then read the orders table.",
      "flow": [
        "loader",
        "orders"
      ],
      "rows": [
        [
          "Object",
          "Privilege"
        ],
        [
          "main",
          "USE CATALOG"
        ],
        [
          "main.dml_demo",
          "USE SCHEMA"
        ],
        [
          "orders",
          "SELECT"
        ]
      ],
      "focus": [
        3,
        1
      ],
      "pen": "Can we read it back?"
    },
    {
      "seconds": 7,
      "title": [
        "Grant one",
        "write action."
      ],
      "label": "Databricks SQL",
      "note": [
        "Keep the grant on the orders table.",
        "Use a test group with no other writes."
      ],
      "voice": "Grant insert to the loader group on this specific table. Keep broader write permissions out of the test.",
      "flow": [
        "order-loaders",
        "INSERT"
      ],
      "code": [
        "GRANT SELECT, INSERT",
        "ON TABLE main.dml_demo.orders",
        "TO `order-loaders`;"
      ],
      "focus": [
        0,
        "INSERT"
      ],
      "pen": "Leave MODIFY out."
    },
    {
      "seconds": 8,
      "title": [
        "Try an",
        "append."
      ],
      "label": "Run as the loader",
      "note": [
        "Use a scratch table. Check that the",
        "loader can add and read one order."
      ],
      "voice": "Run the insert as the loader. Read the new order back using the same identity.",
      "flow": [
        "insert 1",
        "read 1"
      ],
      "code": [
        "INSERT INTO main.dml_demo.orders",
        "VALUES (1, 'Acme', 250);",
        "",
        "SELECT *",
        "FROM main.dml_demo.orders",
        "WHERE order_id = 1;"
      ],
      "focus": [
        1,
        "'Acme'"
      ],
      "pen": "Look for Acme."
    },
    {
      "seconds": 8,
      "title": [
        "Check what",
        "gets denied."
      ],
      "label": "Expected access",
      "note": [
        "An overwrite removes existing rows.",
        "It also needs DELETE access."
      ],
      "voice": "An ordinary append succeeds. Overwriting also needs delete access, so the loader cannot replace existing orders.",
      "flow": [
        "INSERT only",
        "no overwrite"
      ],
      "rows": [
        [
          "Operation",
          "Expected"
        ],
        [
          "INSERT INTO",
          "Allowed"
        ],
        [
          "INSERT OVERWRITE",
          "Denied"
        ],
        [
          "DELETE",
          "Denied"
        ]
      ],
      "focus": [
        2,
        1
      ],
      "pen": "Acme stays put."
    }
  ],
  "style": "review"
},
{
  "id": "WorkspaceDefaults",
  "key": "timeout",
  "tag": "Databricks SQL",
  "name": "Which SQL timeout wins?",
  "headline": [
    "Why did SQL",
    "stop early?"
  ],
  "summary": "Follow three timeout settings from workspace to warehouse to session and back.",
  "source": "https://docs.databricks.com/aws/en/sql/language-manual/parameters/statement_timeout",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Why did SQL",
        "stop early?"
      ],
      "label": "Statement timeout",
      "note": [
        "You set an hour for the workspace.",
        "A query stops after five minutes."
      ],
      "voice": "Your workspace allows an hour. Why would a query time out after five minutes?",
      "hook": [
        "Workspace     3600 s",
        "Timed out at   300 s"
      ],
      "pen": "Where’s my hour?",
      "focus": [
        1,
        "300 s"
      ],
      "compare": [
        0,
        "3600 s"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Read the",
        "settings."
      ],
      "label": "Example limits in seconds",
      "note": [
        "Databricks checks the session first,",
        "then the warehouse and workspace."
      ],
      "voice": "Three places can set the timeout. Values use seconds, so three hundred means five minutes.",
      "flow": [
        "3 settings",
        "1 timeout"
      ],
      "rows": [
        [
          "Scope",
          "Seconds"
        ],
        [
          "Workspace",
          "3600"
        ],
        [
          "Warehouse",
          "900"
        ],
        [
          "Session",
          "300"
        ]
      ],
      "focus": [
        3,
        1
      ],
      "pen": "That’s our five mins."
    },
    {
      "seconds": 7,
      "title": [
        "Test a shorter",
        "timeout."
      ],
      "label": "Session SQL",
      "note": [
        "A session setting takes priority.",
        "Time starts when execution begins."
      ],
      "voice": "Set three hundred seconds in your session. This value takes priority for statements you run here.",
      "flow": [
        "300 seconds",
        "5 minutes"
      ],
      "code": [
        "SET STATEMENT_TIMEOUT = 300;"
      ],
      "focus": [
        0,
        "300"
      ],
      "pen": "Just this session."
    },
    {
      "seconds": 8,
      "title": [
        "Remove the",
        "override."
      ],
      "label": "Session SQL",
      "note": [
        "RESET clears the session value.",
        "The warehouse still has a limit."
      ],
      "voice": "Reset the session setting. The warehouse value is next in line, so you get fifteen minutes.",
      "flow": [
        "RESET",
        "900 seconds"
      ],
      "code": [
        "RESET STATEMENT_TIMEOUT;"
      ],
      "focus": [
        0,
        "RESET"
      ],
      "pen": "Back to an hour?",
      "rewind": "Undo the test",
      "before": [
        "SET STATEMENT_TIMEOUT = 300;"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Predict the",
        "next limit."
      ],
      "label": "First configured value wins",
      "note": [
        "You get an hour when the warehouse",
        "and session both leave it unset."
      ],
      "voice": "Only when both overrides are absent does the workspace setting give your query an hour.",
      "flow": [
        "3600 seconds",
        "1 hour"
      ],
      "rows": [
        [
          "Session",
          "Warehouse",
          "Timeout"
        ],
        [
          "300 s",
          "900 s",
          "5 min"
        ],
        [
          "Unset",
          "900 s",
          "15 min"
        ],
        [
          "Unset",
          "Unset",
          "60 min"
        ]
      ],
      "focus": [
        2,
        2
      ],
      "pen": "Only fifteen!"
    }
  ],
  "style": "review"
},
{
  "id": "LakeflowJobsSystemTables",
  "key": "jobruns",
  "tag": "Lakeflow Jobs",
  "name": "Find failed runs in the last day",
  "headline": [
    "Three rows,",
    "one job run."
  ],
  "summary": "Use the end of each run to put the failure in the correct reporting window.",
  "source": "https://docs.databricks.com/aws/en/admin/system-tables/jobs",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Three rows,",
        "one job run."
      ],
      "label": "Lakeflow system tables",
      "note": [
        "A long run spans several rows.",
        "Where does the failure show up?"
      ],
      "voice": "Three timeline rows can describe a single run. Which one tells you it failed?",
      "hook": [
        "Run 42    10:00   NULL",
        "Run 42    11:00   NULL",
        "Run 42    11:12   FAILED"
      ],
      "pen": "When did it fail?",
      "focus": [
        2,
        "11:12"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Follow one",
        "run ID."
      ],
      "label": "Example timeline · UTC",
      "note": [
        "Run 42 spans three slices. Only the",
        "last one has a result."
      ],
      "voice": "Run forty-two crosses two hourly boundaries. The first two rows have no result yet.",
      "flow": [
        "3 slices",
        "1 outcome"
      ],
      "rows": [
        [
          "Run",
          "Ends",
          "Result"
        ],
        [
          "42",
          "10:00",
          "NULL"
        ],
        [
          "42",
          "11:00",
          "NULL"
        ],
        [
          "42",
          "11:12",
          "FAILED"
        ]
      ],
      "focus": [
        2,
        2
      ],
      "pen": "Still running here."
    },
    {
      "seconds": 7,
      "title": [
        "Look for the",
        "final state."
      ],
      "label": "Databricks SQL",
      "note": [
        "Filter the job run timeline by state.",
        "Keep the workspace and job IDs."
      ],
      "voice": "Filter for failed rows. Keep the workspace and job identifiers so you can find the right run.",
      "flow": [
        "FAILED",
        "run 42"
      ],
      "code": [
        "SELECT workspace_id, job_id,",
        "       run_id, period_end_time",
        "FROM",
        " system.lakeflow.job_run_timeline",
        "WHERE result_state = 'FAILED'"
      ],
      "focus": [
        4,
        "'FAILED'"
      ],
      "pen": "Both NULLs drop out."
    },
    {
      "seconds": 8,
      "title": [
        "Filter by",
        "finish time."
      ],
      "label": "Continue the WHERE clause",
      "note": [
        "A run can start outside your window",
        "and fail inside it. Use the end."
      ],
      "voice": "Use the end time for the last twenty-four hours. The run may have started before your cut-off.",
      "flow": [
        "24 hours",
        "end time"
      ],
      "code": [
        "AND period_end_time >=",
        "    current_timestamp()",
        "    - INTERVAL 24 HOURS",
        "ORDER BY period_end_time DESC;"
      ],
      "focus": [
        0,
        "period_end_time"
      ],
      "pen": "Count it at 11:12."
    },
    {
      "seconds": 8,
      "title": [
        "One failure",
        "at 11:12."
      ],
      "label": "Example result · UTC",
      "note": [
        "FAILED is one status. Track ERROR",
        "and TIMED_OUT separately if needed."
      ],
      "voice": "You get one failure at eleven twelve. Add separate checks for errors and timeouts if needed.",
      "flow": [
        "3 slices",
        "1 match"
      ],
      "rows": [
        [
          "Field",
          "Value"
        ],
        [
          "Workspace / job",
          "17 / 8"
        ],
        [
          "Run ID",
          "42"
        ],
        [
          "End time",
          "11:12 UTC"
        ]
      ],
      "focus": [
        1,
        1
      ],
      "pen": "Job 8, run 42."
    }
  ],
  "style": "review"
},
{
  "id": "MetadataDriven",
  "key": "catalog",
  "tag": "PySpark",
  "name": "Find objects missing from production",
  "headline": [
    "What did the",
    "deploy miss?"
  ],
  "summary": "Compare two Spark catalog listings and keep temporary views out of the result.",
  "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.Catalog.listTables.html",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "What did the",
        "deploy miss?"
      ],
      "label": "Spark catalog",
      "note": [
        "Check which names appear in dev",
        "but are missing from production."
      ],
      "voice": "Both environments have a sales schema. Do they contain the same tables and views?",
      "hook": [
        "dev.sales     2 objects",
        "prod.sales    2 objects"
      ],
      "pen": "Looks like a match.",
      "focus": [
        1,
        "2 objects"
      ],
      "compare": [
        0,
        "2 objects"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Line up both",
        "schemas."
      ],
      "label": "Example sales schemas",
      "note": [
        "A matching count can hide different",
        "objects. Compare the names instead."
      ],
      "voice": "Each schema lists two objects. Orders appears in both, but the second name is different.",
      "flow": [
        "2 names each",
        "1 match"
      ],
      "rows": [
        [
          "dev.sales",
          "prod.sales"
        ],
        [
          "orders",
          "orders"
        ],
        [
          "refunds",
          "returns"
        ],
        [
          "2 objects",
          "2 objects"
        ]
      ],
      "focus": [
        2,
        1
      ],
      "pen": "Hang on. Returns?"
    },
    {
      "seconds": 7,
      "title": [
        "Skip temporary",
        "views."
      ],
      "label": "PySpark 3.4+",
      "note": [
        "listTables includes temporary views.",
        "Keep only persistent names here."
      ],
      "voice": "List tables and views in each schema. Exclude temporary views created in your current session.",
      "flow": [
        "listTables",
        "names"
      ],
      "code": [
        "def names(schema):",
        "    cat = spark.catalog",
        "    tabs = cat.listTables(schema)",
        "    return {t.name for t in tabs",
        "            if not t.isTemporary}"
      ],
      "focus": [
        4,
        "not t.isTemporary"
      ],
      "pen": "Skip my scratch view."
    },
    {
      "seconds": 8,
      "title": [
        "Subtract the",
        "two sets."
      ],
      "label": "PySpark",
      "note": [
        "Run the difference both ways to see",
        "which names are unique to each side."
      ],
      "voice": "Subtract production from development to find missing names. Reverse the comparison to see the other side.",
      "flow": [
        "dev - prod",
        "dev only"
      ],
      "code": [
        "dev = names(\"dev.sales\")",
        "prod = names(\"prod.sales\")",
        "",
        "print(dev - prod)",
        "print(prod - dev)"
      ],
      "focus": [
        3,
        "dev - prod"
      ],
      "pen": "Which side is first?",
      "rewind": "Check those counts",
      "before": [
        "len(dev) == len(prod)",
        "True"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Investigate",
        "the mismatch."
      ],
      "label": "Visible names only",
      "note": [
        "Check access before assuming a table",
        "is missing. Compare columns next."
      ],
      "voice": "Refunds only appears in development. Check your access first, then compare columns for the matching names.",
      "flow": [
        "refunds",
        "dev only"
      ],
      "rows": [
        [
          "Where",
          "Name"
        ],
        [
          "Dev only",
          "refunds"
        ],
        [
          "Prod only",
          "returns"
        ],
        [
          "Both",
          "orders"
        ]
      ],
      "focus": [
        1,
        1
      ],
      "pen": "Was refunds renamed?"
    }
  ],
  "style": "review"
},
{
  "id": "INVALID_STATE.RESTORATION_PERIOD_EXPIRED",
  "key": "undrop",
  "tag": "Unity Catalog",
  "name": "Recover the right dropped table",
  "headline": [
    "Two drops,",
    "one name."
  ],
  "summary": "Use the drop time and table ID to choose between two tables with the same name.",
  "source": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-ddl-undrop-table",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Two drops,",
        "one name."
      ],
      "label": "Table recovery",
      "note": [
        "Two deleted tables were called orders.",
        "How do you recover the earlier one?"
      ],
      "voice": "Two dropped tables share a name. How do you recover the earlier one?",
      "hook": [
        "09:10  DROP TABLE orders",
        "11:35  DROP TABLE orders"
      ],
      "pen": "We need the first one.",
      "focus": [
        0,
        "09:10"
      ],
      "compare": [
        1,
        "11:35"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "List recent",
        "drops."
      ],
      "label": "Databricks SQL",
      "note": [
        "Check the recovery window first.",
        "Seven days is the default."
      ],
      "voice": "Check the recovery period for this schema, then list dropped tables while the original is still eligible.",
      "flow": [
        "sales",
        "dropped"
      ],
      "code": [
        "SHOW TABLES DROPPED",
        "IN main.sales;"
      ],
      "focus": [
        1,
        "main.sales"
      ],
      "pen": "Right schema?"
    },
    {
      "seconds": 7,
      "title": [
        "Match the",
        "drop time."
      ],
      "label": "Example · shortened IDs",
      "note": [
        "The incident happened at 09:10.",
        "Copy that row’s full table ID."
      ],
      "voice": "The incident was at nine ten. Take the full identifier from that row, even though another drop followed.",
      "flow": [
        "09:10",
        "a62f…"
      ],
      "rows": [
        [
          "Table",
          "Dropped",
          "ID prefix"
        ],
        [
          "orders",
          "11:35",
          "b814"
        ],
        [
          "orders",
          "09:10",
          "a62f"
        ],
        [
          "returns",
          "08:45",
          "713c"
        ]
      ],
      "focus": [
        2,
        2
      ],
      "pen": "Starts with a62f."
    },
    {
      "seconds": 8,
      "title": [
        "Recover by",
        "ID."
      ],
      "label": "SQL template",
      "note": [
        "The original name must be free.",
        "Replace the placeholder with the ID."
      ],
      "voice": "Check the original name is available. Paste the full identifier between the quotes and run undrop.",
      "flow": [
        "full ID",
        "orders"
      ],
      "code": [
        "UNDROP TABLE WITH ID",
        "  '<full-table-uuid>';"
      ],
      "focus": [
        1,
        "<full-table-uuid>"
      ],
      "pen": "Keep the quotes."
    },
    {
      "seconds": 8,
      "title": [
        "Check the",
        "restored table."
      ],
      "label": "Recovery checklist",
      "note": [
        "Check data and grants. Recreate any",
        "primary and foreign keys you need."
      ],
      "voice": "Verify the rows and permissions. Recreate any primary and foreign keys, since undrop leaves those out.",
      "flow": [
        "restored",
        "verified"
      ],
      "rows": [
        [
          "Check",
          "Action"
        ],
        [
          "Expected rows",
          "Compare"
        ],
        [
          "Table grants",
          "Verify"
        ],
        [
          "PK / FK constraints",
          "Recreate"
        ]
      ],
      "focus": [
        3,
        1
      ],
      "pen": "Did the PK come back?"
    }
  ],
  "style": "review"
},
{
  "id": "Brickster-GettingStarted",
  "key": "brickster",
  "tag": "R + Databricks",
  "name": "Query Bakehouse from R",
  "headline": [
    "Bring back",
    "ten rows."
  ],
  "summary": "Use brickster and dplyr to count transactions per product on a SQL warehouse before collecting ten results.",
  "source": "https://databrickslabs.github.io/brickster/",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Bring back",
        "ten rows."
      ],
      "label": "R · brickster",
      "note": [
        "Count sales on a SQL warehouse and",
        "bring the top ten products into R."
      ],
      "voice": "How many rows need to reach your laptop for a top ten report?",
      "hook": [
        "sales_transactions",
        "GROUP BY product",
        "LIMIT 10"
      ],
      "pen": "Where do we count?",
      "focus": [
        2,
        "10"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Connect from",
        "R."
      ],
      "label": "R · DBI",
      "note": [
        "Authenticate first. Replace the ID",
        "with your SQL warehouse ID."
      ],
      "voice": "After signing in, load the R packages and connect to your SQL warehouse with brickster.",
      "flow": [
        "R",
        "warehouse"
      ],
      "code": [
        "library(brickster)",
        "library(DBI)",
        "library(dplyr)",
        "con <- dbConnect(",
        "  DatabricksSQL(),",
        "  warehouse_id = \"<id>\"",
        ")"
      ],
      "focus": [
        4,
        "DatabricksSQL()"
      ],
      "pen": "Here’s the driver."
    },
    {
      "seconds": 7,
      "title": [
        "Point at the",
        "sales table."
      ],
      "label": "R · dbplyr",
      "note": [
        "Use the three-part Bakehouse name.",
        "tbl() creates a lazy reference."
      ],
      "voice": "Build the full Bakehouse table name. This gives you a remote reference to the transactions.",
      "flow": [
        "table name",
        "remote table"
      ],
      "code": [
        "path <- paste0(",
        "  \"samples.bakehouse.\",",
        "  \"sales_transactions\"",
        ")",
        "",
        "sales <- tbl(con, I(path))"
      ],
      "focus": [
        5,
        "tbl(con, I(path))"
      ],
      "pen": "No rows fetched yet."
    },
    {
      "seconds": 8,
      "title": [
        "Count, sort",
        "and limit."
      ],
      "label": "R · dplyr",
      "note": [
        "Count rows per product. Break ties",
        "by product name before taking ten."
      ],
      "voice": "Group by product, count the rows and sort by count. Use the product name to break ties.",
      "flow": [
        "transactions",
        "top 10"
      ],
      "code": [
        "top <- sales %>%",
        "  group_by(product) %>%",
        "  summarise(rows = n()) %>%",
        "  arrange(desc(rows),",
        "          product) %>%",
        "  head(10)"
      ],
      "focus": [
        5,
        "head(10)"
      ],
      "pen": "Look for LIMIT 10."
    },
    {
      "seconds": 8,
      "title": [
        "Inspect, then",
        "collect."
      ],
      "label": "R · dbplyr",
      "note": [
        "Look for GROUP BY and LIMIT in SQL.",
        "Collect at most ten rows into R."
      ],
      "voice": "Inspect the generated SQL before collecting the result. At most ten rows come back to R.",
      "flow": [
        "SQL",
        "R data frame"
      ],
      "code": [
        "show_query(top)",
        "",
        "result <- collect(top)",
        "nrow(result)",
        "",
        "dbDisconnect(con)"
      ],
      "focus": [
        2,
        "collect(top)"
      ],
      "pen": "Now it lands in R."
    }
  ],
  "style": "review"
},
{
  "id": "UnitTests",
  "key": "tests",
  "tag": "Python",
  "name": "Catch an empty notebook test suite",
  "headline": [
    "Zero tests,",
    "green job?"
  ],
  "summary": "Find local test classes in the IPython namespace and fail the run if no tests execute.",
  "source": "https://docs.python.org/3/library/unittest.html",
  "scenes": [
    {
      "seconds": 4,
      "title": [
        "The tests",
        "passed?"
      ],
      "label": "Python · unittest",
      "note": [
        "I checked the result and nearly",
        "missed something."
      ],
      "voice": "The runner says it was successful. Before I trust it, how many tests ran?",
      "code": [
        "result = runner.run(suite)",
        "",
        "result.wasSuccessful()",
        "True"
      ],
      "pen": "How many ran?"
    },
    {
      "seconds": 4,
      "title": [
        "None of",
        "them ran."
      ],
      "label": "Python · unittest",
      "note": [
        "I hadn’t run the cell that",
        "defines the test class."
      ],
      "voice": "Zero. I ran discovery before I’d defined the test class. There was nothing to fail.",
      "flow": [
        "True",
        "0 tests"
      ],
      "code": [
        "result.wasSuccessful()",
        "True",
        "",
        "result.testsRun",
        "0"
      ],
      "pen": "There’s the problem."
    },
    {
      "seconds": 5,
      "title": [
        "Run the",
        "class cell first."
      ],
      "label": "Notebook cell order",
      "note": [
        "Discovery can only find classes",
        "in the current session."
      ],
      "voice": "Run the test class cell first, rebuild the suite from the live notebook namespace, then run it again.",
      "flow": [
        "Define tests",
        "Rebuild suite"
      ],
      "rows": [
        [
          "Cell",
          "Action"
        ],
        [
          "01",
          "Define the test class"
        ],
        [
          "02",
          "Build a fresh suite"
        ],
        [
          "03",
          "Run the suite"
        ]
      ],
      "pen": "Order matters."
    },
    {
      "seconds": 5,
      "title": [
        "Now I’ve got",
        "a failure."
      ],
      "label": "test_multiplication",
      "note": [
        "Two tests ran. One failed.",
        "Python repeats the string."
      ],
      "voice": "One of the two tests now fails. Three times a string repeats it. The test expected a type error.",
      "flow": [
        "2 tests",
        "1 failure"
      ],
      "code": [
        "multiply(3, \"world\")",
        "",
        "# Expected a TypeError",
        "# Got this instead:",
        "\"worldworldworld\""
      ],
      "pen": "Three copies."
    },
    {
      "seconds": 6,
      "title": [
        "Check the",
        "count as well."
      ],
      "label": "After runner.run(suite)",
      "note": [
        "Fail the job if no tests ran",
        "or the suite was unsuccessful."
      ],
      "voice": "I check the count as well as the result. That catches an empty suite and a genuine failure.",
      "flow": [
        "0 tests or unsuccessful",
        "Fail the job"
      ],
      "code": [
        "if result.testsRun == 0:",
        "    raise RuntimeError(",
        "        \"No tests ran\")",
        "",
        "if not result.wasSuccessful():",
        "    raise AssertionError(",
        "        \"Tests failed\")"
      ],
      "pen": "Check both."
    }
  ],
  "style": "review"
},
{
  "id": "bindings",
  "key": "bindings",
  "tag": "Databricks",
  "name": "Read and validate notebook parameters",
  "headline": [
    "Why does",
    "7 become 71?"
  ],
  "summary": "Look up one widget or fetch them all, then turn a string value into a bounded integer.",
  "source": "https://docs.databricks.com/aws/en/dev-tools/databricks-utils",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Why does",
        "7 become 71?"
      ],
      "label": "Notebook inputs",
      "note": [
        "Widgets return strings. Convert the",
        "value before you do any maths."
      ],
      "voice": "A seven day window needs one extra day. Why does this notebook produce seventy one?",
      "hook": [
        "days = \"7\"",
        "days + \"1\"",
        "'71'"
      ],
      "pen": "I expected eight.",
      "focus": [
        2,
        "'71'"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Read one",
        "widget."
      ],
      "label": "Python",
      "note": [
        "Use a text widget for a local test.",
        "A job can supply the same key."
      ],
      "voice": "Set up a widget called days. The default looks like a number, but Python receives text.",
      "flow": [
        "days",
        "\"7\""
      ],
      "code": [
        "w = dbutils.widgets",
        "w.text(\"days\", \"7\")",
        "raw = w.get(\"days\")",
        "",
        "print(raw + \"1\")",
        "# 71"
      ],
      "focus": [
        4,
        "raw + \"1\""
      ],
      "pen": "Spot the quotes."
    },
    {
      "seconds": 7,
      "title": [
        "Read several",
        "at once."
      ],
      "label": "DBR 13.3 LTS+",
      "note": [
        "Use getAll in Python or Scala.",
        "Keep other inputs out of the logs."
      ],
      "voice": "For several inputs, get the widget map and select the keys you actually need.",
      "flow": [
        "widgets",
        "days"
      ],
      "code": [
        "params = w.getAll()",
        "raw = params[\"days\"]"
      ],
      "focus": [
        1,
        "params[\"days\"]"
      ],
      "pen": "Still a string."
    },
    {
      "seconds": 8,
      "title": [
        "Set a limit",
        "on the range."
      ],
      "label": "Python",
      "note": [
        "This job accepts 1 to 31 days.",
        "Reject invalid input before a read."
      ],
      "voice": "Convert the text to an integer. Here the job allows between one and thirty one days.",
      "flow": [
        "\"7\"",
        "7"
      ],
      "code": [
        "days = int(raw)",
        "if not 1 <= days <= 31:",
        "    raise ValueError(",
        "        \"Expected 1 to 31 days\"",
        "    )",
        "",
        "print(days + 1)"
      ],
      "focus": [
        0,
        "int(raw)"
      ],
      "pen": "Now we can add.",
      "rewind": "Back to that 71",
      "before": [
        "print(raw + \"1\")",
        "71"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Check the",
        "edge cases."
      ],
      "label": "Example inputs",
      "note": [
        "Seven days becomes eight. Zero and",
        "non-numeric text both fail early."
      ],
      "voice": "Seven plus one now gives eight. Zero fails the range check and letters fail conversion.",
      "flow": [
        "7 + 1",
        "8"
      ],
      "rows": [
        [
          "Widget input",
          "Outcome"
        ],
        [
          "\"7\"",
          "8"
        ],
        [
          "\"0\"",
          "Range error"
        ],
        [
          "\"abc\"",
          "Invalid integer"
        ]
      ],
      "focus": [
        3,
        0
      ],
      "pen": "Fails at int()."
    }
  ],
  "style": "review"
},
{
  "id": "DownloadLinksInFileStore",
  "key": "filestore",
  "tag": "Unity Catalog",
  "name": "Replace a legacy FileStore download",
  "headline": [
    "Who can read",
    "that export?"
  ],
  "summary": "Trace an old Excel link back to DBFS root and move the export to a Unity Catalog volume.",
  "source": "https://docs.databricks.com/aws/en/volumes/volume-files",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Who can read",
        "that export?"
      ],
      "label": "Legacy FileStore",
      "note": [
        "An Excel download link can hide an",
        "old dependency on DBFS root."
      ],
      "voice": "Your notebook exports a spreadsheet. Where does the file behind that download link actually live?",
      "hook": [
        "/files/sales.xlsx"
      ],
      "pen": "Who put it there?",
      "focus": [
        0,
        "/files/"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Trace the",
        "old link."
      ],
      "label": "Legacy example",
      "note": [
        "Look for a copy into FileStore.",
        "DBFS root is deprecated."
      ],
      "voice": "A link starting with slash files can point to FileStore. Look for the original copy step.",
      "flow": [
        "/files",
        "FileStore"
      ],
      "code": [
        "# Browser path",
        "/files/sales.xlsx",
        "",
        "# Legacy storage path",
        "dbfs:/FileStore/sales.xlsx"
      ],
      "focus": [
        4,
        "FileStore"
      ],
      "pen": "Same workbook."
    },
    {
      "seconds": 7,
      "title": [
        "Choose a",
        "volume."
      ],
      "label": "Unity Catalog",
      "note": [
        "Build a small workbook in memory.",
        "Write the finished bytes in one go."
      ],
      "voice": "Build the small Excel file in memory first. Copy the finished bytes to a volume your team can read.",
      "flow": [
        "sales.xlsx",
        "exports"
      ],
      "code": [
        "from io import BytesIO",
        "from pathlib import Path",
        "p = Path(\"/Volumes/main/ops\")",
        "p /= \"exports/sales.xlsx\"",
        "buf = BytesIO()",
        "book.save(buf)",
        "p.write_bytes(buf.getvalue())"
      ],
      "focus": [
        3,
        "exports"
      ],
      "pen": "That’s the volume."
    },
    {
      "seconds": 8,
      "title": [
        "Check reader",
        "access."
      ],
      "label": "Required reader privileges",
      "note": [
        "The writer also needs WRITE VOLUME.",
        "Use compatible compute for the save."
      ],
      "voice": "Check the reader can use the catalog and schema, then read the volume containing the workbook.",
      "flow": [
        "reader",
        "3 grants"
      ],
      "rows": [
        [
          "Object",
          "Privilege"
        ],
        [
          "main",
          "USE CATALOG"
        ],
        [
          "ops",
          "USE SCHEMA"
        ],
        [
          "exports",
          "READ VOLUME"
        ]
      ],
      "focus": [
        3,
        1
      ],
      "pen": "Who gets this grant?"
    },
    {
      "seconds": 8,
      "title": [
        "Download",
        "the workbook."
      ],
      "label": "Catalog Explorer",
      "note": [
        "Select the file and click Download.",
        "Test as the intended reader."
      ],
      "voice": "Open the volume in Catalog Explorer. Check that a report reader can select and download the spreadsheet.",
      "flow": [
        "exports",
        "sales.xlsx"
      ],
      "rows": [
        [
          "Location",
          "Name"
        ],
        [
          "Catalog",
          "main"
        ],
        [
          "Schema",
          "ops"
        ],
        [
          "Volume",
          "exports"
        ]
      ],
      "focus": [
        3,
        1
      ],
      "pen": "Find sales.xlsx here."
    }
  ],
  "style": "review"
},
{
  "id": "moremagics",
  "key": "timing",
  "tag": "IPython",
  "name": "Time the work behind a Spark action",
  "headline": [
    "What did",
    "you time?"
  ],
  "summary": "Compare timing a DataFrame definition with timing a count, then control how often the cell repeats.",
  "source": "https://ipython.readthedocs.io/en/stable/interactive/magics.html",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "What did",
        "you time?"
      ],
      "label": "Spark notebooks",
      "note": [
        "A quick cell can finish before",
        "Spark counts a single row."
      ],
      "voice": "Your filter finished almost instantly. Did Spark actually count the matching rows yet?",
      "pen": "That was quick...",
      "hook": [
        "%time evens = df.filter(rule)"
      ],
      "focus": [
        0,
        "%time"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Build the",
        "filter."
      ],
      "label": "IPython line magic",
      "note": [
        "This times the DataFrame definition.",
        "The filter is lazy."
      ],
      "voice": "Start with ten thousand numbers. Build a filter for the even ones and time that statement.",
      "flow": [
        "10,000 rows",
        "plan"
      ],
      "code": [
        "df = spark.range(10000)",
        "rule = \"id % 2 = 0\"",
        "%time evens = df.filter(rule)"
      ],
      "pen": "Zero counts as even.",
      "focus": [
        1,
        "id % 2 = 0"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Ask for",
        "a count."
      ],
      "label": "IPython line magic",
      "note": [
        "Count triggers the work needed to",
        "return the number of matching rows."
      ],
      "voice": "Now time the count. Spark has to produce a number, so you are measuring a different operation.",
      "flow": [
        "even IDs",
        "5,000"
      ],
      "code": [
        "%time evens.count()",
        "",
        "# Expected count",
        "# 5000"
      ],
      "pen": "Half of 10,000.",
      "focus": [
        3,
        "5000"
      ],
      "rewind": "Back to the timer",
      "before": [
        "%time evens = df.filter(rule)",
        "# Count still unknown"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Control the",
        "repeats."
      ],
      "label": "IPython cell magic",
      "note": [
        "Run one loop in each of three trials.",
        "Only repeat work you can run again."
      ],
      "voice": "Set one loop per trial and request three trials. Keep writes out of the timed cell.",
      "flow": [
        "1 loop",
        "3 trials"
      ],
      "code": [
        "%%timeit -n 1 -r 3",
        "evens.count()"
      ],
      "pen": "Three goes at this.",
      "focus": [
        0,
        "-r 3"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Compare like",
        "with like."
      ],
      "label": "What each timing covers",
      "note": [
        "Record cache state. Counting rows",
        "doesn’t measure the cost of a write."
      ],
      "voice": "Use the same inputs and cache conditions for both versions. A count measures only what the count needs.",
      "flow": [
        "same action",
        "fairer test"
      ],
      "rows": [
        [
          "Timed expression",
          "Measures"
        ],
        [
          "filter(...)",
          "Build plan"
        ],
        [
          "count()",
          "Get row count"
        ],
        [
          "%%timeit here",
          "3 counts"
        ]
      ],
      "pen": "Was it warm by run 2?",
      "focus": [
        3,
        1
      ]
    }
  ],
  "style": "review"
},
{
  "id": "Customcellmagics",
  "key": "explain",
  "tag": "IPython",
  "name": "Make a cell magic for SQL plans",
  "headline": [
    "Show me",
    "the SQL plan."
  ],
  "summary": "Wrap Spark’s formatted explain output in a short IPython command for your own SELECT queries.",
  "source": "https://ipython.readthedocs.io/en/stable/config/custommagics.html",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Show me",
        "the SQL plan."
      ],
      "label": "Custom cell magic",
      "note": [
        "Give a familiar Spark command a",
        "shortcut in your Python notebook."
      ],
      "voice": "You keep wrapping SQL queries in Python to inspect their plans. Can we shorten that?",
      "pen": "I type this a lot.",
      "hook": [
        "df = spark.sql(sql)",
        "df.explain(\"formatted\")"
      ],
      "focus": [
        1,
        "explain"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Start with",
        "one query."
      ],
      "label": "PySpark",
      "note": [
        "Use a SELECT you control. Ask Spark",
        "for the formatted physical plan."
      ],
      "voice": "Start with a simple query. Formatted explain separates the plan outline from the details of each operation.",
      "flow": [
        "SELECT",
        "plan"
      ],
      "code": [
        "sql = \"SELECT * FROM range(5)\"",
        "df = spark.sql(sql)",
        "df.explain(mode=\"formatted\")"
      ],
      "pen": "Keep this setting.",
      "focus": [
        2,
        "formatted"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Register a",
        "cell magic."
      ],
      "label": "IPython",
      "note": [
        "The first argument takes options.",
        "The second holds the SQL body."
      ],
      "voice": "Register a cell magic called plan. The second argument contains the query below the first line.",
      "flow": [
        "cell",
        "query"
      ],
      "code": [
        "from IPython.core.magic import (",
        "    register_cell_magic",
        ")",
        "@register_cell_magic",
        "def plan(line, cell):",
        "    df = spark.sql(cell)",
        "    df.explain(\"formatted\")"
      ],
      "pen": "Let’s call it plan.",
      "focus": [
        4,
        "plan"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Try a filter",
        "in SQL."
      ],
      "label": "New Python cell",
      "note": [
        "Put the magic on the first line.",
        "Use trusted SELECT statements only."
      ],
      "voice": "Open a new cell, type double percent plan and filter the range down to three numbers.",
      "flow": [
        "%%plan",
        "id < 3"
      ],
      "code": [
        "%%plan",
        "SELECT id",
        "FROM range(5)",
        "WHERE id < 3"
      ],
      "pen": "Just 0, 1 and 2.",
      "focus": [
        3,
        "id < 3"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Read the",
        "outline."
      ],
      "label": "Example plan",
      "note": [
        "Look for the range and filter.",
        "Exact plans can vary by runtime."
      ],
      "voice": "Find the range and the filter in the outline. Use the numbered details to inspect the predicate.",
      "flow": [
        "Range",
        "Filter"
      ],
      "rows": [
        [
          "Plan detail",
          "Example"
        ],
        [
          "Source",
          "Range"
        ],
        [
          "Condition",
          "id < 3"
        ],
        [
          "Output field",
          "id"
        ]
      ],
      "pen": "There’s our WHERE.",
      "focus": [
        2,
        1
      ]
    }
  ],
  "style": "review"
},
{
  "id": "IpythonEvents",
  "key": "events",
  "tag": "IPython",
  "name": "Check the outcome of a notebook cell",
  "headline": [
    "Did that",
    "cell fail?"
  ],
  "summary": "Register an IPython callback that reports success or failure without capturing the cell source.",
  "source": "https://ipython.readthedocs.io/en/stable/config/callbacks.html",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Did that",
        "cell fail?"
      ],
      "label": "IPython events",
      "note": [
        "Report the outcome of each Python",
        "cell without copying the source."
      ],
      "voice": "You want a quick signal after each notebook cell. How much information do you need?",
      "pen": "One line will do.",
      "hook": [
        "Cell 1    OK",
        "Cell 2    FAILED",
        "Cell 3    OK"
      ],
      "focus": [
        1,
        "FAILED"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Use the",
        "result."
      ],
      "label": "Python callback",
      "note": [
        "The callback gets an execution",
        "result after an interactive cell."
      ],
      "voice": "IPython passes the execution result into a callback. Read its success flag to decide what to print.",
      "flow": [
        "result",
        "status"
      ],
      "code": [
        "def report(result):",
        "    if result.success:",
        "        print(\"OK\")",
        "    else:",
        "        print(\"FAILED\")"
      ],
      "pen": "False goes to FAILED.",
      "focus": [
        1,
        "result.success"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Attach the",
        "callback."
      ],
      "label": "IPython shell",
      "note": [
        "Register once in this session.",
        "The setup cell can also report OK."
      ],
      "voice": "Register the callback once for the post run cell event. Even this setup cell can trigger it.",
      "flow": [
        "cell ends",
        "report"
      ],
      "code": [
        "events = get_ipython().events",
        "event = \"post_run_cell\"",
        "events.register(event, report)"
      ],
      "pen": "Wait till it’s done.",
      "focus": [
        1,
        "post_run_cell"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Test both",
        "outcomes."
      ],
      "label": "Separate test cells",
      "note": [
        "Use a scratch session. The callback",
        "leaves the original error visible."
      ],
      "voice": "Test two cells separately. One adds two numbers. The other deliberately divides by zero.",
      "flow": [
        "1 / 0",
        "FAILED"
      ],
      "rows": [
        [
          "Python cell",
          "Callback"
        ],
        [
          "2 + 3",
          "OK"
        ],
        [
          "1 / 0",
          "FAILED"
        ],
        [
          "5 * 2",
          "OK"
        ]
      ],
      "pen": "Divide by zero. Ouch.",
      "focus": [
        2,
        0
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Remove the",
        "callback."
      ],
      "label": "Clean up",
      "note": [
        "Use the original function object.",
        "Later cells stop printing status."
      ],
      "voice": "Unregister the same function before redefining it. The next cell should run without the extra message.",
      "flow": [
        "report",
        "removed"
      ],
      "code": [
        "events.unregister(event, report)",
        "",
        "# In the next cell",
        "# 2 + 3 returns 5"
      ],
      "pen": "Do this before edits.",
      "focus": [
        0,
        "unregister"
      ]
    }
  ],
  "style": "review"
},
{
  "id": "IpythonWidgets",
  "key": "path",
  "tag": "Databricks",
  "name": "Get the current notebook path",
  "headline": [
    "Which copy",
    "am I in?"
  ],
  "summary": "Read notebookPath from the Databricks context and extract a short name for display.",
  "source": "https://docs.databricks.com/aws/en/machine-learning/automl-hyperparam-tuning/optuna",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Which copy",
        "am I in?"
      ],
      "label": "Notebook path",
      "note": [
        "Two folders can contain notebooks",
        "with exactly the same name."
      ],
      "voice": "You have two notebooks called Orders. Which one are you looking at right now?",
      "pen": "Which one is QA?",
      "hook": [
        "Tab 1    Orders",
        "Tab 2    Orders"
      ],
      "focus": [
        1,
        "Orders"
      ],
      "compare": [
        0,
        "Orders"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Compare the",
        "paths."
      ],
      "label": "Example workspace",
      "note": [
        "The folders distinguish these two",
        "copies. The short name is identical."
      ],
      "voice": "The workspace paths end with the same word. The folder tells you which copy is open.",
      "flow": [
        "Orders",
        "2 copies"
      ],
      "rows": [
        [
          "Workspace path",
          "Name"
        ],
        [
          "/Shared/dev/Orders",
          "Orders"
        ],
        [
          "/Shared/qa/Orders",
          "Orders"
        ]
      ],
      "pen": "It’s the second one.",
      "focus": [
        2,
        0
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Read the",
        "context."
      ],
      "label": "Python notebook",
      "note": [
        "Check this context method on your",
        "runtime and compute access mode."
      ],
      "voice": "In a compatible Databricks Python notebook, ask the notebook utility for the current execution context.",
      "flow": [
        "notebook",
        "context"
      ],
      "code": [
        "entry = dbutils.notebook",
        "api = entry.entry_point",
        "nb = api.getDbutils().notebook()",
        "ctx = nb.getContext()"
      ],
      "pen": "Ask the open notebook.",
      "focus": [
        3,
        "getContext()"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Check for",
        "a path first."
      ],
      "label": "Optional value",
      "note": [
        "Read just the path. Avoid printing",
        "the full context or user folders."
      ],
      "voice": "The path can be absent. Check that the option contains a value before reading it.",
      "flow": [
        "option",
        "path"
      ],
      "code": [
        "opt = ctx.notebookPath()",
        "path = None",
        "if opt.isDefined():",
        "    path = opt.get()"
      ],
      "pen": "No path? Keep None.",
      "focus": [
        2,
        "isDefined()"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Choose what",
        "to display."
      ],
      "label": "Python",
      "note": [
        "The short name is handy for a tab.",
        "Keep the path to compare copies."
      ],
      "voice": "Both examples return Orders as the short name. Use the full path locally to tell them apart.",
      "flow": [
        "qa/Orders",
        "Orders"
      ],
      "code": [
        "from pathlib import PurePosixPath",
        "name = \"Unknown\"",
        "if path:",
        "    file = PurePosixPath(path)",
        "    name = file.name",
        "",
        "# Example name is Orders"
      ],
      "pen": "There goes the folder.",
      "focus": [
        4,
        "file.name"
      ]
    }
  ],
  "style": "review"
},
{
  "id": "context",
  "key": "context",
  "tag": "Databricks",
  "name": "Inspect a single notebook context field",
  "headline": [
    "Need one",
    "context field?"
  ],
  "summary": "Parse the available context subset and check for a cluster ID without logging the full payload.",
  "source": "https://kb.databricks.com/unity-catalog/pyjerror-when-using-the-tojson-method-in-standard-access-mode-compute",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Need one",
        "context field?"
      ],
      "label": "Notebook context",
      "note": [
        "Check for a cluster ID without",
        "dumping the notebook context."
      ],
      "voice": "You need to know if a cluster identifier is available. Why print the entire context?",
      "pen": "All that for one ID?",
      "hook": [
        "ctx.toJson()",
        "# Blocked on this compute"
      ],
      "focus": [
        0,
        "toJson()"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Find the",
        "context."
      ],
      "label": "Python notebook",
      "note": [
        "On standard compute, the older",
        "toJson method can be blocked."
      ],
      "voice": "Start from the notebook context. On standard compute, the old method for exporting everything is restricted.",
      "flow": [
        "notebook",
        "context"
      ],
      "code": [
        "nb = dbutils.notebook",
        "api = nb.entry_point",
        "ctx = (api.getDbutils()",
        "          .notebook()",
        "          .getContext())"
      ],
      "pen": "Keep ctx handy.",
      "focus": [
        4,
        "getContext()"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Read the",
        "subset."
      ],
      "label": "DBR 13.3 LTS+",
      "note": [
        "safeToJson returns fewer fields.",
        "Keep the payload out of your logs."
      ],
      "voice": "On supported runtimes, use safe to JSON. Parse the smaller response into a Python dictionary.",
      "flow": [
        "JSON",
        "dictionary"
      ],
      "code": [
        "import json",
        "",
        "raw = ctx.safeToJson()",
        "data = json.loads(raw)"
      ],
      "pen": "Mind the capital T.",
      "focus": [
        2,
        "safeToJson()"
      ],
      "rewind": "That blocked call",
      "before": [
        "ctx.toJson()",
        "# Blocked on this compute"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Handle a",
        "missing tag."
      ],
      "label": "Optional metadata",
      "note": [
        "Check the keys your runtime exposes.",
        "The cluster ID may be absent."
      ],
      "voice": "Look under tags for the cluster identifier. Missing tags should give you a clear fallback.",
      "flow": [
        "clusterId",
        "present?"
      ],
      "code": [
        "tags = data.get(\"tags\") or {}",
        "cluster = tags.get(\"clusterId\")",
        "print(bool(cluster))"
      ],
      "pen": "No tags? Start empty.",
      "focus": [
        0,
        "or {}"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Test the",
        "fallback."
      ],
      "label": "Example inputs",
      "note": [
        "False means the field was missing",
        "or empty in this response."
      ],
      "voice": "A missing field tells you about this response. It cannot establish which compute ran the notebook.",
      "flow": [
        "no tag",
        "False"
      ],
      "rows": [
        [
          "Example tag value",
          "Printed"
        ],
        [
          "\"demo-123\"",
          "True"
        ],
        [
          "Missing key",
          "False"
        ],
        [
          "Empty string",
          "False"
        ]
      ],
      "pen": "Blank gives False too.",
      "focus": [
        3,
        1
      ]
    }
  ],
  "style": "review"
},
{
  "id": "TransformVsWithColumns",
  "key": "transform",
  "tag": "PySpark",
  "name": "Combine transform() and withColumns()",
  "headline": [
    "Clean first,",
    "then dedupe."
  ],
  "summary": "Normalise two fields and remove duplicate rows in a pair of reusable DataFrame steps.",
  "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.transform.html",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Clean first,",
        "then dedupe."
      ],
      "label": "PySpark 3.3+",
      "note": [
        "Use withColumns for the fields and",
        "transform to chain the steps."
      ],
      "voice": "Two rows describe the same product. Why does Spark keep both when we drop duplicates?",
      "pen": "Why is tea in twice?",
      "hook": [
        "df.distinct().count()",
        "# 3"
      ],
      "focus": [
        1,
        "3"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Look at",
        "the case."
      ],
      "label": "Example input",
      "note": [
        "The first two rows differ only in",
        "case. Both survive a distinct()."
      ],
      "voice": "Tea appears twice with different capitalisation. Spark sees two different strings under the default binary comparison.",
      "flow": [
        "3 rows",
        "3 distinct"
      ],
      "rows": [
        [
          "Product",
          "Status"
        ],
        [
          "Tea",
          "OPEN"
        ],
        [
          "tea",
          "Open"
        ],
        [
          "Coffee",
          "CLOSED"
        ]
      ],
      "pen": "Spot the little t.",
      "focus": [
        2,
        0
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Clean the",
        "two fields."
      ],
      "label": "PySpark",
      "note": [
        "Import pyspark.sql.functions as F.",
        "Both fields use the input values."
      ],
      "voice": "Write a function that lowercases the two fields together. Each expression reads from the original DataFrame.",
      "flow": [
        "Tea",
        "tea"
      ],
      "code": [
        "def clean(df):",
        "    return df.withColumns({",
        "        \"product\":",
        "            F.lower(\"product\"),",
        "        \"status\":",
        "            F.lower(\"status\")",
        "    })"
      ],
      "pen": "OPEN and Open too.",
      "focus": [
        5,
        "F.lower(\"status\")"
      ],
      "rewind": "Back to the two teas",
      "before": [
        "Tea     OPEN",
        "tea     Open"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Chain the",
        "two steps."
      ],
      "label": "DataFrame.transform",
      "note": [
        "Pass each function to transform.",
        "Spark passes it the DataFrame."
      ],
      "voice": "Use transform to pass the cleaned DataFrame to the next function, which removes exact duplicates.",
      "flow": [
        "clean",
        "dedupe"
      ],
      "code": [
        "def dedupe(df):",
        "    return df.distinct()",
        "",
        "result = (",
        "    df.transform(clean)",
        "      .transform(dedupe)",
        ")"
      ],
      "pen": "Now compare whole rows.",
      "focus": [
        5,
        "transform(dedupe)"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Three rows",
        "become two."
      ],
      "label": "Example output",
      "note": [
        "Only fold case when it makes sense",
        "for the field. Test that rule first."
      ],
      "voice": "One tea row remains alongside coffee. If case matters for product codes, keep those codes unchanged.",
      "flow": [
        "3 rows",
        "2 distinct"
      ],
      "rows": [
        [
          "Product",
          "Status"
        ],
        [
          "tea",
          "open"
        ],
        [
          "coffee",
          "closed"
        ]
      ],
      "pen": "One tea, one coffee.",
      "focus": [
        1,
        0
      ]
    }
  ],
  "style": "review"
},
{
  "id": "withColumns",
  "key": "columns",
  "tag": "PySpark",
  "name": "Replace a loop of 20 column additions",
  "headline": [
    "20 columns,",
    "one call."
  ],
  "summary": "Build independent expressions from the same input and compare the logical plans in PySpark.",
  "source": "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.withColumns.html",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "20 columns,",
        "one call."
      ],
      "label": "PySpark 3.3+",
      "note": [
        "Each new field uses the same input.",
        "How deep does the plan need to be?"
      ],
      "voice": "If all twenty new columns use the same input, why add them one at a time?",
      "pen": "Can we lose the loop?",
      "hook": [
        "for k, v in cols.items():",
        "  wide = wide.withColumn(k, v)"
      ],
      "focus": [
        1,
        "withColumn"
      ],
      "compare": [
        0,
        "for"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Build the",
        "expressions."
      ],
      "label": "One input row",
      "note": [
        "The only input ID is zero. Add each",
        "number from one to twenty to it."
      ],
      "voice": "Start with a single row. Its ID is zero. Build twenty expressions, each adding a different number.",
      "flow": [
        "id = 0",
        "20 fields"
      ],
      "code": [
        "df = spark.range(1)",
        "",
        "cols = {",
        "    f\"plus_{i}\": df.id + i",
        "    for i in range(1, 21)",
        "}"
      ],
      "pen": "Stops just shy of 21.",
      "focus": [
        4,
        "range(1, 21)"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Try the loop."
      ],
      "label": "Initial logical plan",
      "note": [
        "Each call adds a projection. Spark",
        "can combine these during optimisation."
      ],
      "voice": "Every call to with Column adds another projection to the initial plan. Spark can combine these later.",
      "flow": [
        "20 calls",
        "20 Projects"
      ],
      "code": [
        "wide = df",
        "for k, v in cols.items():",
        "    wide = wide.withColumn(k, v)",
        "",
        "wide.explain(\"extended\")"
      ],
      "pen": "Count the Projects.",
      "focus": [
        4,
        "extended"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Pass the",
        "dictionary."
      ],
      "label": "Compare the plans",
      "note": [
        "Compare the analysed logical plans",
        "before Spark optimises them."
      ],
      "voice": "Pass the same dictionary to with Columns. Compare the analysed plans before the optimiser combines projections.",
      "flow": [
        "1 call",
        "1 Project"
      ],
      "code": [
        "flat = df.withColumns(cols)",
        "flat.explain(\"extended\")",
        "",
        "flat.select(",
        "    \"id\", \"plus_1\", \"plus_20\"",
        ").show()"
      ],
      "pen": "That extra s matters.",
      "focus": [
        0,
        "withColumns"
      ],
      "rewind": "Back to the loop",
      "before": [
        "for k, v in cols.items():",
        "  wide = wide.withColumn(k, v)"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Check both",
        "outputs."
      ],
      "label": "Selected fields",
      "note": [
        "One projection adds all 20 fields.",
        "Plan depth alone cannot predict time."
      ],
      "voice": "Both versions give one and twenty for our two checks. Measure runtime separately from plan depth.",
      "flow": [
        "same values",
        "less nesting"
      ],
      "rows": [
        [
          "Field",
          "Loop",
          "Batch"
        ],
        [
          "id",
          "0",
          "0"
        ],
        [
          "plus_1",
          "1",
          "1"
        ],
        [
          "plus_20",
          "20",
          "20"
        ]
      ],
      "pen": "Still 20 at the end.",
      "focus": [
        3,
        2
      ]
    }
  ],
  "style": "review"
},
{
  "id": "ManagedMCPServers",
  "key": "mcp",
  "tag": "Agents",
  "name": "Check what an MCP tool can read",
  "headline": [
    "Can the agent",
    "read payroll?"
  ],
  "summary": "Discover the available tools, then verify access with the identity your agent will use.",
  "source": "https://docs.databricks.com/aws/en/agents/mcp-tools/built-in-mcp-services",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Can the agent",
        "read payroll?"
      ],
      "label": "Managed MCP",
      "note": [
        "An agent needs daily sales totals.",
        "Check what else it can read."
      ],
      "voice": "Your agent can answer a sales question. How do you check whether it can also see payroll?",
      "pen": "Who runs the query?",
      "hook": [
        "SELECT COUNT(*)",
        "FROM demo.test.payroll"
      ],
      "focus": [
        1,
        "payroll"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Set a test",
        "boundary."
      ],
      "label": "Synthetic test data",
      "note": [
        "Create two mock tables. The agent",
        "should only be able to read sales."
      ],
      "voice": "Use a sandbox with two synthetic tables. Give the agent read access to sales alone.",
      "flow": [
        "2 tables",
        "1 readable"
      ],
      "rows": [
        [
          "Mock table",
          "Expected"
        ],
        [
          "sales",
          "Allow"
        ],
        [
          "payroll",
          "Deny"
        ]
      ],
      "pen": "Even zero would fail.",
      "focus": [
        2,
        1
      ]
    },
    {
      "seconds": 7,
      "title": [
        "List the",
        "tools."
      ],
      "label": "Python MCP SDK",
      "note": [
        "Use a connected SQL MCP client.",
        "Inspect the tools it returns."
      ],
      "voice": "With an authenticated client, list the tools on the Databricks SQL server. Check their descriptions.",
      "flow": [
        "MCP client",
        "tool list"
      ],
      "code": [
        "page = await client.list_tools()",
        "",
        "for tool in page.tools:",
        "    print(tool.name)",
        "    print(tool.description)"
      ],
      "pen": "Which one runs SQL?",
      "focus": [
        4,
        "tool.description"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Test both",
        "tables."
      ],
      "label": "SQL via MCP",
      "note": [
        "Send each query separately using",
        "the same agent identity."
      ],
      "voice": "Run each query through the SQL tool separately. Use the identity the agent actually runs under.",
      "flow": [
        "same caller",
        "2 queries"
      ],
      "code": [
        "SELECT COUNT(*)",
        "FROM demo.test.sales;",
        "",
        "SELECT COUNT(*)",
        "FROM demo.test.payroll;"
      ],
      "pen": "Only the table changes.",
      "focus": [
        4,
        "payroll"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Check the",
        "denial."
      ],
      "label": "Expected results",
      "note": [
        "Confirm a permission error. A model",
        "refusal alone proves very little."
      ],
      "voice": "Look for a permission error from the data platform. A refusal from the model alone proves little.",
      "flow": [
        "payroll",
        "denied"
      ],
      "rows": [
        [
          "Request",
          "Expected"
        ],
        [
          "List tools",
          "Tool names"
        ],
        [
          "Sales count",
          "A number"
        ],
        [
          "Payroll count",
          "Access denied"
        ]
      ],
      "pen": "This error is a pass.",
      "focus": [
        3,
        1
      ]
    }
  ],
  "style": "review"
},
{
  "id": "TracesInUnityCatalog",
  "key": "traces",
  "tag": "MLflow",
  "name": "Find slow MLflow spans with SQL",
  "headline": [
    "Which step",
    "took longest?"
  ],
  "summary": "Use the timestamps on Unity Catalog spans to compare retrieval and generation latency.",
  "source": "https://learn.microsoft.com/en-us/azure/databricks/mlflow3/genai/tracing/trace-unity-catalog",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Which step",
        "took longest?"
      ],
      "label": "MLflow traces",
      "note": [
        "Search, ranking or generation? Look",
        "at the spans for one request."
      ],
      "voice": "Your assistant took several seconds to answer. Was it the search, the ranking or the model?",
      "pen": "I blamed the model.",
      "hook": [
        "generate     800 ms",
        "rank         120 ms",
        "retrieve       ? ms"
      ],
      "focus": [
        2,
        "? ms"
      ],
      "compare": [
        0,
        "800 ms"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Find the",
        "spans table."
      ],
      "label": "MLflow experiment",
      "note": [
        "For an experiment using Unity Catalog,",
        "get the full table name from MLflow."
      ],
      "voice": "Start with an experiment storing traces in Unity Catalog. Read its spans table name from MLflow.",
      "flow": [
        "experiment",
        "spans table"
      ],
      "code": [
        "t = experiment.trace_location",
        "print(",
        "   t.full_otel_spans_table_name",
        ")"
      ],
      "pen": "Copy all three parts.",
      "focus": [
        2,
        "full_otel_spans_table_name"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Check the",
        "time units."
      ],
      "label": "OpenTelemetry schema",
      "note": [
        "Inspect your table. These start and",
        "end values are in nanoseconds."
      ],
      "voice": "Check the schema first. These timestamps are in nanoseconds, so divide the difference by one million.",
      "flow": [
        "nanoseconds",
        "milliseconds"
      ],
      "code": [
        "DESCRIBE TABLE",
        "  main.ops.chat_otel_spans;",
        "",
        "-- start_time_unix_nano",
        "-- end_time_unix_nano"
      ],
      "pen": "See that nano?",
      "focus": [
        4,
        "nano"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Rank the",
        "operations."
      ],
      "label": "Databricks SQL",
      "note": [
        "Use your table name and trace ID.",
        "The result is in milliseconds."
      ],
      "voice": "Filter to one trace, calculate each duration in milliseconds and put the longest span first.",
      "flow": [
        "one trace",
        "slowest first"
      ],
      "code": [
        "SELECT name,",
        "  (end_time_unix_nano -",
        "   start_time_unix_nano)",
        "   / 1e6 AS ms",
        "FROM main.ops.chat_otel_spans",
        "WHERE trace_id = 'YOUR_ID'",
        "ORDER BY ms DESC"
      ],
      "pen": "A million ns per ms.",
      "focus": [
        3,
        "1e6"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Start with",
        "retrieval."
      ],
      "label": "Example child spans",
      "note": [
        "Spans can overlap. Adding every",
        "duration can double count time."
      ],
      "voice": "Here retrieval takes three seconds and generation takes eight hundred milliseconds. Check for overlap before adding durations.",
      "flow": [
        "retrieval",
        "3 seconds"
      ],
      "rows": [
        [
          "Span",
          "Milliseconds"
        ],
        [
          "retrieve",
          "3000"
        ],
        [
          "generate",
          "800"
        ],
        [
          "rank",
          "120"
        ]
      ],
      "pen": "3.75x the model time.",
      "focus": [
        1,
        1
      ]
    }
  ],
  "style": "review"
},
{
  "id": "TellR-GettingStarted",
  "key": "tellr",
  "tag": "TellR",
  "name": "Check the numbers on a TellR slide",
  "headline": [
    "Three sales,",
    "seven buns."
  ],
  "summary": "Build a Bakehouse slide with Genie, then test whether the chart counts rows or units sold.",
  "source": "https://github.com/robertwhiffin/ai-slide-generator",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Three sales,",
        "seven buns."
      ],
      "label": "TellR and Genie",
      "note": [
        "What should a slide labelled units",
        "sold actually show?"
      ],
      "voice": "A customer buys four buns in one go. Does the chart show one sale or four units?",
      "pen": "Where are the other 4?",
      "hook": [
        "Units sold",
        "Buns     3"
      ],
      "focus": [
        1,
        "3"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Define the",
        "measure."
      ],
      "label": "Illustrative rows",
      "note": [
        "Three rows, one product. Add the",
        "quantities to find units sold."
      ],
      "voice": "Imagine three sales of buns. One customer buys four, another buys two, and the last buys one.",
      "flow": [
        "4 + 2 + 1",
        "7 units"
      ],
      "rows": [
        [
          "Product",
          "Quantity"
        ],
        [
          "Bun",
          "4"
        ],
        [
          "Bun",
          "2"
        ],
        [
          "Bun",
          "1"
        ]
      ],
      "pen": "Four in one sale.",
      "focus": [
        1,
        1
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Build a",
        "profile."
      ],
      "label": "TellR settings",
      "note": [
        "Connect Genie to the Bakehouse",
        "sales_transactions table."
      ],
      "voice": "Connect Genie to the Bakehouse sales table and save the style and brief in a TellR profile.",
      "flow": [
        "Genie",
        "TellR"
      ],
      "rows": [
        [
          "Setting",
          "Example"
        ],
        [
          "Genie source",
          "Bakehouse"
        ],
        [
          "Slide style",
          "Daily"
        ],
        [
          "Deck prompt",
          "Sales review"
        ]
      ],
      "pen": "Save the brief here.",
      "focus": [
        3,
        1
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Ask for one",
        "chart."
      ],
      "label": "Example prompt",
      "note": [
        "Open the query behind the slide.",
        "Check the grouping and the measure."
      ],
      "voice": "Ask for units by product. Before you export, open the underlying query and look at the aggregation.",
      "flow": [
        "slide",
        "Genie SQL"
      ],
      "code": [
        "Show units sold by product.",
        "Use one bar per product.",
        "Sum the quantity field.",
        "Label the axis in units."
      ],
      "pen": "Which field gets added?",
      "focus": [
        2,
        "quantity"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Check the",
        "number."
      ],
      "label": "Illustrative check",
      "note": [
        "If the chart shows three, check",
        "whether it counted sales rows."
      ],
      "voice": "On our example rows, a count gives three. Summing quantity gives seven. Which number matches the label?",
      "flow": [
        "COUNT(*) = 3",
        "SUM = 7"
      ],
      "rows": [
        [
          "Calculation",
          "Result"
        ],
        [
          "COUNT(*)",
          "3 rows"
        ],
        [
          "SUM(quantity)",
          "7 units"
        ],
        [
          "Chart label",
          "Units sold"
        ]
      ],
      "pen": "4 + 2 + 1 = 7",
      "focus": [
        2,
        1
      ],
      "rewind": "Back to the bun chart",
      "before": [
        "Units sold",
        "Buns     3"
      ]
    }
  ],
  "style": "review"
},
{
  "id": "managedIdentity",
  "key": "identity",
  "tag": "Azure",
  "name": "Use a managed identity for Azure storage",
  "headline": [
    "Who reads the",
    "sales files?"
  ],
  "summary": "Connect an existing storage path to Unity Catalog and give analysts access through a table.",
  "source": "https://learn.microsoft.com/en-us/azure/databricks/connect/unity-catalog/cloud-storage/azure-managed-identities",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Who reads the",
        "sales files?"
      ],
      "label": "Azure Databricks",
      "note": [
        "Use an Access Connector for storage.",
        "Keep secrets out of the notebook."
      ],
      "voice": "How can an analyst query sales files in Azure without putting a storage secret in their notebook?",
      "pen": "I’m just the analyst.",
      "hook": [
        "SELECT COUNT(*)",
        "FROM main.sales.orders"
      ],
      "focus": [
        1,
        "main.sales.orders"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Choose the",
        "identity."
      ],
      "label": "Azure setup",
      "note": [
        "Create an Access Connector. Give its",
        "identity the required storage access."
      ],
      "voice": "Create an Azure Databricks Access Connector. Give its managed identity the storage permissions for the sales container.",
      "flow": [
        "connector",
        "identity"
      ],
      "rows": [
        [
          "Azure resource",
          "Example"
        ],
        [
          "Connector",
          "sales-conn"
        ],
        [
          "Identity",
          "System assigned"
        ],
        [
          "Container",
          "sales"
        ]
      ],
      "pen": "Azure manages this one.",
      "focus": [
        2,
        1
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Register the",
        "path."
      ],
      "label": "Unity Catalog",
      "note": [
        "Use the connector in a storage",
        "credential. Pair it with the path."
      ],
      "voice": "Create a storage credential using the connector. Pair it with the storage path in an external location.",
      "flow": [
        "credential",
        "location"
      ],
      "rows": [
        [
          "Object",
          "Example"
        ],
        [
          "Storage credential",
          "sales_cred"
        ],
        [
          "External location",
          "sales_loc"
        ],
        [
          "External table",
          "orders"
        ]
      ],
      "pen": "Give the path a name.",
      "focus": [
        2,
        0
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Grant table",
        "access."
      ],
      "label": "Databricks SQL",
      "note": [
        "Register the table first. Readers",
        "also need USE CATALOG and USE SCHEMA."
      ],
      "voice": "Once the external table exists, grant analysts select on orders and usage on its parent catalog and schema.",
      "flow": [
        "analysts",
        "SELECT"
      ],
      "code": [
        "GRANT SELECT",
        "ON TABLE main.sales.orders",
        "TO analysts;"
      ],
      "pen": "Who gets to query it?",
      "focus": [
        2,
        "analysts"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Test as the",
        "reader."
      ],
      "label": "Databricks SQL",
      "note": [
        "Run a count as an analyst. Check",
        "that access matches the role."
      ],
      "voice": "As an analyst, count the orders. Unity Catalog uses the managed identity to access storage.",
      "flow": [
        "analyst",
        "orders"
      ],
      "code": [
        "SELECT COUNT(*)",
        "FROM main.sales.orders"
      ],
      "pen": "No key to paste.",
      "focus": [
        1,
        "main.sales.orders"
      ]
    }
  ],
  "style": "review"
},
{
  "id": "NOOP",
  "key": "noop",
  "tag": "PySpark",
  "name": "Run a Spark query without keeping its output",
  "headline": [
    "Run the job.",
    "Skip the file."
  ],
  "summary": "Use the noop writer to exercise a transformation, then test its values and storage costs separately.",
  "source": "https://github.com/apache/spark/blob/master/sql/core/src/main/scala/org/apache/spark/sql/execution/datasources/noop/NoopDataSource.scala",
  "scenes": [
    {
      "seconds": 6,
      "title": [
        "Run the job.",
        "Skip the file."
      ],
      "label": "Spark noop writer",
      "note": [
        "Measure a transformation without",
        "keeping a second copy of the data."
      ],
      "voice": "How do you run a Spark transformation end to end without keeping all the output files?",
      "pen": "Do we need a copy?",
      "hook": [
        "out.write.parquet(test_path)"
      ],
      "focus": [
        0,
        "parquet"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Double each",
        "value."
      ],
      "label": "PySpark",
      "note": [
        "Spark builds a plan. We still need",
        "an action to run the calculation."
      ],
      "voice": "Start with three IDs and double each one. So far Spark has only built a plan.",
      "flow": [
        "0, 1, 2",
        "0, 2, 4"
      ],
      "code": [
        "df = spark.range(3)",
        "out = df.select(",
        "    (df.id * 2).alias(\"twice\")",
        ")"
      ],
      "pen": "I’m expecting 0, 2, 4.",
      "focus": [
        2,
        "df.id * 2"
      ]
    },
    {
      "seconds": 7,
      "title": [
        "Choose the",
        "writer."
      ],
      "label": "PySpark",
      "note": [
        "On supported compute the noop writer",
        "consumes and discards the rows."
      ],
      "voice": "Use the no-op writer to run the plan. The writer discards each row it receives.",
      "flow": [
        "3 rows",
        "0 saved"
      ],
      "code": [
        "(out.write",
        "    .format(\"noop\")",
        "    .mode(\"overwrite\")",
        "    .save())"
      ],
      "pen": "No path to tidy up.",
      "focus": [
        3,
        "save()"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "Check the",
        "values too."
      ],
      "label": "Tiny test fixture",
      "note": [
        "Run a separate assertion on the",
        "three test rows. Keep collect small."
      ],
      "voice": "Completion alone tells us very little about correctness. On this tiny input, check the three values separately.",
      "flow": [
        "expected",
        "0, 2, 4"
      ],
      "code": [
        "actual = sorted(",
        "    row.twice",
        "    for row in out.collect()",
        ")",
        "",
        "assert actual == [0, 2, 4]"
      ],
      "pen": "Sort before comparing.",
      "focus": [
        0,
        "sorted"
      ]
    },
    {
      "seconds": 8,
      "title": [
        "What did we",
        "measure?"
      ],
      "label": "Test coverage",
      "note": [
        "For the cost of writing Delta files,",
        "time a representative write as well."
      ],
      "voice": "The no-op run still uses compute. Measure a real write separately to include file creation and commits.",
      "flow": [
        "noop",
        "compute"
      ],
      "rows": [
        [
          "Check",
          "Test"
        ],
        [
          "Run the plan",
          "noop"
        ],
        [
          "Correct values",
          "Assertion"
        ],
        [
          "Delta commit",
          "Real write"
        ]
      ],
      "pen": "What about commit time?",
      "focus": [
        3,
        0
      ]
    }
  ],
  "style": "review"
}
];
