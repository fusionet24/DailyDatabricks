# Configure serverless job tasks from pyproject.toml

`WHEN NOT MATCHED THEN INSERT` | Beta | October 2026

## LinkedIn

Your dependencies are in pyproject.toml. Your serverless job has its own list. They drift.

Serverless job tasks can now read the project file. Set project_environment to the path of pyproject.toml, and the task takes its dependencies and its serverless environment version from there. It works in the Jobs UI, the Jobs API, and bundles.

The detail that matters is uv.lock. If a job installs only the dependencies and the lock file is missing or out of date, the runtime installs from pyproject.toml without enforcing your locked versions. Run uv lock --check before you deploy.

You also need:
- Serverless environment version 5 or above
- Databricks CLI 1.21.0 or above for bundles
- A workspace admin who turns on the Beta from the Previews page

WHEN NOT MATCHED THEN INSERT VALUES ('pyproject.toml job environments')

dailydatabricks.tips/s/pyproject-serverless

#MergeInto2027 #Databricks #Python

## X and Bluesky

Serverless job tasks on Databricks can read dependencies from pyproject.toml (Beta).

Keep uv.lock current. With a stale lock file, the job can install versions you didn't lock.

#MergeInto2027

dailydatabricks.tips/s/pyproject-serverless
