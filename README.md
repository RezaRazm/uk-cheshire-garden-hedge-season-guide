# UK & Cheshire Seasonal Garden, Hedge & Property Maintenance Guide

An open-source, MIT-licensed UK homeowner and landlord reference covering **statutory bird-nesting hedge rules**, **Tree Preservation Order (TPO) & Conservation Area checks** across England and Wales, and a **four-season exterior maintenance calendar** for **Chester, Cheshire, the Wirral, Flintshire and Wrexham**.

Includes machine-readable JSON datasets (`data/`) and a zero-dependency Node.js monthly checker CLI (`scripts/check-season.mjs`).

## Quick Start

```bash
# Check rules and seasonal maintenance priorities for the current month
node scripts/check-season.mjs

# Check a specific month (1 = January .. 12 = December)
node scripts/check-season.mjs 4   # April (nesting season warning + spring tasks)
node scripts/check-season.mjs 10  # October (autumn gutter & hedge tasks)
```

---

## Printable Calendar, Slides & CSV

![Month-by-month UK hedge trimming calendar with the March to August nesting season marked](printable/hedge-calendar-pin-1000x1500.png)

- [A4 printable calendar (PDF)](printable/hedge-garden-calendar-a4.pdf)
- [Six-slide deck (PDF)](printable/hedge-calendar-slides.pdf), with council tree-protection links
- [`data/hedge-calendar-by-month.csv`](data/hedge-calendar-by-month.csv): 72 rows, one per hedge species and month
- [`data/seasonal-tasks.csv`](data/seasonal-tasks.csv): 20 seasonal garden and exterior tasks

Run `node scripts/build-csv.mjs` to rebuild these two CSV files from the JSON.

---

## 1. UK Statutory Wildlife & Hedge-Cutting Rules

Under **Section 1 of the Wildlife and Countryside Act 1981** ([legislation.gov.uk](https://www.legislation.gov.uk/ukpga/1981/69/section/1)), it is an offence to intentionally take, damage or destroy the nest of any wild bird while it is in use or being built.

- **Active nests are protected year-round**, regardless of calendar month.
- **Peak UK bird-nesting season:** **March to August** ([RSPB wildlife gardening guidance](https://www.rspb.org.uk/helping-nature/what-you-can-do/activities)). Avoid heavy hedge reductions during these months, and check foliage carefully before any light maintenance trim.
- **Species timing matters:** Conifers (such as Leylandii) should only be trimmed into green growth up to late August because they rarely regenerate from bare brown wood. Deciduous formal hedges (beech, hornbeam) hold winter foliage well after a late-August or September cut.

### Hedge Timing Summary (UK / North West)

| Species | Light Trim Window | Heavier Cut-Back Window | Key Note |
|---|---|---|---|
| **Privet** | May–Sep | Feb–Mar, Sep–Oct | Fast growing; check for active nests before summer trims |
| **Cherry Laurel** | Apr–May, Aug–Sep | Mar–Apr | Cleanest cut with secateurs or sharp blades |
| **Leylandii / Conifers** | Apr–Aug | Keep to green growth only | Rarely regrows from old brown wood |
| **Hawthorn / Native Mixed** | Sep–Feb | Nov–Feb | Avoid Mar–Aug to protect nesting birds and wildlife |
| **Beech & Hornbeam** | Aug–Sep | Nov–Feb | Late-summer trim aids winter leaf retention |
| **Yew** | Aug–Sep | Mar–Apr | Clear all clippings immediately (toxic to pets & livestock) |

---

## 2. Tree Preservation Orders (TPOs) & Conservation Areas (England & Wales)

Because properties around Chester sit on the England–Wales border, check the relevant national and local planning rules before pruning or removing garden trees:

- **England:** [GOV.UK Tree Preservation Orders and Conservation Areas](https://www.gov.uk/guidance/tree-preservation-orders-and-trees-in-conservation-areas) — formal consent required for TPO trees; 6 weeks' written notice required for most trees in conservation areas.
- **Wales (Flintshire & Wrexham):** [GOV.WALES Planning permission for trees and hedges](https://www.gov.wales/planning-permission-trees-and-hedges) — TPO consent and 6-week conservation-area notice rules apply.

### Local Council Tree & Hedge Portals (Verified Official Links)

- **Cheshire West and Chester Council:** [Tree Preservation Orders (TPOs)](https://www.cheshirewestandchester.gov.uk/residents/highways/trees/tree-preservation-orders) · [Hedges maintenance & high hedges](https://www.cheshirewestandchester.gov.uk/residents/streets-and-open-spaces/hedges-maintenance)
- **Wirral Council:** [Tree preservation](https://www.wirral.gov.uk/planning-and-building/tree-preservation)
- **Flintshire County Council:** [Trees in Flintshire](https://www.flintshire.gov.uk/en/LeisureAndTourism/Countryside-and-Coast/Trees.aspx)
- **Wrexham County Borough Council:** [Conservation areas](https://www.wrexham.gov.uk/service/conservation-areas) · [Planning and building control](https://www.wrexham.gov.uk/services/planning-and-building-control)

### Conservation areas and council rules (checked 1 January 2027)

- [`data/conservation-areas.csv`](data/conservation-areas.csv): 175 rows covering 176 conservation areas, with a council link for each

| Council | Conservation areas listed |
|---|---:|
| Cheshire West and Chester | 95 |
| Wirral | 26 |
| Flintshire | 32 |
| Wrexham | 23 |

- [`data/council-tree-rules.csv`](data/council-tree-rules.csv): each council's tree order page, map and notice period
- [Notes on sources and counts](data/TREE-RULES-README.md)

Boundaries change, so check the council's own map before you cut a tree.

---

## 3. Four-Season Exterior Maintenance Checklist (Cheshire, Wirral & North Wales)

Full structured data lives in [`data/cheshire-seasonal-maintenance.json`](data/cheshire-seasonal-maintenance.json).

[`data/maintenance-schedule-by-month.csv`](data/maintenance-schedule-by-month.csv) marks 14 gutter, tree, garden and outside jobs for all 12 months. You can also [view it as an interactive chart](https://public.tableau.com/app/profile/chester.property.garden.maintenance/viz/CheshireandNorthWalesGutterTreeandGardenMaintenanceSchedule2027/MaintenanceSchedule).

- **Spring (Mar–May):** Post-winter gutter and downpipe clearance, ground-level roof tile & flashing check, driveway/patio washing, joint inspection for repointing, routine grass & border reset (with nesting checks before hedge cuts).
- **Summer (Jun–Aug):** Light hedge trimming after active-nest checks, pure-water solar panel cleaning, dry-weather cobble/patio repointing and fence timber treatment, keeping brambles off paths.
- **Autumn (Sep–Nov):** Post-leaf-fall gutter clearance before winter rain, formal beech/hornbeam/yew hedge trims, roof moss & pine-needle clearance, overgrown garden clearances.
- **Winter (Dec–Feb):** Overflowing gutter clearance, minor slipped-tile roof repairs, storm-damaged fence post/panel repairs, dormant fruit-tree pruning (e.g. apple trees) and dormant bramble clearance.

---

## 4. Practical UK Cost Guides & Real Local Examples

The checklists above pair with transparent, photo-led UK cost guides and real documented before-and-after job examples published by **[Chester Property & Garden Maintenance](https://cpagm.co.uk/)** (Co. No. 17143247, fully insured service-area team based in Chester, CH3, operating Mon–Sat 08:00–18:00, phone `07539 426062`):

### Cost & Timing Reference Guides
- [When to Cut Hedges in the UK (2027 Timing Guide)](https://cpagm.co.uk/guides/when-to-cut-hedges)
- [2027 UK Hedge Cutting Cost Guide](https://cpagm.co.uk/guides/hedge-cutting-cost)
- [2027 UK Tree Removal & Pruning Cost Guide](https://cpagm.co.uk/guides/tree-removal-cost)
- [2027 UK Gutter Cleaning Cost Guide](https://cpagm.co.uk/guides/gutter-cleaning-cost)
- [2027 UK Fence Painting & Treatment Cost Guide](https://cpagm.co.uk/guides/fence-painting-cost)
- [2027 UK Patio & Cobble Repointing Cost Guide](https://cpagm.co.uk/guides/patio-repointing-cost)
- [Chester Property & Garden Maintenance Starting Price Guide](https://cpagm.co.uk/prices)

### Documented Local Before-and-After Examples
- [Overgrown Walled Garden Cleared & Apple Tree Trimmed in Chester](https://cpagm.co.uk/case-studies/chester-garden-clearance-restoration)
- [Cobbled Driveway Repointed in Dodleston (Before, During & After)](https://cpagm.co.uk/case-studies/dodleston-cobbled-driveway-repointing)

---

## 5. Companion Open-Data Deposits & Interactive Charts

- **Figshare Permanent Archival Deposit (DOI):** [doi.org/10.6084/m9.figshare.35510809](https://doi.org/10.6084/m9.figshare.35510809) ([Dataset page](https://figshare.com/articles/dataset/UK_and_Cheshire_Hedge-Cutting_and_Bird-Nesting_Season_Legal_Reference_Dataset_Wildlife_Countryside_Act_1981_/35510809))
- **Figshare, second dataset (DOI):** [doi.org/10.6084/m9.figshare.35535340](https://doi.org/10.6084/m9.figshare.35535340): conservation areas, tree order rules and the month-by-month maintenance schedule
- **Salesforce Tableau Public Interactive Calendar:** [UK & Cheshire Hedge-Cutting & Bird-Nesting Calendar 2026](https://public.tableau.com/app/profile/chester.property.garden.maintenance/viz/UKandCheshireHedge-CuttingandBird-NestingSeasonLegalCalendar2026/Sheet1)
- **Tableau Public maintenance schedule:** [Cheshire and North Wales Gutter, Tree and Garden Maintenance Schedule 2027](https://public.tableau.com/app/profile/chester.property.garden.maintenance/viz/CheshireandNorthWalesGutterTreeandGardenMaintenanceSchedule2027/MaintenanceSchedule)
- **Tableau Public nesting chart:** [Hedge Trimming and Bird Nesting Calendar 2027](https://public.tableau.com/app/profile/chester.property.garden.maintenance/viz/HedgeTrimmingandBirdNestingCalendar2027/HedgeNestingCalendar), showing 15 hedge-nesting birds by month. Data: BTO Research Report 762 (England, 2011-21).
- **Tableau Public tree rules chart:** [Cheshire, Wirral, Flintshire and Wrexham Tree Work Rules 2027](https://public.tableau.com/app/profile/chester.property.garden.maintenance/viz/CheshireWirralFlintshireandWrexhamTreeWorkRules2027/TreeWorkRules), showing 176 conservation areas and the notice each council needs. Built from [`data/conservation-areas.csv`](data/conservation-areas.csv) and [`data/council-tree-rules.csv`](data/council-tree-rules.csv).

---

## Repository Structure

```text
.
├── data/
│   ├── wildlife-hedge-rules.json          # Statutory UK bird-nesting, TPO & hedge-species rules
│   ├── cheshire-seasonal-maintenance.json # 4-season exterior maintenance calendar
│   ├── hedge-calendar-by-month.csv        # Species by month, built from the JSON
│   ├── seasonal-tasks.csv                 # Seasonal tasks, built from the JSON
│   ├── conservation-areas.csv             # Conservation areas in four council areas
│   ├── council-tree-rules.csv             # Tree order pages, maps and notice periods
│   ├── maintenance-schedule-by-month.csv  # 14 jobs marked for all 12 months
│   └── TREE-RULES-README.md               # Sources and counts for the three tables above
├── printable/                             # A4 calendar, slide deck and share image
├── scripts/
│   ├── build-csv.mjs                      # Rebuilds the CSV files
│   └── check-season.mjs                   # Zero-dependency Node.js monthly checker CLI
├── LICENSE                                # MIT License
└── README.md
```

## Contributing & Licence

Pull requests adding local council TPO links or seasonal horticultural notes for North West England and North Wales are welcome. Released under the [MIT License](LICENSE).
