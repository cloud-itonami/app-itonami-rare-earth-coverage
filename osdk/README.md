<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-rare-earth-coverage — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-rare-earth-coverage-v1`
- **Display Name**: Rare Earth Coverage Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `rareEarthCoverageToRepositoryAnchor` -> `gov.RepositoryAnchor`, `rareEarthCoverageToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorManifest` (PK: `entityId`) — A JSON-LD manifest declaring the identity, flows, and capabilities of a governance actor within the rare-earth coverage domain.
- `DidResolutionRecord` (PK: `entityId`) — A record capturing the outcome of resolving a DID document, including HTTP status, content discrepancies, and A-record presence.
- `PdsCollection` (PK: `entityId`) — A Personal Data Store collection record tracking whether a DID-aware PDS holds any collections or records for this actor.
- `MurakumoGate` (PK: `entityId`) — A single gate within the Murakumo 12-cell × 7-gate evaluation matrix, representing one admission criterion for pipeline execution.
- `CoveragePipeline` (PK: `entityId`) — A pipeline definition for validating and executing rare-earth coverage checks, including its execution mode and validation digest binding.
- `SupersessionRecord` (PK: `entityId`) — A record tracking whether any manifest supersedes this repository's actor identity via :actor/supersedes relationships.
