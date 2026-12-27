# Replace serverless_gpu before GPU environment version 7

`WHEN MATCHED THEN DELETE` | Deprecated | October 2026

## LinkedIn

If your GPU notebooks import serverless_gpu, version 6 is the last environment that has it.

Databricks deprecated the package on October 13, 2026. The replacement is the Databricks AI Runtime SDK, imported as databricks.air. The code change is small:
- gpus becomes num_accelerators
- gpu_type becomes accelerator_type
- "H100" becomes "GPU_1xH100" or "GPU_8xH100"

The old argument names still work in the new package, with a FutureWarning. That ends in version 7.

One trap in version 6: the Databricks AI environment, the default for GPU notebooks, no longer includes serverless_gpu. Only the Standard environment does. On version 5 and below, keep the old import, because the new SDK isn't there.

WHEN MATCHED THEN DELETE  -- the serverless_gpu package

dailydatabricks.tips/s/air-sdk

#MergeInto2027 #Databricks #PyTorch

## X and Bluesky

serverless_gpu is deprecated on Databricks. GPU environment 6 is the last with it, and only in the Standard environment.

Switch to databricks.air. gpus is now num_accelerators, gpu_type is accelerator_type.

#MergeInto2027

dailydatabricks.tips/s/air-sdk
