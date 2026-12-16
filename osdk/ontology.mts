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

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "A JSON-LD manifest declaring the identity, flows, and capabilities of a governance actor within the rare-earth coverage domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    actorCount: int(),
    flowCount: int(),
    manifestDigest: str(),
    lastMeasuredAt: ts(),
    isExecutable: bool(),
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

export const objDidResolutionRecord = defineObject({
  apiName: "DidResolutionRecord",
  displayName: "DID Resolution Record",
  pluralDisplayName: "DID Resolution Records",
  description: "A record capturing the outcome of resolving a DID document, including HTTP status, content discrepancies, and A-record presence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resolvedDid: str(),
    httpStatus: int(),
    contentMatches: bool(),
    hasArecord: bool(),
    resolvedAt: ts(),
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

export const objPdsCollection = defineObject({
  apiName: "PdsCollection",
  displayName: "PDS Collection",
  pluralDisplayName: "PDS Collections",
  description: "A Personal Data Store collection record tracking whether a DID-aware PDS holds any collections or records for this actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pdsEndpoint: str(),
    collectionCount: int(),
    recordCount: int(),
    didAware: bool(),
    checkedAt: ts(),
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

export const objMurakumoGate = defineObject({
  apiName: "MurakumoGate",
  displayName: "Murakumo Gate",
  pluralDisplayName: "Murakumo Gates",
  description: "A single gate within the Murakumo 12-cell × 7-gate evaluation matrix, representing one admission criterion for pipeline execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellIndex: int(),
    gateIndex: int(),
    gateName: str(),
    isPassed: bool(),
    evaluationDigest: str(),
    evaluatedAt: ts(),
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

export const objCoveragePipeline = defineObject({
  apiName: "CoveragePipeline",
  displayName: "Coverage Pipeline",
  pluralDisplayName: "Coverage Pipelines",
  description: "A pipeline definition for validating and executing rare-earth coverage checks, including its execution mode and validation digest binding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    lastRunAt: ts(),
    statusLabel: str(),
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

export const objSupersessionRecord = defineObject({
  apiName: "SupersessionRecord",
  displayName: "Supersession Record",
  pluralDisplayName: "Supersession Records",
  description: "A record tracking whether any manifest supersedes this repository's actor identity via :actor/supersedes relationships.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supersededDid: str(),
    supersedingDid: str(),
    supersessionCount: int(),
    searchedAt: ts(),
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

export const linkActorManifestHasDidResolution = defineLink({
  apiName: "actorManifestHasDidResolution",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "didResolutionRecords",
      displayName: "didResolutionRecords",
      pluralDisplayName: "didResolutionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDidResolutionRecord,
    metadata: {
      apiName: "actorManifest",
      displayName: "actorManifest",
      pluralDisplayName: "actorManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManifestHasPdsCollection = defineLink({
  apiName: "actorManifestHasPdsCollection",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "pdsCollections",
      displayName: "pdsCollections",
      pluralDisplayName: "pdsCollections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPdsCollection,
    metadata: {
      apiName: "actorManifest",
      displayName: "actorManifest",
      pluralDisplayName: "actorManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoGateBelongsToPipeline = defineLink({
  apiName: "murakumoGateBelongsToPipeline",
  one: {
    object: objCoveragePipeline,
    metadata: {
      apiName: "gates",
      displayName: "gates",
      pluralDisplayName: "gates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoGate,
    metadata: {
      apiName: "pipeline",
      displayName: "pipeline",
      pluralDisplayName: "pipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoveragePipelineValidatesActorManifest = defineLink({
  apiName: "coveragePipelineValidatesActorManifest",
  one: {
    object: objCoveragePipeline,
    metadata: {
      apiName: "validatedManifests",
      displayName: "validatedManifests",
      pluralDisplayName: "validatedManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "validatingPipeline",
      displayName: "validatingPipeline",
      pluralDisplayName: "validatingPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManifestHasSupersessionRecord = defineLink({
  apiName: "actorManifestHasSupersessionRecord",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "supersessionRecords",
      displayName: "supersessionRecords",
      pluralDisplayName: "supersessionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupersessionRecord,
    metadata: {
      apiName: "actorManifest",
      displayName: "actorManifest",
      pluralDisplayName: "actorManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "rareEarthCoverageToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "rareEarthCoverageGovernedRecords",
      displayName: "rareEarthCoverageGovernedRecords",
      pluralDisplayName: "rareEarthCoverageGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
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
  apiName: "rareEarthCoverageToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "rareEarthCoverageDomainItems",
      displayName: "rareEarthCoverageDomainItems",
      pluralDisplayName: "rareEarthCoverageDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCheckPdsCollection = defineCreateObjectAction({
  objectType: objPdsCollection,
  apiName: "check-pds-collection",
  displayName: "Check PDS Collection",
  description: "Query the PDS endpoint for collections and records associated with the actor's DID, updating collectionCount, recordCount, and didAware status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pdsEndpoint: reqStr(),
    collectionCount: reqInt(),
    recordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateMurakumoGate = defineCreateObjectAction({
  objectType: objMurakumoGate,
  apiName: "evaluate-murakumo-gate",
  displayName: "Evaluate Murakumo Gate",
  description: "Run the Murakumo gate evaluation for a specific cell and gate index, updating isPassed and evaluationDigest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellIndex: reqInt(),
    gateIndex: reqInt(),
    gateName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSearchSupersession = defineCreateObjectAction({
  objectType: objSupersessionRecord,
  apiName: "search-supersession",
  displayName: "Search Supersession",
  description: "Search for manifests that declare :actor/supersedes pointing to this repository's actor DID, updating supersessionCount.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supersededDid: reqStr(),
    supersedingDid: reqStr(),
    supersessionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateCoveragePipeline = defineCreateObjectAction({
  objectType: objCoveragePipeline,
  apiName: "validate-coverage-pipeline",
  displayName: "Validate Coverage Pipeline",
  description: "Run the validation phase of a coverage pipeline, computing the validationDigest and updating executionMode and lastRunAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    lastRunAt: reqTs(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyDidResolution = defineCreateObjectAction({
  objectType: objDidResolutionRecord,
  apiName: "verify-did-resolution",
  displayName: "Verify DID Resolution",
  description: "Resolve the actor's DID document, compare content against the local repository copy, and check for A-record presence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resolvedDid: reqStr(),
    httpStatus: reqInt(),
    contentMatches: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
