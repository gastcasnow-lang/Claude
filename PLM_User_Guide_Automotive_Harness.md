# PLM User Guide - Automotive Harness Design

## Product Lifecycle Management System
### Complete User Guide for Harness Engineering

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [System Overview](#2-system-overview)
3. [PLM Objects Overview](#3-plm-objects-overview)
4. [REF - Reference Objects](#4-ref---reference-objects)
5. [PDEF - Product Definition](#5-pdef---product-definition)
6. [PREA - Pre-Release Area](#6-prea---pre-release-area)
7. [ECO - Engineering Change Order](#7-eco---engineering-change-order)
8. [Workflow & Lifecycle States](#8-workflow--lifecycle-states)
9. [Integration with CATIA](#9-integration-with-catia)
10. [Harness Drawing & TIFF Files](#10-harness-drawing--tiff-files)
11. [System Integration Architecture](#11-system-integration-architecture)
12. [Step-by-Step Procedures](#12-step-by-step-procedures)
13. [Troubleshooting](#13-troubleshooting)

---


## 1. Introduction

This guide provides comprehensive instructions for using the PLM (Product Lifecycle Management)
system in the context of automotive electrical harness design and manufacturing.

### Purpose
- Manage harness product data throughout its lifecycle
- Control engineering changes formally
- Ensure traceability from design to production
- Integrate with CAD tools (CATIA) and documentation systems (TIFF drawings)

### Target Users
- Harness Design Engineers
- Product Data Managers
- Change Management Teams
- Manufacturing Engineers
- Quality Engineers

---

## 2. System Overview

### PLM Architecture for Harness

```
+------------------------------------------------------------------+
|                        PLM SYSTEM                                  |
|                                                                    |
|  +----------+    +----------+    +----------+    +----------+     |
|  |   REF    |    |   PDEF   |    |   PREA   |    |   ECO    |     |
|  | (Parts & |    | (Product |    | (Pre-     |    | (Change  |     |
|  | Referenc)|    | Definit.)|    | Release)  |    | Orders)  |     |
|  +----+-----+    +----+-----+    +----+-----+    +----+-----+     |
|       |               |               |               |           |
+------------------------------------------------------------------+
        |               |               |               |
        v               v               v               v
+------------------------------------------------------------------+
|              INTEGRATION LAYER (APIs / Connectors)                 |
+------------------------------------------------------------------+
        |               |               |
        v               v               v
+------------+   +------------+   +------------------+
|   CATIA    |   |  Capital/  |   | TIFF Drawing     |
| (3D Design)|   |  Zuken     |   | Repository       |
|            |   | (Schematic)|   | (2D Flat Drawing)|
+------------+   +------------+   +------------------+
```

---


## 3. PLM Objects Overview

### Object Relationships

```
                    +------------------+
                    |      ECO         |
                    | (Change Order)   |
                    +--------+---------+
                             |
                    Controls Changes To
                             |
              +--------------+--------------+
              |              |              |
              v              v              v
      +-------+----+  +-----+------+  +---+--------+
      |    REF     |  |    PDEF    |  |    PREA    |
      | (Reference)|  | (Product   |  | (Pre-      |
      |            |  | Definition)|  |  Release)  |
      +------+-----+  +-----+------+  +-----+------+
             |               |               |
             |        Contains               |
             |               |               |
             v               v               v
      +------+-----+  +-----+------+  +-----+------+
      | Part Data  |  |  Harness   |  | Prototype  |
      | Connector  |  |  BOM &     |  | Build &    |
      | Terminal   |  |  Structure |  | Validation |
      | Wire Spec  |  |            |  |            |
      +------------+  +------------+  +------------+
```

### Object Naming Convention

| Object | Format | Example |
|--------|--------|---------|
| REF | REF-[Project]-[Number]-[Rev] | REF-VW370-001234-A |
| PDEF | PDEF-[Project]-[Module]-[Rev] | PDEF-VW370-FH01-B |
| PREA | PREA-[Project]-[Phase]-[Number] | PREA-VW370-PH2-0012 |
| ECO | ECO-[Year]-[Sequence] | ECO-2024-004521 |

---


## 4. REF - Reference Objects

### 4.1 What is a REF?

A **REF** (Reference) is the master record for any individual component or part in the PLM system.
Every physical item that appears in a harness has a REF associated with it.

### 4.2 Types of REF Objects in Harness

| REF Type | Description | Example |
|----------|-------------|---------|
| Connector | Housing for terminals | 32-pin ECU connector |
| Terminal | Metal contact pins | Female crimp terminal 0.5mm |
| Wire | Conductor specification | FLRY-B 0.35mm² Red |
| Seal | Waterproofing element | Single wire seal 1.2mm |
| Grommet | Pass-through protection | Firewall grommet 45mm |
| Tape | Bundling material | Cloth tape 19mm |
| Tube | Protection tubing | Corrugated tube 10mm |
| Clip/Fastener | Routing attachment | Push-in clip 6.5mm hole |
| Splice | Wire junction | Ultrasonic splice 4-way |
| Fuse | Circuit protection | Mini fuse 15A |

### 4.3 How to Create a REF

#### Step-by-Step:

1. **Login** to PLM system
2. **Navigate** to: `Create > New Object > REF`
3. **Fill in mandatory fields:**

```
+------------------------------------------+
|         CREATE NEW REF                    |
|------------------------------------------|
| Part Number:    [Auto-generated]         |
| Description:    [_____________________]  |
| Type:           [Connector v]            |
| Supplier:       [_____________________]  |
| Supplier PN:    [_____________________]  |
| Material:       [_____________________]  |
| Weight (g):     [_____]                  |
| Status:         [Draft]                  |
| Project:        [VW370 v]               |
|                                          |
| [Attach Datasheet]  [Save]  [Cancel]    |
+------------------------------------------+
```

4. **Attach** supplier datasheet (PDF)
5. **Classify** the part (component family tree)
6. **Submit** for approval

### 4.4 REF Lifecycle States

```
[Draft] --> [In Review] --> [Released] --> [Obsolete]
                |                              ^
                v                              |
           [Rejected]              [via ECO only]
```

### 4.5 REF Attributes for Harness Components

| Attribute | Description | Mandatory |
|-----------|-------------|-----------|
| Part Number | Unique identifier | Yes |
| Description | Part description (EN/DE) | Yes |
| Supplier | Component manufacturer | Yes |
| Category | Classification family | Yes |
| Wire Gauge | For wire REFs (mm²) | Conditional |
| Color Code | Wire/component color | Conditional |
| Temperature Range | Operating temp | Yes |
| IP Rating | Ingress protection | Conditional |
| Drawing Reference | Associated 2D drawing | No |

---


## 5. PDEF - Product Definition

### 5.1 What is a PDEF?

A **PDEF** (Product Definition) represents the complete definition of a harness product.
It is the container that holds:
- Bill of Materials (BOM)
- Product structure (parent/child relationships)
- Configuration rules (variants/options)
- Associated documents and drawings

### 5.2 PDEF Structure for a Harness

```
PDEF: Front Harness Assembly (PDEF-VW370-FH01-B)
|
+-- Sub-Assembly: Engine Bay Branch
|   +-- REF: Connector X1 (32-pin ECU)
|   +-- REF: Wire FLRY-B 0.35 Red (Circuit: KL15)
|   +-- REF: Wire FLRY-B 0.5 Blue (Circuit: Sensor_1)
|   +-- REF: Grommet Firewall
|   +-- REF: Tape Cloth 19mm
|
+-- Sub-Assembly: Cockpit Branch
|   +-- REF: Connector X2 (BCM 48-pin)
|   +-- REF: Connector X3 (Fuse Box)
|   +-- REF: Wire FLRY-B 1.0 Brown (Circuit: KL31)
|   +-- REF: Splice SP01 (4-way ground)
|
+-- Sub-Assembly: Door Feed Branch
|   +-- REF: Connector X4 (Door pass-through)
|   +-- REF: Wire FLRY-B 0.35 Green (Circuit: Window_LF)
|   +-- REF: Corrugated Tube 13mm
|   +-- REF: Clip C-type 6.5mm (x12)
|
+-- Documents:
    +-- 2D Drawing (TIFF) --> Drawing_FH01_RevB.tiff
    +-- 3D Routing (CATIA) --> FH01_3D_Route.CATProduct
    +-- Schematic (Capital) --> FH01_Logical.xml
```

### 5.3 How to Create a PDEF

#### Step-by-Step:

1. **Navigate** to: `Create > New Object > PDEF`
2. **Define header information:**

```
+--------------------------------------------------+
|         CREATE NEW PDEF                           |
|--------------------------------------------------|
| PDEF Number:     [Auto / Manual]                 |
| Title:           [Front Harness Assy - VW370]    |
| Project:         [VW370 v]                       |
| Vehicle Line:    [SUV Platform v]               |
| Harness Type:    [Main Body v]                  |
|                  [Engine] [Body] [Door] [Roof]   |
| Variant Config:  [Base / Option packages]        |
| Target SOP:      [2025-Q3]                       |
|                                                  |
|  [Create Structure]  [Import BOM]  [Cancel]     |
+--------------------------------------------------+
```

3. **Build product structure:**
   - Add sub-assemblies (branches)
   - Assign REF objects to each branch
   - Define quantities per circuit

4. **Associate documents:**
   - Link CATIA 3D routing file
   - Link 2D TIFF drawing
   - Link schematic from Capital/Zuken

5. **Set variant rules** (150% BOM → 100% BOM):
   - Define which circuits apply to which options
   - Example: "Heated Seats" option adds circuits HS_L, HS_R

6. **Submit** for review

### 5.4 PDEF Lifecycle States

```
[In Work] --> [Frozen] --> [Released] --> [Production]
     ^            |                            |
     |            v                            v
     +----[Rework Required]            [End of Life]
```

### 5.5 BOM Management in PDEF

| Column | Description | Example |
|--------|-------------|---------|
| Item | Line number | 10, 20, 30... |
| REF Number | Part reference | REF-VW370-001234 |
| Description | Part name | FLRY-B 0.35 Red |
| Qty | Quantity needed | 3.5m |
| Unit | Unit of measure | m, pcs, kg |
| Variant | Option code | Base / PR-4A3 |
| Find Number | Position on drawing | F12 |

---


## 6. PREA - Pre-Release Area

### 6.1 What is a PREA?

A **PREA** (Pre-Release Area) manages the transition from design to manufacturing.
It handles prototype builds, validation activities, and pre-production approval.

### 6.2 PREA Purpose

- Validate harness design before mass production
- Track prototype builds (A/B/C samples)
- Manage test and validation results
- Gate review before production release

### 6.3 PREA Phases

```
+--------+     +---------+     +---------+     +-----------+
| Phase 1|     | Phase 2 |     | Phase 3 |     | Phase 4   |
| A-Sample| --> | B-Sample| --> | C-Sample| --> | Production|
| (Concept|     | (Design |     | (Process|     | (SOP      |
|  Valid.)|     |  Valid.)|     |  Valid.)|     |  Release) |
+--------+     +---------+     +---------+     +-----------+
    |               |               |               |
    v               v               v               v
 Handmade       Soft Tool       Hard Tool       Series
 Prototype      Prototype       Pre-Series      Production
```

### 6.4 How to Create a PREA

#### Step-by-Step:

1. **Navigate** to: `Create > New Object > PREA`
2. **Fill in details:**

```
+--------------------------------------------------+
|         CREATE NEW PREA                           |
|--------------------------------------------------|
| PREA Number:     [Auto-generated]                |
| Linked PDEF:     [PDEF-VW370-FH01-B  v]        |
| Phase:           [A-Sample v]                    |
| Build Quantity:  [5]                             |
| Build Date:      [2024-06-15]                    |
| Plant:           [Wolfsburg v]                  |
| Purpose:         [Fit check & electrical test]   |
|                                                  |
| Required Tests:                                  |
| [x] Electrical continuity                        |
| [x] Dimensional check                           |
| [x] Clip force verification                     |
| [ ] Environmental (temp cycle)                   |
| [ ] Vibration test                               |
|                                                  |
|  [Create]  [Link ECO]  [Cancel]                 |
+--------------------------------------------------+
```

3. **Attach test plan** documents
4. **Link** to the PDEF (product definition)
5. **Assign** responsible engineer
6. **Track** build progress and test results

### 6.5 PREA Deliverables Checklist

| Deliverable | Phase A | Phase B | Phase C |
|-------------|---------|---------|---------|
| Fit Check Report | Required | Required | Required |
| Electrical Test | Required | Required | Required |
| Weight Measurement | Optional | Required | Required |
| Clip Force Test | - | Required | Required |
| Temperature Cycling | - | Optional | Required |
| Vibration Test | - | - | Required |
| Process Capability (Cpk) | - | - | Required |
| PPAP Documentation | - | - | Required |

### 6.6 PREA Status Tracking

```
[Created] --> [Build Initiated] --> [Build Complete] --> [Testing] --> [Approved/Rejected]
                                                                           |
                                                                           v
                                                                    [Release to ECO]
```

---


## 7. ECO - Engineering Change Order

### 7.1 What is an ECO?

An **ECO** (Engineering Change Order) is the formal process to modify any released product data.
No changes to released REFs or PDEFs can happen without an approved ECO.

### 7.2 When is an ECO Needed?

| Scenario | Example | ECO Required? |
|----------|---------|---------------|
| Add new circuit | New sensor wire | Yes |
| Change wire gauge | 0.35mm² to 0.5mm² | Yes |
| Replace connector | Supplier change | Yes |
| Update routing | Reroute around new component | Yes |
| Fix drawing error | Typo correction | Yes (minor ECO) |
| Add prototype build | New A-sample | No (PREA only) |
| Draft object edit | Unreleased part | No |

### 7.3 ECO Workflow

```
+----------+    +----------+    +----------+    +----------+    +----------+
| Initiate |    | Analyze  |    | Approve  |    | Implement|    |  Close   |
|          | -> | Impact   | -> |          | -> |          | -> |          |
| Engineer |    | All Depts|    | CCB/Gate |    | Execute  |    | Verify   |
+----------+    +----------+    +----------+    +----------+    +----------+
     |               |               |               |               |
     v               v               v               v               v
  Fill ECO      Check impact     Review by:    - Update REFs     Sign-off
  Form          on:              - Design       - Update PDEF    & archive
  Attach        - Cost           - Quality      - New TIFF       old revision
  reason        - Weight         - Manufact.    - Update CATIA
  code          - Timing         - Purchasing   - Notify plant
                - Other harness  - Customer
```

### 7.4 How to Create an ECO

#### Step-by-Step:

1. **Navigate** to: `Create > New Object > ECO`
2. **Fill in ECO form:**

```
+----------------------------------------------------------+
|         CREATE NEW ECO                                    |
|----------------------------------------------------------|
| ECO Number:       [Auto-generated: ECO-2024-XXXXX]       |
| Title:            [Add heated seat circuits to FH01]      |
| Priority:         [Normal v]  [Urgent] [Emergency]       |
| Reason Code:      [Design Improvement v]                 |
|                   [Cost Reduction]                        |
|                   [Quality Issue]                         |
|                   [Customer Request]                      |
|                   [Supplier Change]                       |
|                   [Regulatory Compliance]                 |
|                                                          |
| Affected Objects:                                        |
| +------+------------------+--------+--------+           |
| | Type | Object           | From   | To     |           |
| +------+------------------+--------+--------+           |
| | PDEF | PDEF-VW370-FH01  | Rev B  | Rev C  |           |
| | REF  | REF-VW370-005678 | (new)  | Rev A  |           |
| | REF  | REF-VW370-005679 | (new)  | Rev A  |           |
| +------+------------------+--------+--------+           |
|                                                          |
| Description of Change:                                   |
| [Add 2 new circuits for heated seat option PR-4A3.      |
|  New connector X15 added to cockpit branch.             |
|  Wire length increase: +0.8m total]                     |
|                                                          |
| Implementation Date: [2024-09-01]                        |
| Effectivity:         [From VIN: WVWZZZ3CZXE100500]      |
|                                                          |
|  [Submit for Review]  [Save Draft]  [Cancel]            |
+----------------------------------------------------------+
```

3. **Attach supporting documents:**
   - Red-line drawing (marked-up TIFF)
   - Updated schematic
   - Cost impact analysis
   - Weight delta report

4. **Route for approval** (automatic based on impact)
5. **Implement** changes after approval
6. **Close** ECO with verification

### 7.5 ECO Approval Matrix

| Impact Level | Approvers Required |
|-------------|-------------------|
| Minor (drawing correction) | Design Lead only |
| Standard (add/remove parts) | Design + Quality + Manufacturing |
| Major (new connector/branch) | Design + Quality + Manufacturing + Customer + Purchasing |
| Critical (safety relevant) | All above + Homologation + Legal |

### 7.6 ECO Lifecycle States

```
[Draft] --> [Submitted] --> [Impact Analysis] --> [CCB Review] --> [Approved] --> [In Implementation] --> [Closed]
                                    |                    |
                                    v                    v
                              [More Info Needed]   [Rejected]
```

---


## 8. Workflow & Lifecycle States

### 8.1 Overall PLM Workflow for Harness Development

```
PHASE 1: CONCEPT                    PHASE 2: DEVELOPMENT
+---------------------------+       +---------------------------+
| 1. Create REFs for new    |       | 5. Build PDEF structure   |
|    components             |       | 6. Add BOM items          |
| 2. Classify & approve     |       | 7. Link 3D from CATIA     |
|    REFs                   |       | 8. Create 2D TIFF drawing |
| 3. Initial PDEF created   |       | 9. PREA Phase A (proto)   |
| 4. Schematic from Capital |       | 10. Validate & iterate    |
+---------------------------+       +---------------------------+
            |                                   |
            v                                   v
PHASE 3: VALIDATION                 PHASE 4: PRODUCTION
+---------------------------+       +---------------------------+
| 11. PREA Phase B/C        |       | 15. Release PDEF          |
| 12. Testing & reports     |       | 16. Release drawings      |
| 13. ECO for design fixes  |       | 17. Transfer to MES/ERP   |
| 14. Final design freeze   |       | 18. Series production     |
+---------------------------+       +---------------------------+
```

### 8.2 State Transition Rules

| From State | To State | Condition |
|-----------|----------|-----------|
| Draft | In Review | All mandatory fields filled |
| In Review | Released | All approvals obtained |
| Released | Under Change | ECO created and approved |
| Under Change | Released (new rev) | ECO implementation complete |
| Released | Obsolete | Replacement available + ECO |

### 8.3 Revision Management

```
Rev A  ----ECO-2024-001----> Rev B  ----ECO-2024-045----> Rev C
(Initial)                    (Add circuit)                 (Fix routing)

Each revision:
- Gets new TIFF drawing version
- Updates CATIA 3D model
- Updates BOM in PDEF
- All tracked via ECO
```

---


## 9. Integration with CATIA

### 9.1 CATIA and PLM Connection

CATIA (Computer Aided Three-dimensional Interactive Application) is used for:
- 3D harness routing in the vehicle digital mockup (DMU)
- Flattening (3D to 2D conversion)
- Nailboard generation
- Clash detection with other vehicle components

### 9.2 Integration Architecture

```
+------------------+          +------------------+
|      CATIA       |          |       PLM        |
|                  |  <---->  |                  |
| - 3D Routing     | VPM/ENOV | - PDEF (BOM)    |
| - DMU Context    | IA Link  | - REF (Parts)   |
| - Flattening     |          | - ECO (Changes) |
| - CATProduct     |          | - Documents     |
+--------+---------+          +--------+---------+
         |                             |
         |    Check-in / Check-out     |
         +-----------------------------+
         |
         v
+------------------+
| CATIA Files in   |
| PLM Vault:       |
| - .CATProduct    |
| - .CATPart       |
| - .CATDrawing    |
| - .cgr           |
+------------------+
```

### 9.3 How CATIA Integrates with PLM

#### Check-Out Process (CATIA → Local):
1. Open CATIA with PLM connector (VPM/ENOVIA)
2. Search for harness product in PLM
3. Select `Check-Out` → downloads latest revision to local workspace
4. Modify 3D routing in vehicle context
5. Run clash detection
6. Save locally

#### Check-In Process (Local → PLM):
1. Validate 3D model (no errors)
2. Select `Check-In` in CATIA PLM toolbar
3. Add revision comment
4. PLM stores new version in vault
5. Links automatically update in PDEF

### 9.4 CATIA Harness Design Workbench

```
CATIA Electrical Harness Module:
+-------------------------------------------------------+
|  Vehicle DMU (Digital Mock-Up)                         |
|                                                       |
|  [3D Harness Route]                                   |
|       |                                               |
|       +-- Branch 1 (Engine Bay)                       |
|       |     Wire bundle diameter: 22mm                |
|       |     Protection: Corrugated tube               |
|       |     Clips: C1, C2, C3                        |
|       |                                               |
|       +-- Branch 2 (Cockpit)                         |
|       |     Wire bundle diameter: 15mm                |
|       |     Protection: Tape wrap                     |
|       |     Clips: C4, C5                            |
|       |                                               |
|       +-- Branch 3 (Door Feed)                       |
|             Wire bundle diameter: 8mm                 |
|             Protection: Convoluted tube               |
|             Clips: C6, C7, C8                        |
+-------------------------------------------------------+
```

### 9.5 CATIA to PLM Data Flow

| CATIA Data | PLM Object | Direction |
|-----------|-----------|-----------|
| CATProduct (3D assembly) | PDEF document link | Bi-directional |
| Connector positions | REF attributes | CATIA → PLM |
| Wire lengths (calculated) | PDEF BOM quantities | CATIA → PLM |
| Bundle diameters | PDEF specifications | CATIA → PLM |
| Clip positions | REF + find numbers | CATIA → PLM |
| Part numbers | REF lookup | PLM → CATIA |
| BOM structure | Product tree | PLM → CATIA |

### 9.6 Flattening (3D to 2D)

```
           CATIA 3D Model                    2D Flat Drawing
+-----------------------------+      +-----------------------------+
|                             |      |                             |
|     [Vehicle Context]       |      |    [Nailboard / Formboard] |
|                             |      |                             |
|    ___/---\___              |      |  X1----+----+----X2         |
|   /    |     \   3D Route   | ---> |        |    |              |
|  X1    X3     X2            |      |        X3   +----X4        |
|   \    |     /              |      |                             |
|    \___X4___/               |      |  Dimensions, bend radii,   |
|                             |      |  connector positions shown  |
+-----------------------------+      +-----------------------------+
                                              |
                                              v
                                     Export as TIFF file
                                     Store in PLM vault
```

---


## 10. Harness Drawing & TIFF Files

### 10.1 What is the TIFF Drawing?

The **TIFF** (Tagged Image File Format) is the standard format used to store and distribute
2D harness flat drawings (nailboard/formboard drawings). These are the manufacturing documents
used on the production floor.

### 10.2 Why TIFF?

- Industry standard for archival drawings
- Lossless compression (no quality degradation)
- Supports large format drawings (A0, A1 size)
- Easily printed at production stations
- Version controlled in PLM vault
- Non-editable (ensures drawing integrity on shop floor)

### 10.3 TIFF Drawing Content

```
+------------------------------------------------------------------+
|  HARNESS 2D FLAT DRAWING (TIFF)                                   |
|------------------------------------------------------------------|
|                                                                    |
|  [Title Block]           [Revision History]                        |
|  Part: FH01-VW370       Rev A: Initial release                    |
|  Rev: B                  Rev B: Add circuit KL15_2                 |
|  Date: 2024-05-20       ECO: ECO-2024-004521                     |
|  Drawn by: J.Smith                                                |
|                                                                    |
|  [Main Drawing Area - Nailboard Layout]                           |
|                                                                    |
|   X1(32p)                                                         |
|   |                                                                |
|   |-- Branch A (Tape, L=450mm, D=22mm)                           |
|   |        |                                                       |
|   |        +-- X3(4p) [Sensor connector]                          |
|   |        |   Wire: BN/WH 0.35 (L=1200mm)                       |
|   |        |                                                       |
|   |        +-- SP01 [Splice, 4-way]                               |
|   |                                                                |
|   |-- Branch B (Convoluted tube, L=800mm, D=15mm)                |
|   |        |                                                       |
|   |        +-- X2(48p) [BCM connector]                            |
|   |                                                                |
|   |-- Branch C (Tape, L=600mm, D=8mm)                            |
|            |                                                       |
|            +-- X4(12p) [Door feed connector]                      |
|                                                                    |
|  [Detail Views]     [Wire List Table]    [Connector Pin-Out]      |
|  - Splice detail    - Circuit / Wire /   - X1: Pin 1 = KL30      |
|  - Grommet detail     From-To / Length   - X1: Pin 2 = KL15      |
|  - Clip positions   - Color / Gauge      - X1: Pin 3 = CAN_H    |
|                                                                    |
|  [Notes & Specifications]                                         |
|  - Tape direction arrows                                          |
|  - Critical dimensions                                            |
|  - Test specifications                                            |
+------------------------------------------------------------------+
```

### 10.4 TIFF Generation Workflow

```
Source Tools                   Process                    Output
+------------+                                      +-------------+
| CATIA 3D   |---> Flatten --> Export DXF/DWG -+--> | TIFF File   |
+------------+                                 |    | (Drawing)   |
                                               |    +------+------+
+------------+                                 |           |
| Capital /  |---> Generate --> Wire List  ----+           |
| Zuken      |     Tables      Connector       |           v
+------------+                 Pin-outs        |    +------+------+
                                               |    | PLM Vault   |
+------------+                                 |    | (Versioned) |
| Manual CAD |---> Add details, title block ---+    +-------------+
| (AutoCAD)  |    dimensions, notes
+------------+

Final TIFF Resolution: 400 DPI (minimum for A0 print quality)
Color Mode: Black & White (1-bit) or Grayscale
File Size: Typically 5-50 MB per sheet
```

### 10.5 Storing TIFF in PLM

#### Step-by-Step:

1. **Generate** final drawing from CAD tool
2. **Export** as TIFF format (400 DPI, CCITT Group 4 compression)
3. **Navigate** in PLM to the associated PDEF
4. **Select**: `Documents > Attach > Drawing`
5. **Upload** TIFF file

```
+--------------------------------------------------+
|  ATTACH DRAWING TO PDEF                           |
|--------------------------------------------------|
| PDEF:           PDEF-VW370-FH01-B                |
| Document Type:  [2D Drawing v]                   |
| Format:         [TIFF v]                         |
| File:           [Browse...] Drawing_FH01_B.tiff  |
| Sheet:          [1 of 3]                         |
| Drawing Number: [DRW-VW370-FH01]                 |
| Revision:       [B]                              |
| ECO Reference:  [ECO-2024-004521]                |
|                                                  |
|  [Upload & Link]  [Cancel]                       |
+--------------------------------------------------+
```

6. **Link** to PDEF as official manufacturing drawing
7. **Release** drawing revision (requires approval)

### 10.6 TIFF Drawing Revision Control

```
Drawing_FH01_RevA.tiff  --> Released 2024-01-15 (Initial)
Drawing_FH01_RevB.tiff  --> Released 2024-05-20 (ECO-2024-004521)
Drawing_FH01_RevC.tiff  --> In Work  2024-08-xx (ECO-2024-007890)

Rule: Only ONE revision is "Released" at any time.
      Previous revisions are automatically set to "Superseded".
      Shop floor always sees LATEST released TIFF only.
```

---


## 11. System Integration Architecture

### 11.1 Complete System Landscape

```
+------------------------------------------------------------------+
|                    AUTOMOTIVE HARNESS ECOSYSTEM                     |
+------------------------------------------------------------------+
|                                                                    |
|  +-----------+     +-----------+     +-----------+                |
|  | Customer  |     | OEM       |     | Supplier  |                |
|  | Portal    |     | Standards |     | Portal    |                |
|  +-----+-----+     +-----+-----+     +-----+-----+               |
|        |                  |                  |                     |
|        v                  v                  v                     |
|  +----------------------------------------------------------+    |
|  |                   PLM SYSTEM (Central Hub)                 |    |
|  |                                                            |    |
|  |  REF | PDEF | PREA | ECO | Documents | Workflows         |    |
|  +---+--------+--------+--------+--------+---+------+--------+   |
|      |        |        |        |            |      |             |
|      v        v        v        v            v      v             |
|  +------+ +------+ +------+ +------+ +-------+ +-------+        |
|  |CATIA | |Capital| |SAP   | |MES   | |Quality| |Archive|        |
|  |      | |/Zuken | |ERP   | |System| |System | |Server |        |
|  |3D CAD| |Schem. | |      | |      | |       | |(TIFF) |        |
|  +------+ +------+ +------+ +------+ +-------+ +-------+        |
|      |        |        |        |         |         |             |
|      v        v        v        v         v         v             |
|  3D Route  Logical   Purchase  Shop     Test     Long-term       |
|  Design    Design    Orders    Floor    Reports  Storage          |
|                      Costing   Control                            |
+------------------------------------------------------------------+
```

### 11.2 Data Flow Between Systems

```
+--------+                    +--------+                    +--------+
| Capital|                    |  PLM   |                    | CATIA  |
| /Zuken |                    |        |                    |        |
+---+----+                    +---+----+                    +---+----+
    |                             |                             |
    | 1. Logical schematic        |                             |
    |     (circuits, pins)        |                             |
    |---------------------------->|                             |
    |                             |                             |
    |                             | 2. REFs & part data         |
    |                             |---------------------------->|
    |                             |                             |
    |                             |    3. 3D routed harness     |
    |                             |<----------------------------|
    |                             |                             |
    |                             | 4. Wire lengths calculated  |
    |                             |<----------------------------|
    |                             |                             |
    | 5. Updated wire list        |                             |
    |<----------------------------|                             |
    |                             |                             |
    |                             | 6. Flatten 3D → 2D TIFF    |
    |                             |<----------------------------|
    |                             |                             |
    |                             |----+                        |
    |                             |    | 7. Store TIFF in vault |
    |                             |<---+                        |
    |                             |                             |
    |                             | 8. Release to ERP/MES      |
    |                             |----------->                 |
    |                             |         (SAP/MES)           |
```

### 11.3 Integration Points Summary

| From System | To System | Data Exchanged | Method |
|-------------|-----------|----------------|--------|
| Capital/Zuken | PLM | Circuit list, connectivity | XML/API |
| PLM | CATIA | Part library, BOM structure | VPM connector |
| CATIA | PLM | 3D files, wire lengths, bundle data | Check-in |
| CATIA | PLM (TIFF) | 2D flattened drawing | Export + Upload |
| PLM | SAP/ERP | Released BOM, part costs | Interface batch |
| PLM | MES | Work instructions, TIFF drawings | API/File share |
| PLM | Quality | Test specs, validation requirements | Workflow |
| Supplier | PLM | Datasheets, 3D models of connectors | Portal upload |

### 11.4 File Types in the Ecosystem

| File Type | Source | Purpose | Stored In |
|-----------|--------|---------|-----------|
| .CATProduct | CATIA | 3D harness assembly | PLM Vault |
| .CATPart | CATIA | Individual 3D components | PLM Vault |
| .CATDrawing | CATIA | 2D drawing (source) | PLM Vault |
| .tiff / .tif | CATIA/AutoCAD | 2D manufacturing drawing | PLM Vault + MES |
| .xml | Capital/Zuken | Logical schematic data | PLM Vault |
| .kbl | Capital | KBL harness format | PLM Vault |
| .pdf | Various | Reports, datasheets | PLM Vault |
| .xlsx | Various | Wire lists, BOMs | PLM Vault |
| .stp / .step | Supplier | 3D connector models | PLM Vault |

---


## 12. Step-by-Step Procedures

### 12.1 Procedure: Create a New Harness from Scratch

```
Step  Action                                  System        PLM Object
----  ------                                  ------        ----------
 1    Receive schematic from EE team          Capital       -
 2    Create/verify all component REFs        PLM           REF
 3    Create new PDEF for the harness         PLM           PDEF
 4    Import BOM from schematic               PLM/Capital   PDEF
 5    Open CATIA, load vehicle DMU            CATIA         -
 6    Route harness in 3D                     CATIA         -
 7    Define clip positions                   CATIA         -
 8    Run clash detection                     CATIA         -
 9    Check-in 3D model to PLM               CATIA/PLM     PDEF (doc)
10    Calculate wire lengths from 3D          CATIA         -
11    Update BOM with actual lengths          PLM           PDEF
12    Flatten 3D → 2D drawing                CATIA         -
13    Add details to 2D (title block, notes)  AutoCAD       -
14    Export as TIFF (400 DPI)                AutoCAD       -
15    Upload TIFF to PLM                      PLM           PDEF (doc)
16    Create PREA for A-sample                PLM           PREA
17    Build & test prototype                  Production    PREA
18    Update design if needed (via ECO)       PLM           ECO
19    Repeat for B/C samples                  PLM           PREA
20    Final release                           PLM           PDEF→Released
```

### 12.2 Procedure: Make a Change to Existing Harness

```
Step  Action                                  System        PLM Object
----  ------                                  ------        ----------
 1    Identify need for change                -             -
 2    Create ECO (fill reason, impact)        PLM           ECO
 3    Route ECO for impact analysis           PLM           ECO
 4    Get ECO approved                        PLM           ECO
 5    Check-out affected PDEF                 PLM           PDEF
 6    Create new REFs if needed               PLM           REF
 7    Modify BOM in PDEF                      PLM           PDEF
 8    Check-out 3D from PLM                   CATIA/PLM     -
 9    Modify 3D routing                       CATIA         -
10    Check-in updated 3D                     CATIA/PLM     PDEF (doc)
11    Re-flatten and generate new TIFF        CATIA/AutoCAD -
12    Upload new TIFF revision                PLM           PDEF (doc)
13    Verify changes complete                 PLM           ECO
14    Close ECO                               PLM           ECO
15    New revision of PDEF is Released        PLM           PDEF
16    Notify plant of new revision            PLM/MES       -
```

### 12.3 Procedure: Release a Drawing (TIFF) Update

```
Step  Action                                  Notes
----  ------                                  -----
 1    Ensure ECO is approved                  Cannot release without ECO
 2    Generate final TIFF from CAD            400 DPI, B&W, Group 4 compression
 3    Verify drawing content:
      - Title block correct?                  Check rev, date, signatures
      - Wire list matches BOM?                Cross-reference PLM BOM
      - Connector pin-outs correct?           Verify against schematic
      - Dimensions shown?                     Critical lengths marked
      - Notes complete?                       Process instructions included
 4    Upload TIFF to PLM (linked to PDEF)     Associate with correct revision
 5    Route for approval:
      - Design engineer sign-off              Creator verification
      - Checker sign-off                      Independent review
      - Design manager approval               Authority release
 6    Upon approval:
      - Drawing status → Released
      - Previous revision → Superseded
      - TIFF distributed to MES/shop floor    Automatic via integration
 7    Close associated ECO task                Mark implementation complete
```

---


## 13. Troubleshooting

### 13.1 Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| Cannot edit PDEF | Object is Released | Create ECO first, then modify |
| CATIA check-in fails | Naming conflict | Verify PLM naming convention |
| TIFF upload rejected | File size > limit | Optimize DPI or split sheets |
| ECO stuck in approval | Missing approver | Check workflow, reassign if absent |
| REF not found in CATIA | Not synchronized | Refresh PLM catalog in CATIA |
| BOM mismatch | Manual vs auto lengths | Re-import wire lengths from CATIA |
| Drawing version conflict | Multiple users editing | Use check-out lock mechanism |
| PREA cannot link to PDEF | PDEF not frozen | Advance PDEF to "Frozen" state first |

### 13.2 Best Practices

1. **Always check-out before editing** - Prevents conflicts
2. **Use ECO for ALL changes** to released objects - Ensures traceability
3. **Verify TIFF quality** before upload - Print test on A0 plotter
4. **Keep REF library clean** - Remove duplicates, maintain one source of truth
5. **Link documents properly** - Every PDEF should have: 3D (CATIA), 2D (TIFF), Schematic (XML)
6. **Follow naming conventions** - Consistent naming enables searchability
7. **Complete all mandatory fields** - Incomplete data blocks workflows
8. **Review BOM against schematic** - Before releasing, cross-check circuit count

### 13.3 Glossary

| Term | Definition |
|------|-----------|
| BOM | Bill of Materials - complete list of parts and quantities |
| CCB | Change Control Board - approval authority for ECOs |
| DMU | Digital Mock-Up - virtual vehicle assembly in CATIA |
| ERP | Enterprise Resource Planning (e.g., SAP) |
| KBL | Kabelbaumliste - harness standard exchange format |
| MES | Manufacturing Execution System |
| SOP | Start of Production |
| VPM | Virtual Product Management (CATIA-PLM connector) |
| PPAP | Production Part Approval Process |
| Cpk | Process Capability Index |
| FLRY | Automotive thin-wall wire standard (ISO 6722) |
| Nailboard | Manufacturing jig for harness assembly |
| Formboard | Full-size board with harness layout for production |

---

## Document Information

| Field | Value |
|-------|-------|
| Document Title | PLM User Guide - Automotive Harness |
| Version | 1.0 |
| Created | 2024 |
| Classification | Internal Use |
| Applicable Standards | VDA 4961, ISO 11442, LV 214 |

---

*End of Document*
