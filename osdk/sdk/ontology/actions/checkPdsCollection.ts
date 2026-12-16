import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace checkPdsCollection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    collectionCount: {
      displayName: 'CollectionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    didAware: {
      displayName: 'DidAware';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    pdsEndpoint: {
      displayName: 'PdsEndpoint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordCount: {
      displayName: 'RecordCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Query the PDS endpoint for collections and records associated with the actor's DID, updating collectionCount, recordCount, and didAware status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly collectionCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didAware?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pdsEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly recordCount: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Query the PDS endpoint for collections and records associated with the actor's DID, updating collectionCount, recordCount, and didAware status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: checkPdsCollection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<checkPdsCollection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Query the PDS endpoint for collections and records associated with the actor's DID, updating collectionCount, recordCount, and didAware status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkedAt]
 * @param {ActionParam.PrimitiveType<"integer">} collectionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [didAware]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} pdsEndpoint
 * @param {ActionParam.PrimitiveType<"integer">} recordCount
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface checkPdsCollection extends ActionDefinition<checkPdsCollection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'checkPdsCollection';
    description: "Query the PDS endpoint for collections and records associated with the actor's DID, updating collectionCount, recordCount, and didAware status.";
    displayName: 'Check PDS Collection';
    modifiedEntities: {
      PdsCollection: {
        created: true;
        modified: false;
      };
    };
    parameters: checkPdsCollection.ParamsDefinition;
    rid: 'ri.action.check-pds-collection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'check-pds-collection';

    signatures: checkPdsCollection.Signatures;
  };
  apiName: 'checkPdsCollection';
  type: 'action';
  unsanitizedApiName: 'check-pds-collection';
  osdkMetadata: typeof $osdkMetadata;
}

export const checkPdsCollection: checkPdsCollection = {
  apiName: 'checkPdsCollection',
  type: 'action',
  unsanitizedApiName: 'check-pds-collection',
  osdkMetadata: $osdkMetadata,
};
