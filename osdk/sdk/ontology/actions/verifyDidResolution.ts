import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyDidResolution {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimedDid: {
      displayName: 'ClaimedDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    didMatch: {
      displayName: 'DidMatch';
      multiplicity: false;
      nullable: false;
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
    httpStatus: {
      displayName: 'HttpStatus';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    resolvedAt: {
      displayName: 'ResolvedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    resolvedDid: {
      displayName: 'ResolvedDid';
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
   * Re-resolve the claimed DID and update the resolution record with current status.
   */
  export interface Params {
    readonly claimedDid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didMatch: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly httpStatus?: ActionParam.PrimitiveType<'integer'> | null;

    readonly resolvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly resolvedDid: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-resolve the claimed DID and update the resolution record with current status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyDidResolution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyDidResolution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-resolve the claimed DID and update the resolution record with current status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} claimedDid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} didMatch
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [httpStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolvedAt]
 * @param {ActionParam.PrimitiveType<"string">} resolvedDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyDidResolution extends ActionDefinition<verifyDidResolution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyDidResolution';
    description: 'Re-resolve the claimed DID and update the resolution record with current status.';
    displayName: 'Verify DID Resolution';
    modifiedEntities: {
      DidResolutionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyDidResolution.ParamsDefinition;
    rid: 'ri.action.verify-did-resolution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-did-resolution';

    signatures: verifyDidResolution.Signatures;
  };
  apiName: 'verifyDidResolution';
  type: 'action';
  unsanitizedApiName: 'verify-did-resolution';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyDidResolution: verifyDidResolution = {
  apiName: 'verifyDidResolution',
  type: 'action',
  unsanitizedApiName: 'verify-did-resolution',
  osdkMetadata: $osdkMetadata,
};
