// Each scene is a carousel page and a timed shot. Keep the spoken text separate
// from the on-screen copy so the silent render works with any narrator.
window.DD_STORIES = [
  {
    id:'withColumnsRenamed', key:'rename', tag:'PySpark', name:'Rename columns in one call',
    headline:['Rename columns','in one call.'],
    summary:'Pass a dictionary to withColumnsRenamed() to turn messy field names into a clean schema.',
    source:'https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.withColumnsRenamed.html',
    scenes:[
      {seconds:6, title:['Rename columns','in one call.'], label:'PySpark 3.4+',
        note:['Replace a loop of renames with one','dictionary and one DataFrame method.'],
        voice:'Your supplier sends three awkward column names. How many rename calls do you need?'},
      {seconds:7, title:['Start with the','source names.'], flow:['3 names', '3 projections'], label:'Input schema',
        rows:[['Field','Example'],['CustID','184'],['trnxAmt','72.50'],['pmtStatus','paid']],
        note:['A loop adds a projection for each rename','to the initial logical plan.'],
        voice:'You could loop over the columns. But each rename adds another projection to the initial logical plan.'},
      {seconds:7, title:['Map old names','to new ones.'], flow:['trnxAmt', 'amount'], label:'Python dictionary',
        code:['names = {','  "CustID": "customer_id",','  "trnxAmt": "amount",','  "pmtStatus": "status"','}'],
        note:['Put the existing name on the left and','the name you want on the right.'],
        voice:'Build one dictionary instead. Put each source name on the left and its new name on the right.'},
      {seconds:8, title:['Apply the whole','dictionary.'], flow:['df', 'clean'], label:'PySpark',
        code:['clean = df.withColumnsRenamed(','    names',')','','print(clean.columns)'],
        note:['Look for the extra s in Columns. The call','returns a new DataFrame.'],
        voice:'Pass that dictionary to with Columns Renamed. Listen for the extra S in columns. The result is a new DataFrame.'},
      {seconds:8, title:['Check the','result.'], flow:['pmtStatus', 'status'], label:'Output schema',
        rows:[['Field','Example'],['customer_id','184'],['amount','72.50'],['status','paid']],
        note:['Spark ignores missing source names.','Check the schema if a field is required.'],
        voice:'Same values, three readable names. Spark ignores missing source names, so check the schema if those fields are required.'}
    ]
  },
  {
    id:'windowfunctions', key:'window', tag:'Databricks SQL', name:'Reuse a named SQL window',
    headline:['One window,','two calculations.'],
    summary:'Define a partition once, then reuse it for both the total and the average without losing a row.',
    source:'https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-named-window',
    scenes:[
      {seconds:6,title:['One window,','two calculations.'],label:'Named windows',
        note:['Show each sale alongside the total and','average for its product.'],
        voice:'How do you add a total and an average to every sale, without grouping away the individual rows?'},
      {seconds:7,title:['Keep each sale','in view.'],flow:['3 sales', '2 products'], label:'Input · sales',
        rows:[['Product','Amount'],['Tea','10'],['Tea','30'],['Coffee','12']],
        note:['Two sales of tea belong together.','Coffee has its own partition.'],
        voice:'Ten and thirty are tea sales. Twelve is a coffee sale. We want separate figures for each product.'},
      {seconds:7,title:['Give the window','a name.'],flow:['w', 'per product'], label:'Window definition',
        code:['WINDOW w AS (','  PARTITION BY product',')'],
        note:['With no ordering or frame, the aggregate','sees the whole product partition.'],
        voice:'Name the window W. Partition by product. Without an ordering or frame, we get the whole partition.'},
      {seconds:8,title:['Reference it','twice.'],flow:['OVER w', 'SUM + AVG'], label:'Databricks SQL',
        code:['SELECT product, amount,','  SUM(amount) OVER w AS total,','  AVG(amount) OVER w AS avg','FROM sales','WINDOW w AS (','  PARTITION BY product',');'],
        note:['Both expressions use OVER w. Change','the partition in one place.'],
        voice:'Use over W for both sum and average. Define W after the table name and both calculations share it.'},
      {seconds:8,title:['Read across','each row.'],flow:['10 + 30', '40 total'], label:'Query result',
        rows:[['Product','Amount','Total','Avg'],['Tea','10','40','20'],['Tea','30','40','20'],['Coffee','12','12','12']],
        note:['Both tea rows show 40 and 20. The','three original sales are still visible.'],
        voice:'The tea sales total forty and average twenty. Coffee stays at twelve. We still have all three rows.'}
    ]
  },
  {
    id:'userMetdataData',key:'history',tag:'Delta Lake',name:'Trace a Delta write',
    headline:['Which run wrote','this version?'],
    summary:'Attach a run ID to a Delta commit and find it later with DESCRIBE HISTORY.',
    source:'https://learn.microsoft.com/en-us/azure/databricks/tables/operations/custom-metadata',
    scenes:[
      {seconds:6,title:['Which run wrote','this version?'],label:'Commit metadata',
        note:['Put a run ID on the commit so you can','trace a write from table history.'],
        voice:'A row looks wrong. You know the table version, but which pipeline run wrote it?'},
      {seconds:7,title:['Add a label to','the write.'],flow:['run_id', 'orders-42'], label:'PySpark',
        code:['run_id = "orders-42"','','writer = (df.write','  .format("delta")','  .mode("append"))'],
        note:['Use the ID from your pipeline. Here the','example run is orders-42.'],
        voice:'Take the run ID from your pipeline. We’ll call ours orders forty-two. Start an append to a Delta table.'},
      {seconds:7,title:['Store it on','the commit.'],flow:['orders-42', 'commit'], label:'DataFrameWriter',
        code:['(writer','  .option("userMetadata",','          run_id)','  .saveAsTable("orders"))'],
        note:['This option applies to this write. It also','works on serverless compute.'],
        voice:'Set the user metadata option to the run ID, then save the table. The label goes on this specific commit.'},
      {seconds:8,title:['Look up the','table history.'],flow:['orders', 'history'], label:'Databricks SQL',
        code:['DESCRIBE HISTORY orders;'],
        note:['Look for version, operation and','userMetadata in the result.'],
        voice:'Run describe history on orders. The newest commits come first. Look for the version, the operation and the user metadata column.'},
      {seconds:8,title:['Match version','to run ID.'],flow:['version 18', 'orders-42'], label:'Example history',
        rows:[['Version','Operation','userMetadata'],['18','WRITE','orders-42'],['17','WRITE','orders-41'],['16','WRITE','orders-40']],
        note:['Version 18 came from orders-42. No','extra column in the orders table.'],
        voice:'There it is. Version eighteen came from orders forty-two. We can trace the write without adding a column to the orders table.'}
    ]
  }
];
