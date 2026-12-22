# The Bookbox

Three picks a week, chosen for your taste. A small, playable version: answer three questions, watch the box fill, open it and read.

- `index.html` builds the box, `box.html` is the box itself. Both are generated: edit `src/`, then run `python3 src/build.py` (needs Python 3 and Node).
- `src/data.json` holds the reading pool, `src/bookbox.js` turns three answers into a box, `texts/` holds the public-domain and freely licensed texts.
- `?bg=site` sets the page behind the box to #F7F7F6.

## Tracking
The page sends nothing to any server. When it sits inside another page it tells that page what happened, as `{bookbox: "step_1", item: "Curious"}`. Events: `start`, `step_1` to `step_3`, `path_reader`, `reader`, `open_mine`, `open_reader`, then the box's own (`box_open`, `item_open`, `read_open`, `rate`, …). No names or typed text.
