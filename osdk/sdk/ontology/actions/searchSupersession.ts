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
    hasSuccessor: {
      displayName: 'HasSuccessor';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    searchedAt: {
      displayName: 'SearchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    successorDid: {
      displayName: 'SuccessorDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supersededDid: {
      displayName: 'SupersededDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Search for manifests that declare :actor/supersedes pointing to this actor.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasSuccessor: ActionParam.PrimitiveType<'boolean'>;

    readonly searchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly successorDid: ActionParam.PrimitiveType<'string'>;

    readonly supersededDid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Search for manifests that declare :actor/supersedes pointing to this actor.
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
 * Search for manifests that declare :actor/supersedes pointing to this actor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasSuccessor
 * @param {ActionParam.PrimitiveType<"timestamp">} [searchedAt]
 * @param {ActionParam.PrimitiveType<"string">} successorDid
 * @param {ActionParam.PrimitiveType<"string">} supersededDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface searchSupersession extends ActionDefinition<searchSupersession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'searchSupersession';
    description: 'Search for manifests that declare :actor/supersedes pointing to this actor.';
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
