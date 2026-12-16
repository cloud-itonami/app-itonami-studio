<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-studio — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-studio-v1`
- **Display Name**: Kami Studio Hub Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kamiStudioHubToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kamiStudioHubToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KamiAppCard` (PK: `entityId`) — A link-out card on the Kami Studio hub page pointing to one of the six kami-app-* 3D editors (Modeler, Animator, BIM Editor, CAD, Sculpt, Amenominaka). Vehicle Physics is not a sep
- `StudioPageSource` (PK: `entityId`) — The Clojure source file (src/kami/studio/ui.cljk) that defines the hub page structure, app link table, and CSS stylesheet. This is the authoritative source for page content.
- `BuildForm` (PK: `entityId`) — A Clojure build form defined in build.cljk that produces the committed public/index.html from the page source. Each form specifies an output target and rendering function.
- `GeneratedHtmlOutput` (PK: `entityId`) — The committed static HTML artifact produced by a build form. Must not be hand-edited; regenerated from source via build.cljk.
- `DependencyPin` (PK: `entityId`) — An explicit git SHA pin in deps.edn that establishes a minimum version floor for a kotoba-lang library dependency. Without a floor, tools.deps silently rides whatever a sibling nam
- `StalenessTest` (PK: `entityId`) — A kotoba.test-compatible test (test/kami/studio/staleness_test.cljk) that verifies the committed public/index.html matches what would be regenerated from current source and depende
