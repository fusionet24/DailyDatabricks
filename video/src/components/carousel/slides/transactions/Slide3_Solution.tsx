import React from "react";
import { CarouselLayout, Note } from "../../CarouselLayout";
import { CarouselCodeBlock } from "../../CarouselCodeBlock";

export const Slide3_Solution: React.FC = () => (
  <CarouselLayout
    deck="txn"
    page={3}
    eyebrow="Atomic block"
    title="Commit together."
    description="Start with Ada at 500 and Grace at 125. Run the updates and log insert inside one atomic SQL block."
  >
    <CarouselCodeBlock
      language="SQL"
      focus={[1, 8]}
      code={`BEGIN ATOMIC
  UPDATE accounts SET balance = balance - 100
    WHERE account_id = 1;
  UPDATE accounts SET balance = balance + 100
    WHERE account_id = 2;
  INSERT INTO transfer_log
    VALUES (1, 2, 100, current_timestamp());
END;`}
    />
    <Note>On success, Ada has 400, Grace has 225 and the log contains one row.</Note>
  </CarouselLayout>
);
