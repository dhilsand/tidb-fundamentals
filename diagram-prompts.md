# TiDB fundamentals · Nano Banana diagram prompts

**25 independent prompts.** Each fenced block is the entire prompt for one image. Copy just that block into a new generation. Prompt IDs stay stable as the course evolves. Follow the placement notes: 01B now belongs in lesson 18, 06B in 19, and 11 in 22.

**Generated in `images/` (25 of 25):** All diagrams (01A–17, including 01D).

## Generate these eight first

| ID | The question a picture answers | What the reader should notice |
|---|---|---|
| **01C** | Why does the report still see $100? | Starting a transaction and reading a balance are different events. |
| **02A** | Who actually sends back the balance? | PD gives directions. The row comes from TiKV. |
| **03** | Why did spreading account IDs not solve the hotspot? | One insert has two destinations, ordered differently. |
| **05A** | Where did the extra $20 come from? | A diagonal pair of balances never existed at the same instant. |
| **09** | How can a reader get $200 and then $100? | A locking read and an ordinary read can consult different versions. |
| **10** | How can two valid withdrawals break a rule? | Both decisions depend on two rows, but each writer changes only one. |
| **12** | How can a transfer be final while one key is pending? | Both keys follow one decision, even if they record it at different times. |
| **14A** | Why put city before balance? | A different sort order changes which entries are adjacent. |

Use the remaining images where the reader needs another explanation, not as a second slide deck. Where an image gives away a prediction, put it **after** the exercise. Keep the interactive examples for changing one condition and trying again.

**Continuity:** The transfer uses accounts 42 and 125 only: $100 + $40 becomes $80 + $60. Account 87 in Kyoto holds $60 and is not part of that transfer. Lessons 06–09 use independent examples that replace balances. In 03 the bank imports new accounts into a different table. The numbered timestamps are ordering examples, not dollar amounts or minutes.

**Before using an image:** Check the numbers, the direction of each arrow and the order of events against the review line. Reject an image that silently changes a label or invents another step. Keep the title and final result readable when the image is reduced to article width.

## 01 · Why TiDB?

### 01A · What can extra servers share?

**Place:** After the opening comparison table. **Purpose:** Separate a shortage of write capacity from competition for one balance.

```text
Draw one 16:9 teaching diagram for a beginner. Title: “More servers help when the work can split”.
White background, flat Lucidchart-style vector, bold navy Helvetica, large labels, generous space.
Use blue for requests, pale gray for servers, orange for the bottleneck. No gradient, shadow or decoration.

Create two equally sized panels. Each has three identical server outlines along its bottom.
Left heading: “Different accounts”. Above them put three payment slips labeled “42”, “87”, “125”.
Connect each slip to a different server, ending at a matching account card. All three paths are short.
Caption: “Three balances can change in parallel”.
Right heading: “Same account”. Use three separate payment slips, each labeled “42”.
Merge their paths into one orange queue ending at one “Account 42” card on the middle server.
Keep the two other servers visible and idle. Caption: “One balance needs one order”.

Show only who handles each update, not copies of the data. Do not introduce TiDB components,
Regions, replication or locks. Use only the quoted wording and IDs. Do not draw money moving between servers.
```

**Check:** Three independent paths on the left; three payments competing for one balance on the right.

### 01B · One row or one column?

**Place:** Lesson 18, TiFlash for reports, under “What does each query need to read?” **Purpose:** Make the two storage layouts tangible.

```text
Create a 16:9 educational graphic titled “One account or every balance?”
Flat vector on white. Navy Helvetica, large labels, aligned rounded strips, ample whitespace.
Blue outlines mark data being read. Muted gray means present but not requested. No decorative icons or 3D.

Make two side-by-side views of the SAME three accounts. Do not draw two conventional tables.
Left: “TiKV · rows”. Draw three horizontal paper strips, each with three touching fields:
“42 | Lima | $100”, “87 | Kyoto | $60”, “125 | Lima | $40”. Outline just the entire first strip.
Put “Find account 42” above it.
Right: “TiFlash · columns”. Rotate the grouping, not the lettering. Draw three separated vertical strips:
“ID” containing 42, 87, 125; “City” containing Lima, Kyoto, Lima; “Balance” containing $100, $60, $40.
Outline just the Balance strip and connect it to “Total: $200”. Put “Add every balance” above it.

Depict logical grouping, not a literal disk layout. No arrows implying the application writes to both.
Use only the supplied labels and values, with all text horizontal.
```

**Check:** The all-account report is $200, not the $140 total for the two accounts in the transfer.

### 01C · When does a report’s view begin? — Generate first

**Place:** Lesson 01, under “What if the transfer finishes while a report is running?” **Purpose:** Give the reader a concrete reason to distinguish starting a transaction from running its first query.

```text
Create a 16:9 diagram titled “Why does the report still see $100?”
Subtitle: “Account 42 · TiDB’s default transaction behavior”.
Use an opaque white page, flat vector, large navy Helvetica, generous spacing, no gradients or decoration.

Draw one shared left-to-right timeline with three evenly spaced columns labeled across the top: “9:00”, “9:01”, “9:02”.
Use faint vertical dashed guides down through all three lanes so events align cleanly with their timestamps.

Lane 1 “Live balance”:
- From 9:00 to 9:01 show a rounded gray card “$100”.
- Right on the 9:01 vertical line put a small solid dot where the balance changes to orange “$80”, carried horizontally through 9:02 (“$80”).

Lane 2 “Transfer transaction”:
- Start between 9:00 and 9:01 with an orange pill “BEGIN · −$20”.
- Draw a short dashed orange bar to the 9:01 vertical line.
- Right on the 9:01 line put a solid dark vertical bar labeled “COMMIT” with a thin orange upward arrow to Lane 1 showing it changes the live balance to $80.

Lane 3 “Report transaction”:
- Right on the 9:00 line place a blue pill “BEGIN” with a small label underneath: “No read yet”.
- Run a horizontal blue bar from 9:00 to 9:02 labeled “Snapshot fixed at 9:00”.
- Right on the 9:02 line end the bar at a highlighted blue card: “First read” and a large “$100”.
- Put a small muted note right below or beside the 9:02 card: “Live balance is already $80”.

Footer: “The report sees the balance from when its transaction began (9:00).”

The report does NOT read the account at 9:00. There is exactly ONE report read, at 9:02.
The transfer starts AFTER 9:00 and commits AT 9:01. Do not imply the transfer waited, failed or reversed.
```

**Check:** Three distinct lanes (`Live balance`, `Transfer transaction`, `Report transaction`). Transfer starts after 9:00 and commits cleanly at 9:01, flipping live balance from $100 to $80. Report begins at 9:00 with no read yet and performs exactly ONE read at 9:02, returning $100.

### 01D · MySQL vs. TiDB

**Place:** Top of Lesson 01 (`#whySummary`), directly above the opening comparison table. **Purpose:** Show the structural difference between a single MySQL primary and TiDB's separated SQL and storage layers before discussing parallel writes.

```text
Draw one 16:9 teaching diagram for a beginner titled “Same SQL, different architecture underneath”.
White background, flat Lucidchart-style vector, bold navy Helvetica, large labels, generous space.
Use blue for SQL requests and metadata, teal for storage holding account data, and pale gray for server outlines.
No gradient, shadow, 3D icons, or decoration.

Create two equally sized side-by-side panels.
Left heading: “MySQL · one primary”.
At the top put “Bank application”. Below it draw one solid downward blue arrow labeled “SQL” into one tall box labeled “Single server”.
Inside that box stack two rounded sections: “SQL engine” on top, and “All accounts · 42, 87, 125” on the bottom.
Caption at bottom of left panel: “SQL and storage share one machine”.

Right heading: “TiDB · split SQL and storage”.
At the top put “Bank application”. Below it draw one solid downward blue arrow labeled “SQL” into “TiDB server”.
Inside “TiDB server” show the small label “SQL only · no rows”.
Below “TiDB server” place two side-by-side teal storage boxes:
“TiKV · 42, 87” on the left and “TiKV · 125” on the right.
Connect “TiDB server” down to both TiKV boxes with two solid teal arrows.
To the right of “TiDB server”, off the main path, place a pale blue box “PD” with “Map of ranges” connected to “TiDB server” with a short dashed blue horizontal line.
Caption at bottom of right panel: “SQL scales separately from storage”.

Do not introduce Raft, replicas, MVCC, timestamps, Regions, or TiFlash. Never route account data through PD.
Use only the quoted wording and IDs.
```

**Check:** Left panel keeps SQL and all three accounts on one server. Right panel separates stateless TiDB SQL from two TiKV storage boxes, with PD off the data path as a dashed map connection.

## 02 · Architecture and Raft

### 02A · Directions versus data — Generate first

**Place:** Immediately after the introductory explanation of the Region map, before the query lab. **Purpose:** Show one complete lookup without making readers decode the replica grid first.

```text
Draw a 16:9 technical teaching diagram titled “PD gives directions. TiKV returns the balance.”
Use a white background, flat vector, large navy Helvetica, rounded boxes, ample margins.
Solid teal paths carry account data. Dashed blue paths carry directions only. No shadows or decoration.

Put “Bank application” above “TiDB server” on the left. Below the server put “TiKV · Region A”
and inside it a record “Account 42 · $100”. To the right of the server, off the main path,
place a pale blue box “Placement Driver (PD)” containing “IDs below 100 → Region A”.
Use distinct, numbered connector labels in clear white space:
1. Application down to TiDB: “1  Balance for 42?”
2. TiDB to PD and back, dashed: “2  Where is 42?” and “Region A”.
3. TiDB down to TiKV: “3  Read 42”.
4. Solid return path from TiKV to TiDB, then TiDB to the application: “4  $100”.
Use separate lanes for down and up arrows. Caption: “Example: TiDB needs a fresh map.”

Never route account data through PD. Do not connect the bank directly to TiKV.
Omit replicas, timestamps, other Regions and SQL syntax. Render only the given text.
```

**Check:** The PD lookup is an example of refreshing a map, not a mandatory round trip for every query.

### 02B · Why a city search takes two stages

**Place:** After the simplified record and city index keys in “Why a single table can involve several machines”. **Purpose:** Make the extra lookup visible.

```text
Create a 16:9 flat vector diagram titled “The city index gives us IDs, not balances”.
White canvas, navy Helvetica, generous whitespace, pale gray boundaries, blue and teal arrows.
Keep all labels large and horizontal. No gradients, shadows, logos or invented labels.

Center a wide “TiDB server” box. Above it place “Region C · City index” with “Lima → 42, 125”.
Draw separate blue request and reply arrows between TiDB and C, labeled “1  Find Lima” and “IDs 42, 125”.
Below TiDB, split into two parallel teal requests labeled “2  Read 42” and “2  Read 125”.
Left destination: “Region A · IDs below 100”, containing “42 · $100”.
Right destination: “Region B · IDs from 100”, containing “125 · $40”.
Return each balance to TiDB on its own short parallel arrow. Inside TiDB show “Result: $100 and $40”.

There are two stages, not three sequential calls. Region C never contacts A or B directly.
Do not place balances in the city index. Do not add the two balances together.
```

**Check:** The index returns 42 and 125, not dollars. Both second-stage requests originate at TiDB.

### 02C · How many copies are enough?

**Place:** After the first paragraph of “What fails when a store disappears?” **Purpose:** Let the reader count votes in one Region instead of tracking every Region in the lab.

```text
Draw a 16:9 diagram titled “One Region needs two of its three votes”.
Flat white vector, large navy Helvetica, three equal panels with identical geometry.
Green for available votes, gray crosshatching for offline, orange for insufficient votes.
Use explicit status words and numbers, not color alone. No 3D servers, effects or legends.

Every panel contains the same three circles, labeled “Store 1”, “Store 2”, “Store 3”.
They represent three copies of Region A. Each online circle has one vote.
Panel 1 “All online”: mark Store 1 “Leader”. Show “3 available · Can write”.
Panel 2 “Store 1 offline”: cross out Store 1 only, keep stores 2 and 3 online.
Mark Store 3 “New leader”. Show “2 available · Can write”.
Panel 3 “Stores 1 and 2 offline”: cross out both. Leave Store 3 online without a leader badge.
Show “1 available · Cannot write”. Put a small “Region A” heading above each set.

The required majority is always two. Never shrink the group when a store fails.
No PD servers, no additional voters, no claim that Store 3 always wins elections.
```

**Check:** The remaining single copy cannot elect itself. Do not conflate this with PD losing its own majority.

## 03 · Write hotspots

### 03 · One insert goes to two places — Generate first

**Place:** Under “How can an index bring the hotspot back?”, after introducing the opening-time index. **Purpose:** Explain the cause of the two distributions the bars show.

```text
Create a clear 16:9 diagram titled “The rows spread out. The time index still gets a hotspot.”
White canvas, flat Lucidchart-style vector, bold navy Helvetica, large labels, spacious alignment.
Use teal for the spread-out writes and orange only for the busy index range. No gradient or 3D.

Use three horizontal bands. Middle band: four separate new-account slips, left to right,
“ID 1”, “ID 1001”, “ID 2001”, “ID 3001”. All four opened recently.
Top band: “Rows ordered by ID”. Draw four equally wide ranges aligned with those slips:
“1–1000”, “1001–2000”, “2001–3000”, “3001–4000”.
Each slip sends one teal arrow UP to its own ID range.
Bottom band: “Index ordered by opening time”. Draw four equally wide time ranges:
“Oldest”, “Older”, “Recent”, “Newest”. Use a clear routing corridor above this strip.
Send a second arrow DOWN from every slip. Collect the four paths into the orange “Newest” range.
Leave the other three time ranges empty. Footer: “Each new account adds one row and one index entry.”

Exactly four source accounts. Each is the origin of two writes. No arrow from a row to the index.
The bottom ranges represent time, not account IDs or CPU usage. No extra wording.
```

**Check:** Every ID goes to a different record range; all four index entries land in the same time range.

## 04 · Atomic transfers

### 04 · When can $20 appear to go missing?

**Place:** After the autocommit example. **Purpose:** Show the interval where an independent reader can observe $120.

```text
Draw a 16:9 comparison titled “Can a customer see half a transfer?”
White, flat vector, navy Helvetica, large text, two aligned horizontal timelines.
Thin dashed boundaries enclose private work. Solid dark vertical gates mean COMMIT.
Highlight only the unsafe interval in orange. No visual decoration or extra copy.

Shared starting label: “42: $100   125: $40”. Shared finish: “42: $80   125: $60”.
Top lane “One transaction”: group “42: −$20” and “125: +$20” in a single private boundary.
Put one “COMMIT” gate after both. Below it draw the total a separate reader sees:
“$140” before, during and after the transfer. The reader must remain outside the private box.
Bottom lane “Autocommit”: put the same two changes in two separate boundaries.
Each change has its own “COMMIT” gate. Between the gates highlight an orange reading
“$80 + $40 = $120”. Show “$140” before the first gate and after the second.

The orange interval exists only on the bottom path. Both paths end with the same balances.
Do not show the top reader observing pending changes. No locks, failures or timestamps.
```

**Check:** This is a real, temporarily committed $120 total. The $160 in the next lesson is a different problem.

## 05 · Distributed time

### 05A · The $160 that never existed — Generate first

**Place:** After the learner has seen “Separate reads” and “Shared snapshot”, under “Where did the extra 20 come from?” **Purpose:** Show precisely which two values the reader combined.

```text
Draw a 16:9 comparison titled “Two correct balances can add up to the wrong total”.
White background, flat vector, bold navy Helvetica, large dollar values, ample spacing.
Two equal panels. Use orange for the mixed selection and teal for the consistent selection.

In EACH panel make the exact same arrangement of four values. Row labels “Account 42”, “Account 125”.
Left column “Before” has $100 above $40. Right column “After” has $80 above $60.
A single vertical line between columns, labeled “Transfer commits at 20”, crosses BOTH rows.
Left panel “Two separate queries”: circle upper-left $100 and lower-right $60 in orange.
Join just their outlines with a thin diagonal WITHOUT arrowheads. Label these picks “Read at 18”
and “Read at 25”. Show the orange result “$100 + $60 = $160”.
Right panel “One query”: enclose both LEFT values in one vertical teal outline labeled “Snapshot 18”.
Show “$100 + $40 = $140”. Beneath: “Both reads use 18, even if the second reaches storage at 25.”

The connecting line marks a selection, not a money transfer. Never place $100 and $60 in the
same time column. No intermediate half-committed state. Use only the specified wording and numbers.
```

**Check:** Both real columns total $140. Only the diagonal totals $160. The timestamp 20 is not a dollar label.

### 05B · Why the database needs a shared clock

**Place:** Inside the optional timestamp details in lesson 05, after introducing the two client clocks and before the timestamp inspector. **Purpose:** Explain the need for the logical counter without showing the 64-bit encoding yet.

```text
Make one 16:9 explanatory diagram titled “Two clocks can disagree about what happened first”.
Flat white vector, navy Helvetica, very large numbers. Use orange for misleading local times,
blue for the shared order. No noisy background, clock illustrations or additional arithmetic.

Upper panel “Client clocks”: two separate aligned cards in the real event order.
First card “A starts · +16 ms”. Second card “B commits · +9 ms”.
Between them show a small orange note “Local times would put B’s commit first”.
Lower panel “PD’s order”: four equally spaced event cards, joined left to right.
“A starts” with “+10 ms · counter 4”; “B starts” with “+10 ms · counter 5”;
“B commits” with “+13 ms · counter 1”; “A commits” with “+18 ms · counter 1”.
Bracket the first two: “Same millisecond. Counter 4 comes before 5.”

Use ordinal spacing, not a duration scale. The upper cards compare readings from two different clocks.
The lower cards show the shared order. Do not sort them by client time. No Unix values or bit fields.
```

**Check:** A starts first, B commits first, and counter values are compared only within the same physical millisecond.

## 06 · MVCC and snapshots

### 06A · Versions become visible at commit

**Place:** After “Why do snapshots 12 and 18 both return 100?” **Purpose:** Replace four separate mental calculations with one visibility timeline.

```text
Create a 16:9 diagram titled “Account 42 changes for other readers at commit”.
White background, flat vector, dark navy Helvetica, large labels, evenly spaced numeric time axis.
Use distinct pale blues for committed versions and a dashed orange line for work still in progress.

Draw one horizontal strip with three adjacent, nonoverlapping time bands.
“$100” from timestamp 10 up to 20; “$200” from 20 up to 30; “$300” from 30 onward.
Label the boundaries “Commit 10”, “Commit 20”, “Commit 30”.
Above, draw a short dashed segment from “Start 14” to 20 and another from “Start 22” to 30.
Below the strip, put four upward pointers at their proportional time positions:
“Read 12” and “Read 18” both point to $100; “Read 25” points to $200; “Read 32” points to $300.
Emphasize the 18 pointer and the unfinished change above it. Caption: “At 18, the $200 update is not final.”

These numbers are example timestamps, not dates. Do not start a new visible band at 14 or 22.
Do not imply the older version is deleted when the next version commits. No other text.
```

**Check:** Both 12 and 18 land on the same band despite the writer starting at 14.

### 06B · How a report can skip a payment

**Place:** Lesson 19, Report cursors, under “Which payment did the report miss?” after the two report runs. **Purpose:** Distinguish when an event becomes visible from where it sorts.

```text
Create a 16:9 flat vector teaching diagram titled “A late commit can fall behind the cursor”.
Use white, navy Helvetica, spacious aligned lines and large labels. Orange for the missed event,
blue for the report. No decoration, gradients or invented labels.

Top half “When each payment commits”: draw two horizontal tracks on the SAME time axis.
A runs from “Start 14” to “Commit 20”. B runs from “Start 15” to “Commit 16”.
One vertical dashed blue guide “Report at 18” crosses unfinished A and already completed B.
Beside the guide put “Only B is visible”. Do not place A’s commit to the left of the guide.
Bottom half “How the next report sorts payments”: a SEPARATE number line ordered by recorded start time.
Place orange “A · 14” left of blue “B · 15”. Draw a gate at B marked “Saved cursor: 15”.
Shade only the space to the right of the gate as “Next run: time > 15”.
Under A put “Now committed, still skipped”.

Keep these two axes separate. A commits at 20 but its recorded event time is 14.
Never label the cursor 18 or 20. No backward time-travel arrows.
```

**Check:** A was correctly absent at 18 but incorrectly omitted by the next search.

## 07 · Isolation levels

### 07 · Same events, different second read

**Place:** After the transaction playground, before the two-session SQL. **Purpose:** Put both isolation levels on the same time axis without revealing the prediction early.

```text
Draw a 16:9 graphic titled “Does B’s second read see A’s change?”
Subtitle: “Account 42 · Two ordinary reads in one pessimistic transaction”.
White canvas, flat vector, navy Helvetica, blue for B’s view, orange for A’s update.
No gradient, tiny legends, screenshots or additional text.

Across the top place four equally spaced event labels in this exact order with faint vertical guides:
“B begins”, “B reads”, “A commits $200”, “B reads again”. The initial balance is $100.
Below, align two alternative lanes to the same events.
Lane 1 “REPEATABLE READ”: one uninterrupted blue outline starts at B begins and covers both reads.
Place “$100” at each read. Label the outline “One view from BEGIN”.
Lane 2 “READ COMMITTED”: draw separate short blue outlines around the two reads.
Place “$100” at the first and “$200” at the second. Label “A new view per statement”.
Align both second answers vertically so the difference is easy to spot.

The orange commit happens once, between reads, in both cases. B never writes.
Do not draw a new transaction for B’s second read or anchor the first lane at the first SELECT.
```

**Check:** The isolation level changes which balance B sees. A commits the same value in both cases.

## 08 · Transaction modes

### 08 · Where do the writers meet?

**Place:** Before the comparison table under “When do two writers discover a conflict?” **Purpose:** Show how the conflict moves from the update to the commit.

```text
Create a 16:9 diagram titled “B waits at UPDATE or fails at COMMIT”.
Flat white vector, navy Helvetica, two horizontal lanes on shared vertical event guides.
Use amber to mark waiting, rose for a failed commit and teal for final balances. Large type, no clutter.

Shared start: “Account 42: $100 · A and B both begin”. A and B replace balances, not increments.
Four column headings in order: “A sets $200”, “B sets $300”, “A commits”, “B tries to commit”.
Top lane “Pessimistic”: “A locks 42” → amber “B waits” → “$200 saved · B gets lock” →
teal “B saves $300”. Extend the waiting line only until A’s commit.
Bottom lane “Optimistic”: “A’s private $200” → “B’s private $300” → “$200 saved” →
rose “B’s change rejected”. Finish with “Balance: $200”.
At bottom put “Same order of statements. Different time of conflict.”

Do not show an optimistic lock wait during B’s UPDATE. Do not make B’s $300 visible before commit.
Never add $200 to $300. Use only the supplied on-image wording and values.
```

**Check:** A commits first both times. B can replace A’s value after waiting, but cannot commit the conflicting optimistic write.

## 09 · Pessimistic locking

### 09 · How B can read $200 and then $100 — Generate first

**Place:** Below the SQL in “Why might B read 200 and then 100?” **Purpose:** Distinguish locking the current row from refreshing an older snapshot.

```text
Draw one 16:9 educational graphic titled “A locking read does not refresh B’s snapshot”.
Subtitle: “Account 42 · REPEATABLE READ”. White, flat vector, large navy Helvetica.
Blue means B’s original snapshot. Teal means current committed data. Amber means waiting.
Use no gradients, extra numbers, decorative icons or legends.

At top show a short left-to-right sequence:
“A and B begin at $100” → “A locks 42 and proposes $200” → “B waits for the lock” → “A commits $200”.
Below show the moment just after A commits, with two version cards stacked on the right:
teal “Current balance · $200” with a small lock badge “Held by B”;
blue “B’s starting snapshot · $100”.
On the left place two numbered calls inside ONE outline labeled “B’s transaction”.
“1  SELECT FOR UPDATE resumes” points horizontally to current $200.
“2  Ordinary SELECT” points horizontally to the original $100.
Caption: “The balance did not change back. The two reads ask different questions.”

No arrow from $200 back to $100. Do not show a rollback, a second update or a new BEGIN for B.
The lock belongs to B only after A commits. Only print the given text.
```

**Check:** The two pointers go to different versions. Neither is an arrow that changes the stored balance.

## 10 · Write skew

### 10 · Two individually safe decisions — Generate first

**Place:** After the plain-read example and before “Why lock both rows for one withdrawal?” **Purpose:** Make the shared inputs and disjoint writes visible together.

```text
Create a 4:3 teaching diagram titled “Both checks pass. The combined balance fails.”
One white canvas, flat vector, bold navy Helvetica, generous space. Pale blue for shared information,
green for checks that pass, orange for the final violation. No decorative imagery.

Top banner: “Rule: keep at least $100 together”.
In one shared blue box put two account cards “42: $100” and “125: $40”, with “Total: $140”.
Branch from that WHOLE box into two equal side-by-side decisions. Heading: “Both check before either writes”.
Left “A checks: $140 − $30 = $110”. Right “B checks: $140 − $30 = $110”. Mark both “Pass”.
Below the left decision show “1  A commits · 42 now $70”. Below the right, slightly lower,
show “2  B commits · 125 now $10”. Use a downward arrow from each decision to its own change.
Join the two new balances into one strong orange result: “$70 + $10 = $80 · Below minimum”.

Each decision reads BOTH accounts. Each update writes only ONE account. Do not draw a shared
write lock or a fresh check by B after A commits. Do not portray the two withdrawals as a transfer.
Render only the supplied words and numbers.
```

**Check:** Two $30 withdrawals remove $60. No writer overwrites the other writer’s row.

## 11 · Missing rows and gaps

### 11 · What is there to lock?

**Place:** Lesson 22, Compatibility checks, after the InnoDB gap-lock comparison and before the optional exact-ID exception. **Purpose:** Make the empty space between existing keys visible.

```text
Create a 16:9 graphic titled “Does an empty search reserve the gap?”
White flat vector, large navy Helvetica, two matching number lines with lots of breathing room.
Solid dark markers are existing accounts. Teal marks an accepted insert. Amber marks a wait.

Shared subtitle: “A searches 42 < id < 87 FOR UPDATE · No matches”.
Show “Indexed range scan · REPEATABLE READ · A is still open”.
First line “TiDB”: place solid endpoints “42” and “87”. Leave the interior unshaded.
Place a teal “60” marker between them, closer to 42, with a downward entry arrow from “B inserts 60”.
Second line “MySQL InnoDB”: use the same two endpoints and spacing. Shade only the open interval
between them in amber, labeled “Gap lock”. Stop the incoming “60” above the band and label “B waits”.
Use open brackets on the inner edges of the endpoints to exclude both from the search.

Never show 60 as an original row. This is a range scan, not an equality lookup.
Do not show TiDB locking an empty interval or claim all missing-key searches are identical.
No added text.
```

**Check:** 60 reaches the line only in TiDB. The blocked attempt below is not a deadlock.

## 12 · Distributed commit

### 12 · One decision for two Regions — Generate first

**Place:** Under “2. Record one decision”, immediately after the explanation that Region B may finish later. **Purpose:** Separate the logical outcome from physical cleanup.

```text
Create a 4:3 diagram titled “One decision commits both balances”.
Subtitle: “Classic two-phase commit · Transfer $20 from 42 to 125”.
White flat vector, large navy Helvetica, clean rounded boundaries. Amber means pending local work,
teal means a final decision. Use blue dashes for a status lookup. Avoid shadows, 3D and extra text.

Two vertical lanes: “Region A · Account 42” on the left, “Region B · Account 125” on the right.
First band “1  Both prepare”: show “$80 pending” left and “$60 pending” right, both amber.
Second band “2  One decision”: left card “Primary key for this transaction” with a teal seal
“Committed · $80”. Right card “Secondary key” with a lock and “$60 · local work pending”.
Draw a dashed arrow from the right card to the left seal: “Check decision”.
Under BOTH cards use a single full-width teal strip: “The whole transfer is committed”.
At the bottom show “Earlier snapshot: $100 + $40” and “New snapshot: $80 + $60”.

This is one frozen moment after the primary commits, before the secondary finishes.
There is only ONE decision. Do not show $80 + $40 as a visible result, independent votes between
the Regions, or arrows implying that Region A copies its balance to Region B.
```

**Check:** “Pending” describes work still to do at Region B, not a credit that could independently fail.

## 13 · Failures and retries

### 13 · Where a retry can safely start

**Place:** After the two paragraphs in “How does a retry avoid a second debit?” **Purpose:** Make it impossible to confuse “no record yet” with “safe to debit again”.

```text
Create a 4:3 decision diagram titled “A lost reply does not mean the transfer failed”.
Flat Lucidchart style, white, large navy Helvetica, Courier for tx-7. Flow downward with wide
side corridors, short labeled connectors, green success, amber uncertainty and rose rejection.

Top pill “COMMIT reply lost”. Below: diamond “Look up tx-7” with three distinct outcomes.
Left “42 → 125 · $20 matches” goes to green “Already paid · Stop”.
Right “Details differ” goes to rose “Reject reused ID”.
Center “No row yet” goes to amber “Outcome unknown”, then into one pale gray boundary “Retry transaction”.
Inside it the FIRST action is “INSERT tx-7”. Split here:
“Duplicate” goes to “Roll back retry”, then loop OUTSIDE the boundary to “Look up tx-7” for a fresh read.
“Inserted” goes downward to “Check debit and credit”, then “Both succeed” → “COMMIT”.
From the check, “Either fails” goes to “Roll back · Stop”.

The insert, checked balance changes and commit share the same transaction boundary.
No path from “No row yet” directly to a debit. No new transfer ID. No crossed arrows or extra text.
```

**Check:** The duplicate branch loops back to a fresh lookup, not to a second debit. A different payload is an error.

## 14 · Index design

### 14A · Which entries can TiDB skip? — Generate first

**Place:** Below the Lima query in “Which index puts the answers next to each other?” **Purpose:** Reveal why column order changes the span of the scan.

```text
Make a 16:9 teaching diagram titled “Same answer, different number of entries read”.
Subtitle: “City = Lima · Balance at least $50”. White flat vector, large navy Helvetica.
Use two stacked strips of three equally sized index cards. Direct labels, no separate legend.
Muted gray for skipped cards, teal for a match, amber for an entry read and rejected.

Top strip “City first”: cards in this exact order:
“Kyoto · $60 · ID 87”, “Lima · $40 · ID 125”, “Lima · $100 · ID 42”.
Mute the first two. Put a teal bracket under only the third: “Read 1”.
Bottom strip “Balance first”: cards in this exact order:
“$40 · Lima · ID 125”, “$60 · Kyoto · ID 87”, “$100 · Lima · ID 42”.
Mute the first. Outline the second in amber with “Read, then reject Kyoto”.
Use teal for the third. Bracket both second AND third cards: “Read 2”.
Under both strips show one final result: “ID 42 · $100”.

Keep card ordering exact; do not align by account across the two strips. No table-row fetches.
Do not highlight Kyoto as a match. No extra numbers or SQL.
```

**Check:** The lower scan includes Kyoto even though the final result does not.

### 14B · The cost of including balance in an index

**Place:** Under “What does the next write cost?” **Purpose:** Balance the apparent win of avoiding a row fetch with the work added to every balance update.

```text
Draw a 16:9 flat vector graphic titled “Changing a balance can change an index entry”.
White paper, navy Helvetica, Courier for literal keys, large high-contrast text and ample space.
Use teal for unchanged data and orange for the two pieces of extra work.

Start with one centered account card: “Account 42 · Lima · $100 → $80”.
Fork into two alternative designs under the heading “What happens to the index?”
Left panel “Index on city”: one intact key tag “Lima · 42” with a teal “Unchanged”.
Right panel “Index on city and balance”: two clearly separate key tags.
Above the first place “Remove” and show “Lima · 100 · 42”.
Above the second place “Insert” and show “Lima · 80 · 42”.
Emphasize the two balance numbers, not the ID. Keep all characters legible, no strikethrough text.

These are alternative indexes, not steps in a migration. The underlying account changes in both cases.
Do not put a balance in the city-only key or show the old and new index entries both remaining.
Print only the quoted labels.
```

**Check:** ID 42 and Lima stay unchanged. Only the index that contains balance needs a new key.

## 15 · Execution plans

### 15 · Three rows read, one result

**Place:** After the “Sum” example under “Why do three operators each report two rows?” **Purpose:** Make the flow of actual records legible behind the execution plan.

```text
Create a 16:9 flow diagram titled “Three records read, one total returned”.
Subtitle: “Sum balances for Lima”. White background, flat vector, large navy Helvetica,
pale gray TiKV boundary, pale blue TiDB boundary. Use teal for included amounts, gray for a rejected row.

Inside TiKV draw two parallel branches. In “Region A” start with two cards:
“42 · Lima · $100” and “87 · Kyoto · $60”. Both reach a filter labeled “Lima only”.
End the Kyoto path locally at “Excluded”. The other path becomes “Subtotal $100”.
In “Region B” start with “125 · Lima · $40”. Pass it through a matching “Lima only” filter
and show “Subtotal $40”. Keep both filters inside TiKV.
Send exactly two subtotal arrows across the boundary to one box “TiDB server”.
Merge them at a single large result “$100 + $40 = $140”.

The plan reads all three records, not an index. Do not send the Kyoto record to TiDB.
Do not add the operation counts together. No new labels, cards or decorative database icons.
```

**Check:** Three rows reach the filters, two subtotals cross the boundary, one result comes back.

## 16 · Resource control

### 16 · Same statement rate, different demand

**Place:** After the budget calculation and token-bucket explanation. **Purpose:** Show why improving one query can help an entire group without raising its limit.

```text
Create a precise 16:9 diagram titled “Same 200 statements per second, different demand”.
White background, flat editorial vector, large navy Helvetica, no perspective or decoration.
Two aligned horizontal demand bars start at the same zero point. Use a single linear scale.

Make the upper bar exactly TWICE as long as the lower bar.
Upper label “4 RU per statement on average”. End label “800 RU/s needed”.
Lower label “2 RU per statement on average”. End label “400 RU/s needed”.
A single dark vertical marker labeled “600 RU/s budget” crosses the chart at THREE QUARTERS of
the upper bar length, past the lower bar’s end. Color only the upper bar’s last quarter orange.
Label the orange portion “200 RU/s over budget”. Keep the rest teal.
Under the upper comparison put “Requests wait once the reserve runs out”. Footer: “Bursting off”.

The bars represent demand, not delivered throughput. The limit is 600 RU/s, not 600 queries/s.
Never use two different scales, a truncated baseline, a 3D chart or extra numerical labels.
```

**Check:** Relative positions must be 400 : 600 : 800 = 2 : 3 : 4. If the generator distorts the lengths, do not use the image.

## 17 · Troubleshooting

### 17 · Why the lock wait disappeared

**Place:** Just before the final paragraph about live views. **Purpose:** Show why the time of observation matters when investigating a timeout.

```text
Draw a 16:9 timeline titled “A lock wait can disappear before you look”.
White background, flat vector, large navy Helvetica, two horizontal lanes, time moves to the right.
Teal for the held lock, orange for waiting. Use pale blue dotted guides for observations.

Top lane “A · lock holder”: “Update account 42” starts a continuous teal band
“Idle · transaction still open” that ends at “A commits”.
Lower lane “B · waiting writer”: start “Update account 42” AFTER A gets the lock.
An orange band “Waiting for A” ends at “Timeout 1205” BEFORE A commits.
Add two vertical inspection guides crossing the lanes.
First guide during the overlap: “Live check: B waits for A”.
Second guide after A commits: “Live check: no active wait”.
Footer: “For an earlier timeout, check the logs from that interval.”

Keep this exact order: A takes lock, B tries, first check, B times out, A commits, second check.
Do not end A’s lock at B’s timeout. No reverse wait, no deadlock cycle, no additional transactions.
Print only the quoted labels.
```

**Check:** The first check intersects both bands. The second intersects neither. A’s transaction outlives B’s wait.
