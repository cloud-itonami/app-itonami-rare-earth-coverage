import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateMurakumoGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellIndex: {
      displayName: 'CellIndex';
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
    gateDescription: {
      displayName: 'GateDescription';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    gateIndex: {
      displayName: 'GateIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    gatePass: {
      displayName: 'GatePass';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Run the gate evaluation logic and update pass/fail status.
   */
  export interface Params {
    readonly cellIndex: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly gateIndex: ActionParam.PrimitiveType<'integer'>;

    readonly gatePass: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the gate evaluation logic and update pass/fail status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateMurakumoGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateMurakumoGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the gate evaluation logic and update pass/fail status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} cellIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [gateDescription]
 * @param {ActionParam.PrimitiveType<"integer">} gateIndex
 * @param {ActionParam.PrimitiveType<"boolean">} gatePass
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateMurakumoGate extends ActionDefinition<evaluateMurakumoGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateMurakumoGate';
    description: 'Run the gate evaluation logic and update pass/fail status.';
    displayName: 'Evaluate Murakumo Gate';
    modifiedEntities: {
      MurakumoGate: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateMurakumoGate.ParamsDefinition;
    rid: 'ri.action.evaluate-murakumo-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-murakumo-gate';

    signatures: evaluateMurakumoGate.Signatures;
  };
  apiName: 'evaluateMurakumoGate';
  type: 'action';
  unsanitizedApiName: 'evaluate-murakumo-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateMurakumoGate: evaluateMurakumoGate = {
  apiName: 'evaluateMurakumoGate',
  type: 'action',
  unsanitizedApiName: 'evaluate-murakumo-gate',
  osdkMetadata: $osdkMetadata,
};
