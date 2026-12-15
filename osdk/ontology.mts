import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-studio under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKamiAppCard = defineObject({
  apiName: "KamiAppCard",
  displayName: "App Card",
  pluralDisplayName: "App Cards",
  description: "A single card entry in the hub page link table, representing one of the kami-app editors or a workspace variant.",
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
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStudioPageSource = defineObject({
  apiName: "StudioPageSource",
  displayName: "Page Source",
  pluralDisplayName: "Page Sources",
  description: "The Clojure source file that defines the hub page structure and the apps link table.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    language: str(),
    lastModified: ts(),
    isGenerated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGeneratedHtmlOutput = defineObject({
  apiName: "GeneratedHtmlOutput",
  displayName: "Generated HTML Output",
  pluralDisplayName: "Generated HTML Outputs",
  description: "The committed static HTML document produced by the build form; must not be hand-edited.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    buildSha: str(),
    generatedAt: ts(),
    isStale: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildForm = defineObject({
  apiName: "BuildForm",
  displayName: "Build Form",
  pluralDisplayName: "Build Forms",
  description: "A Clojure build form that produces the generated HTML output from the page source.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    outputTarget: str(),
    invocationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyPin = defineObject({
  apiName: "DependencyPin",
  displayName: "Dependency Pin",
  pluralDisplayName: "Dependency Pins",
  description: "An explicit git-sha floor pin in deps.edn that prevents silent version drift across sibling repos.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    depCoordinate: str(),
    pinnedSha: str(),
    depRoot: str(),
    isFloor: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStalenessTest = defineObject({
  apiName: "StalenessTest",
  displayName: "Staleness Test",
  pluralDisplayName: "Staleness Tests",
  description: "A test artifact that verifies the generated HTML output is not stale relative to the page source.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    passes: bool(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCardBelongsToSource = defineLink({
  apiName: "cardBelongsToSource",
  one: {
    object: objKamiAppCard,
    metadata: {
      apiName: "sourceFile",
      displayName: "sourceFile",
      pluralDisplayName: "sourceFile",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudioPageSource,
    metadata: {
      apiName: "cardEntries",
      displayName: "cardEntries",
      pluralDisplayName: "cardEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceProducesOutput = defineLink({
  apiName: "sourceProducesOutput",
  one: {
    object: objStudioPageSource,
    metadata: {
      apiName: "generatedOutputs",
      displayName: "generatedOutputs",
      pluralDisplayName: "generatedOutputs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeneratedHtmlOutput,
    metadata: {
      apiName: "sourceFile",
      displayName: "sourceFile",
      pluralDisplayName: "sourceFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBuildFormTargetsOutput = defineLink({
  apiName: "buildFormTargetsOutput",
  one: {
    object: objBuildForm,
    metadata: {
      apiName: "targetOutput",
      displayName: "targetOutput",
      pluralDisplayName: "targetOutput",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeneratedHtmlOutput,
    metadata: {
      apiName: "buildForms",
      displayName: "buildForms",
      pluralDisplayName: "buildForms",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStalenessTestMonitorsOutput = defineLink({
  apiName: "stalenessTestMonitorsOutput",
  one: {
    object: objStalenessTest,
    metadata: {
      apiName: "monitoredOutput",
      displayName: "monitoredOutput",
      pluralDisplayName: "monitoredOutput",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeneratedHtmlOutput,
    metadata: {
      apiName: "stalenessTests",
      displayName: "stalenessTests",
      pluralDisplayName: "stalenessTests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDependencyPinGuardsSource = defineLink({
  apiName: "dependencyPinGuardsSource",
  one: {
    object: objDependencyPin,
    metadata: {
      apiName: "guardedSource",
      displayName: "guardedSource",
      pluralDisplayName: "guardedSource",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudioPageSource,
    metadata: {
      apiName: "dependencyPins",
      displayName: "dependencyPins",
      pluralDisplayName: "dependencyPins",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAddAppCard = defineCreateObjectAction({
  objectType: objKamiAppCard,
  apiName: "add-app-card",
  displayName: "Add App Card",
  description: "Creates a new card entry in the hub page apps vector with a label, target URL, and optional workspace parameter.",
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
  description: "Sets isActive to false on a card entry, removing it from the rendered hub page on next build.",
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

export const actionFlagOutputStale = defineCreateObjectAction({
  objectType: objGeneratedHtmlOutput,
  apiName: "flag-output-stale",
  displayName: "Flag Output Stale",
  description: "Marks the committed HTML output as stale when the page source has been modified but not yet rebuilt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    buildSha: reqStr(),
    generatedAt: reqTs(),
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
  description: "Executes the staleness test suite and records the pass/fail result and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    passes: reqBool(),
    lastRunAt: reqTs(),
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
  description: "Records or updates an explicit git-sha floor pin for a kotoba-lang dependency to prevent silent version drift.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    depCoordinate: reqStr(),
    pinnedSha: reqStr(),
    depRoot: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
