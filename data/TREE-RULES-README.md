# Conservation areas, tree rules and maintenance timing: Cheshire West, Wirral, Flintshire and Wrexham

Three tables, checked on 1 January 2027 against the councils' own pages.

| File | Rows | What it holds |
|---|---:|---|
| `conservation-areas.csv` | 175 | Every conservation area named by the four councils, with a link to the council's page or appraisal |
| `council-tree-rules.csv` | 4 | Tree preservation order page, map and notice period for each council |
| `maintenance-schedule-by-month.csv` | 168 | 14 gutter, tree, garden and outside jobs, each marked for all 12 months |

## How the lists were made

- Names were copied from each council's published list. Nothing was added from other sources.
- The tables cover 176 areas. Flintshire has two areas called Nannerch, so they share one row with `areas_counted` set to 2.
- Cheshire West and Chester says it has 96 areas, but its page names 95. Frodsham (Town) appears there twice because its appraisal is in two parts. The other three lists match the councils' own totals: Wirral 26, Flintshire 32 and Wrexham 23.
- Where a council has no separate page for an area, the link goes to its full list.

## Schedule values

| `status_score` | `status` | Meaning |
|---:|---|---|
| 2 | Good time | The usual month for the job |
| 1 | Right time, check for nests | Suits the tree, but falls in the main nesting season (March to August) |
| 0 | Not the usual time | Better left to another month |

Tree work is never marked "Good time" from March to August.

## Before you rely on it

Boundaries and orders change. Check the council's map for the exact address before you cut a tree. This is a planning aid, not legal advice. In all four areas, work on most trees in a conservation area needs six weeks' written notice to the council.

Compiled by Chester Property & Garden Maintenance, Chester, CH3. https://cpagm.co.uk/
