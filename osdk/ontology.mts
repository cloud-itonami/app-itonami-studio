import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKamiAppCard = defineObject({
  apiName: "KamiAppCard",
  displayName: "Kami App Card",
  pluralDisplayName: "Kami App Cards",
  description: "A link-out card on the Kami Studio hub page pointing to one of the six kami-app-* 3D editors (Modeler, Animator, BIM Editor, CAD, Sculpt, Amenominaka). Vehicle Physics is not a sep",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cardLabel: str(),
    targetUrl: str(),
    workspaceParam: str(),
    isActive: bool(),
    sortOrder: int(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStudioPageSource = defineObject({
  apiName: "StudioPageSource",
  displayName: "Studio Page Source",
  pluralDisplayName: "Studio Page Sources",
  description: "The Clojure source file (src/kami/studio/ui.cljk) that defines the hub page structure, app link table, and CSS stylesheet. This is the authoritative source for page content.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    contentDigest: str(),
    lineCount: int(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildForm = defineObject({
  apiName: "BuildForm",
  displayName: "Build Form",
  pluralDisplayName: "Build Forms",
  description: "A Clojure build form defined in build.cljk that produces the committed public/index.html from the page source. Each form specifies an output target and rendering function.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formName: str(),
    outputPath: str(),
    renderFunction: str(),
    isCommitted: bool(),
    lastRunAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGeneratedHtmlOutput = defineObject({
  apiName: "GeneratedHtmlOutput",
  displayName: "Generated HTML Output",
  pluralDisplayName: "Generated HTML Outputs",
  description: "The committed static HTML artifact produced by a build form. Must not be hand-edited; regenerated from source via build.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    contentDigest: str(),
    byteSize: int(),
    isStale: bool(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyPin = defineObject({
  apiName: "DependencyPin",
  displayName: "Dependency Pin",
  pluralDisplayName: "Dependency Pins",
  description: "An explicit git SHA pin in deps.edn that establishes a minimum version floor for a kotoba-lang library dependency. Without a floor, tools.deps silently rides whatever a sibling nam",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    depCoordinate: str(),
    gitSha: str(),
    depsRoot: str(),
    isFloor: bool(),
    pinnedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStalenessTest = defineObject({
  apiName: "StalenessTest",
  displayName: "Staleness Test",
  pluralDisplayName: "Staleness Tests",
  description: "A kotoba.test-compatible test (test/kami/studio/staleness_test.cljk) that verifies the committed public/index.html matches what would be regenerated from current source and depende",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testFilePath: str(),
    lastRunAt: ts(),
    lastResult: str(),
    consecutiveFailures: int(),
    isBlocking: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCardBelongsToSource = defineLink({
  apiName: "cardBelongsToSource",
  one: {
    object: objKamiAppCard,
    metadata: {
      apiName: "sourceRecords",
      displayName: "sourceRecords",
      pluralDisplayName: "sourceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudioPageSource,
    metadata: {
      apiName: "appCards",
      displayName: "appCards",
      pluralDisplayName: "appCards",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceFeedsBuildForm = defineLink({
  apiName: "sourceFeedsBuildForm",
  one: {
    object: objStudioPageSource,
    metadata: {
      apiName: "buildForms",
      displayName: "buildForms",
      pluralDisplayName: "buildForms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildForm,
    metadata: {
      apiName: "sourceRecord",
      displayName: "sourceRecord",
      pluralDisplayName: "sourceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBuildFormProducesOutput = defineLink({
  apiName: "buildFormProducesOutput",
  one: {
    object: objBuildForm,
    metadata: {
      apiName: "outputRecords",
      displayName: "outputRecords",
      pluralDisplayName: "outputRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeneratedHtmlOutput,
    metadata: {
      apiName: "buildForm",
      displayName: "buildForm",
      pluralDisplayName: "buildForm",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOutputDependsOnPin = defineLink({
  apiName: "outputDependsOnPin",
  one: {
    object: objGeneratedHtmlOutput,
    metadata: {
      apiName: "dependencyPins",
      displayName: "dependencyPins",
      pluralDisplayName: "dependencyPins",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyPin,
    metadata: {
      apiName: "outputRecord",
      displayName: "outputRecord",
      pluralDisplayName: "outputRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStalenessTestVerifiesOutput = defineLink({
  apiName: "stalenessTestVerifiesOutput",
  one: {
    object: objStalenessTest,
    metadata: {
      apiName: "verifiedOutputs",
      displayName: "verifiedOutputs",
      pluralDisplayName: "verifiedOutputs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeneratedHtmlOutput,
    metadata: {
      apiName: "stalenessTest",
      displayName: "stalenessTest",
      pluralDisplayName: "stalenessTest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kamiStudioHubToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kamiStudioHubGovernedRecords",
      displayName: "kamiStudioHubGovernedRecords",
      pluralDisplayName: "kamiStudioHubGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiAppCard,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kamiStudioHubToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kamiStudioHubDomainItems",
      displayName: "kamiStudioHubDomainItems",
      pluralDisplayName: "kamiStudioHubDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiAppCard,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAddAppCard = defineCreateObjectAction({
  objectType: objKamiAppCard,
  apiName: "add-app-card",
  displayName: "Add App Card",
  description: "Creates a new KamiAppCard record linking an external kami-app-* editor to the hub page with a label, target URL, and optional workspace parameter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cardLabel: reqStr(),
    targetUrl: reqStr(),
    workspaceParam: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkCardInactive = defineCreateObjectAction({
  objectType: objKamiAppCard,
  apiName: "mark-card-inactive",
  displayName: "Mark Card Inactive",
  description: "Sets the isActive property to false on a KamiAppCard, removing it from the rendered hub page without deleting the record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cardLabel: reqStr(),
    targetUrl: reqStr(),
    workspaceParam: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPinDependencySha = defineCreateObjectAction({
  objectType: objDependencyPin,
  apiName: "pin-dependency-sha",
  displayName: "Pin Dependency SHA",
  description: "Creates or updates a DependencyPin record establishing an explicit git SHA floor for a kotoba-lang library dependency in deps.edn.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    depCoordinate: reqStr(),
    gitSha: reqStr(),
    depsRoot: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagOutputStale = defineCreateObjectAction({
  objectType: objGeneratedHtmlOutput,
  apiName: "flag-output-stale",
  displayName: "Flag Output Stale",
  description: "Sets the isStale property to true on a GeneratedHtmlOutput record, indicating the committed HTML no longer matches current source or dependency state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    contentDigest: reqStr(),
    byteSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunStalenessTest = defineCreateObjectAction({
  objectType: objStalenessTest,
  apiName: "run-staleness-test",
  displayName: "Run Staleness Test",
  description: "Executes the kotoba.test staleness test suite and records the result, updating lastRunAt, lastResult, and consecutiveFailures on the StalenessTest record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testFilePath: reqStr(),
    lastRunAt: reqTs(),
    lastResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
