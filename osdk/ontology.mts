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
  description: "Common governed interface for cloud-itonami/app-itonami-rare-earth-coverage under ADR-2608130100 and ADR-0093.",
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

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "A JSON-LD manifest describing an actor's identity, flows, and risk axes within the rare-earth value chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    actorCount: int(),
    flowCount: int(),
    riskAssessmentAxis: str(),
    lastMeasuredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidResolutionRecord = defineObject({
  apiName: "DidResolutionRecord",
  displayName: "DID Resolution Record",
  pluralDisplayName: "DID Resolution Records",
  description: "A record capturing the result of resolving a Decentralized Identifier, including whether the resolution matches the claimed identity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimedDid: str(),
    resolvedDid: str(),
    didMatch: bool(),
    httpStatus: int(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoGate = defineObject({
  apiName: "MurakumoGate",
  displayName: "Murakumo Gate",
  pluralDisplayName: "Murakumo Gates",
  description: "A single gate within the Murakumo 12-cell × 7-gate coverage matrix used to assess actor compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellIndex: int(),
    gateIndex: int(),
    gatePass: bool(),
    gateDescription: str(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPdsCollection = defineObject({
  apiName: "PdsCollection",
  displayName: "PDS Collection",
  pluralDisplayName: "PDS Collections",
  description: "A collection record on a Personal Data Store (PDS) that tracks whether the PDS holds records for a given DID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pdsEndpoint: str(),
    collectionCount: int(),
    recordCount: int(),
    hasRecords: bool(),
    checkedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupersessionRecord = defineObject({
  apiName: "SupersessionRecord",
  displayName: "Supersession Record",
  pluralDisplayName: "Supersession Records",
  description: "A record indicating whether a successor manifest exists that supersedes this actor's manifest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supersededDid: str(),
    successorDid: str(),
    hasSuccessor: bool(),
    searchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoveragePipeline = defineObject({
  apiName: "CoveragePipeline",
  displayName: "Coverage Pipeline",
  pluralDisplayName: "Coverage Pipelines",
  description: "A pipeline definition for computing coverage metrics, including whether it is currently executable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    isExecutable: bool(),
    missingDependency: str(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkActorManifestHasMurakumoGates = defineLink({
  apiName: "actorManifestHasMurakumoGates",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "murakumoGates",
      displayName: "murakumoGates",
      pluralDisplayName: "murakumoGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoGate,
    metadata: {
      apiName: "actorManifest",
      displayName: "actorManifest",
      pluralDisplayName: "actorManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManifestHasPdsCollections = defineLink({
  apiName: "actorManifestHasPdsCollections",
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

export const linkActorManifestHasSupersession = defineLink({
  apiName: "actorManifestHasSupersession",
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

export const linkActorManifestHasCoveragePipelines = defineLink({
  apiName: "actorManifestHasCoveragePipelines",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "coveragePipelines",
      displayName: "coveragePipelines",
      pluralDisplayName: "coveragePipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoveragePipeline,
    metadata: {
      apiName: "actorManifest",
      displayName: "actorManifest",
      pluralDisplayName: "actorManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyDidResolution = defineCreateObjectAction({
  objectType: objDidResolutionRecord,
  apiName: "verify-did-resolution",
  displayName: "Verify DID Resolution",
  description: "Re-resolve the claimed DID and update the resolution record with current status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimedDid: reqStr(),
    resolvedDid: reqStr(),
    didMatch: reqBool(),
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
  description: "Run the gate evaluation logic and update pass/fail status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellIndex: reqInt(),
    gateIndex: reqInt(),
    gatePass: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCheckPdsCollection = defineCreateObjectAction({
  objectType: objPdsCollection,
  apiName: "check-pds-collection",
  displayName: "Check PDS Collection",
  description: "Query the PDS endpoint for collections and records associated with the actor's DID.",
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

export const actionSearchSupersession = defineCreateObjectAction({
  objectType: objSupersessionRecord,
  apiName: "search-supersession",
  displayName: "Search Supersession",
  description: "Search for manifests that declare :actor/supersedes pointing to this actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supersededDid: reqStr(),
    successorDid: reqStr(),
    hasSuccessor: reqBool(),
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
  description: "Check whether the pipeline's dependencies are satisfied and it can execute.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    isExecutable: reqBool(),
    missingDependency: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
