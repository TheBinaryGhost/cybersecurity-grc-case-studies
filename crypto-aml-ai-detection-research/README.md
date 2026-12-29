# Cryptocurrency AML & AI Detection Research (Asia Context)

**Domain:** Financial Crime Compliance (AML/CFT), Graph ML & Blockchain Analytics  
**Regulatory & Ethics Frameworks:** FATF Recommendation 15 & Red-Flag Indicators, APG Typologies, UNODC East/Southeast Asia Threat Reports, ESRC Research Ethics Framework, UK GDPR / DPA 2018, BCS Code of Conduct

*Note on source artifacts:* Synthesized from **both** the research plan (`.docx`) and the full 3,190-word research paper (legacy `.doc` parsed cleanly via macOS `textutil`). Cover sheets and academic identifiers were stripped.

---

## Executive Summary

Pseudonymous, programmable, cross-border value transfer—particularly via **stablecoins** and multi-chain ecosystems—has outpaced rule-based AML transaction monitoring. In East and Southeast Asia, UNODC (2024) documents illicit crypto flows intertwined with scam compounds, online gambling, underground banking, and transnational organized crime, exacerbated by divergent regulatory regimes across at least ten Asian jurisdictions (Paesano & Siron, 2022).

This literature-synthesis and design-oriented study evaluates the evolution of ML/GNN cryptocurrency AML methods—from tabular baselines to dynamic, heterogeneous, and subgraph-aware graph neural networks—and proposes a **seven-stage, temporally aware, graph-native, explainable, Asia-contextualized detection framework**.

---

## Literature Synthesis: Evolution of Detection Methods

| Era / Paradigm | Representative Works | Key Contribution / Takeaway |
| --- | --- | --- |
| **Early Baselines & Benchmarks** | Weber et al. (2019); Alarab et al. (2020a,b); Farrugia et al. (2020) | Introduced **Elliptic** (203,769 Bitcoin txns, 234,355 edges, 166 features, 49 timesteps); Random Forest matched early GCNs; XGBoost applied to Ethereum account graph (2,179 illicit / 2,502 normal) |
| **Label Scarcity & Representation Learning** | Lorenz et al. (2020); Cardoso et al. (2022); Lo et al. (2023) | Active learning with ~5% labels approached full supervision; **LaundroGraph** highlighted >95% false-positive rates in operational AML; **Inspection-L** combined DGI with supervised classification |
| **Temporal & Dynamic Graph Models** | Alarab & Prakoonwit (2023); Huang et al. (2023); Wei et al. (2023); Mohan et al. (2023); Wan & Li (2024); Xiao & Yin (2025); Lin et al. (2026) | Sequential/evolving graph architectures (TGCN-LSTM, **Balanced-BiEGCN**, **ChronoWave-GNN**) captured temporal dynamics and severe imbalance better than static snapshots |
| **Heterogeneous, Subgraph & Multi-View** | Hyun et al. (2023); Cheng et al. (2023); Bellei et al. (2024); Johannessen & Jullum (2025); Poon et al. (2025) | **Elliptic2** (121,810 labeled subgraphs in ~49M background nodes) reframed AML from single-node classification to **laundering subgraph/group detection** |

---

## Five Structural Limitations Identified

1. **Dataset Concentration & Generalizability:** Over-reliance on Bitcoin's Elliptic dataset ignores stablecoins, DeFi protocols, cross-chain hopping, and multi-jurisdictional flows.
2. **Label Scarcity & Class Imbalance:** Only ~2% of Elliptic nodes are labeled illicit and ~77% are unlabeled; accuracy/F1 optimize poorly under imbalance—**PR-AUC** and **precision@top-k** better match fixed investigator alert budgets (>95% false-positive problem noted in Cardoso et al., 2022).
3. **Concept Drift & Temporal Validity:** Weber et al. (2019) showed performance degradation after an external dark-market shutdown; most temporal papers still lack prospective concept-drift evaluations.
4. **Compliance-Grade Explainability:** Models optimize classification metrics without generating uncertainty estimates, evidence narratives, or regulator-defensible SAR justifications (Pocher et al., 2023).
5. **Lack of Regional Specificity:** Technical benchmarks fail to encode Asia-specific risk typologies (regulatory arbitrage, offshore VASPs, scam-compound laundering, underground banking, stablecoin dominance).

---

## Proposed Seven-Stage Framework (Conceptual Design)

```mermaid
flowchart LR
    S1["1. Multi-Chain & OSINT<br/>Data Ingestion"] --> S2["2. Address Clustering<br/>& Entity Enrichment"]
    S2 --> S3["3. Heterogeneous Temporal<br/>Graph Construction"]
    S3 --> S4["4. Typology-Aware<br/>Subgraph & Feature Eng."]
    S4 --> S5["5. Ensemble AI Detection<br/>(Active/Self-Supervised)"]
    S5 --> S6["6. Calibrated Risk Scoring<br/>(Top-k Alert Budget)"]
    S6 --> S7["7. Explainable SAR<br/>Narrative & Human Review"]
```

Asia-specific adaptations (offshore VASP exposure, stablecoin rails, cross-border layering, regional typology flags per FATF/APG/UNODC) are integrated across every stage rather than treated as post-hoc heuristics.

---

## Ethics, Limitations & Validation Status

- **Experimental implementation status:** *Conceptual / design-oriented research — no live AML model or proprietary exchange dataset was trained or tested.* Empirical PR-AUC/FPR figures for the proposed framework are **Not reported in source artifact**.
- **Privacy & De-biasing:** Secondary literature only; no deanonymization of private individuals; mandatory human-in-the-loop review before flagging accounts to mitigate false positives and financial exclusion.
- **Privacy coins & encrypted off-chain channels:** Explicitly noted as out-of-scope blind spots for public-ledger analytics.
