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
    hasRecords: {
      displayName: 'HasRecords';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Query the PDS endpoint for collections and records associated with the actor's DID.
   */
  export interface Params {
    readonly checkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly collectionCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasRecords?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pdsEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly recordCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Query the PDS endpoint for collections and records associated with the actor's DID.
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
 * Query the PDS endpoint for collections and records associated with the actor's DID.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkedAt]
 * @param {ActionParam.PrimitiveType<"integer">} collectionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasRecords]
 * @param {ActionParam.PrimitiveType<"string">} pdsEndpoint
 * @param {ActionParam.PrimitiveType<"integer">} recordCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface checkPdsCollection extends ActionDefinition<checkPdsCollection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'checkPdsCollection';
    description: "Query the PDS endpoint for collections and records associated with the actor's DID.";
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
