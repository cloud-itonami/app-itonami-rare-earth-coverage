import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace searchSupersession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    searchedAt: {
      displayName: 'SearchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    supersededDid: {
      displayName: 'SupersededDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supersedingDid: {
      displayName: 'SupersedingDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supersessionCount: {
      displayName: 'SupersessionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Search for manifests that declare :actor/supersedes pointing to this repository's actor DID, updating supersessionCount.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly searchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly supersededDid: ActionParam.PrimitiveType<'string'>;

    readonly supersedingDid: ActionParam.PrimitiveType<'string'>;

    readonly supersessionCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Search for manifests that declare :actor/supersedes pointing to this repository's actor DID, updating supersessionCount.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: searchSupersession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<searchSupersession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Search for manifests that declare :actor/supersedes pointing to this repository's actor DID, updating supersessionCount.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [searchedAt]
 * @param {ActionParam.PrimitiveType<"string">} supersededDid
 * @param {ActionParam.PrimitiveType<"string">} supersedingDid
 * @param {ActionParam.PrimitiveType<"integer">} supersessionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface searchSupersession extends ActionDefinition<searchSupersession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'searchSupersession';
    description: "Search for manifests that declare :actor/supersedes pointing to this repository's actor DID, updating supersessionCount.";
    displayName: 'Search Supersession';
    modifiedEntities: {
      SupersessionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: searchSupersession.ParamsDefinition;
    rid: 'ri.action.search-supersession';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'search-supersession';

    signatures: searchSupersession.Signatures;
  };
  apiName: 'searchSupersession';
  type: 'action';
  unsanitizedApiName: 'search-supersession';
  osdkMetadata: typeof $osdkMetadata;
}

export const searchSupersession: searchSupersession = {
  apiName: 'searchSupersession',
  type: 'action',
  unsanitizedApiName: 'search-supersession',
  osdkMetadata: $osdkMetadata,
};
