# r/OSINT

**Title:** Free, keyless MCP server joining 229 US public-record datasets (SEC, FDA, OFAC, SAM, HHS-OIG, courts, lobbying) + 50 curated registers

**Body:**

Sharing a research tool I maintain. MORVS is a keyless read-only MCP server
(`https://api.morvs.ai/mcp`) and REST API over US public records, built for
cross-agency entity timelines.

**What's joined:** SEC EDGAR filings, FDA recalls, OFAC sanctions, SAM exclusions,
HHS-OIG exclusions, DOJ and CFPB enforcement, federal contracts, lobbying
disclosures, FINRA short interest and fails-to-deliver, federal court dockets,
NHTSA, EPA, OSHA, MSHA, CMS, FAA, FMCSA, USAspending — 229 datasets, ~70.8M indexed
rows.

**Curated accountability registers (50):** Drone Register, California Data Broker
Register, US Forced Labor (UFLPA) Register, PFAS Drinking-Water Register,
Government Data Demand Register, License Plate Reader Register, Mass Lawsuit (MDL)
Register, Surveillance Orders, Judgment Fund, Forfeiture Money, Self-Driving
Crashes, Prediction Markets, Election Equipment, Data Breach Notices, Sanctuary
Records, Police Grants, Border Force, Ukraine Money, Pay-to-Play, Foreign Agents
(FARA), Inaugural Donors, Super PAC Donors, Closed to Machines, Genetic Privacy
Ledger, Detention Ledger, 287(g) Wave, SpyLedger, DarkRegister and more.

**Fastest ways to use it:**

```bash
# entity resolve
curl -s "https://api.morvs.ai/api/v1/resolve?q=Pfizer"
# cross-agency risk compare
curl -s "https://api.morvs.ai/api/v1/compare/risk?a=Boeing&b=Lockheed+Martin"
# lobbying by issue code
curl -s "https://api.morvs.ai/api/v1/lobbying/issue/HCR"
```

Browser demo with copy-paste curl: https://morvs.ai/api/mcp/
OpenAPI (238 paths): https://api.morvs.ai/openapi.json
Registers index: https://morvs.ai/voidly/datasets.json

**Provenance and limits (read these before citing):**
- Every record returns the source URL, access date and originating agency. Cite
  those, not the tool.
- Several indexes are partial local copies — **no match is not clearance**; confirm
  sanctions and debarments on OFAC, SAM.gov and HHS-OIG directly.
- Institution-level only: officers appear in filings as filed, but the bundled
  skills summarize at the issuer level and avoid personal details on private
  individuals.
- Freshness varies: `dataset_freshness` reports the last refresh per dataset. One
  dataset (USPTO patents) is empty right now; eight slugs are stale since May 2026
  (FSIS, OFLC, OSHA severe injuries, SBA PPP, CFPB enforcement, CMS doctors,
  DOJ ATR, research misconduct).
- Federal employee-authored works are generally public domain (17 U.S.C. § 105);
  non-federal and SRO data keeps its source terms — see
  https://api.morvs.ai/license.

Plugin + skills: https://github.com/morvs-ai/morvs-plugins (MIT, listed in the
official MCP Registry as `io.github.morvs-ai/morvs`). Corrections welcome through
https://morvs.ai/governance/corrections/ — a wrong record is worse than no record.
