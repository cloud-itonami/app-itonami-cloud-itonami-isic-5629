import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeServiceOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commitTimestamp: {
      displayName: 'CommitTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isCommitted: {
      displayName: 'IsCommitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    mealCount: {
      displayName: 'MealCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedEffect: {
      displayName: 'ProposedEffect';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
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
   * Submits a new service operation proposal through the closed allowlist with :propose effect, routing it to the governor for evaluation.
   */
  export interface Params {
    readonly commitTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCommitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly mealCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly proposedEffect: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a new service operation proposal through the closed allowlist with :propose effect, routing it to the governor for evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeServiceOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeServiceOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a new service operation proposal through the closed allowlist with :propose effect, routing it to the governor for evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [commitTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCommitted]
 * @param {ActionParam.PrimitiveType<"integer">} [mealCount]
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"string">} proposedEffect
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeServiceOperation extends ActionDefinition<proposeServiceOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeServiceOperation';
    description: 'Submits a new service operation proposal through the closed allowlist with :propose effect, routing it to the governor for evaluation.';
    displayName: 'Propose Service Operation';
    modifiedEntities: {
      ServiceOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeServiceOperation.ParamsDefinition;
    rid: 'ri.action.propose-service-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-service-operation';

    signatures: proposeServiceOperation.Signatures;
  };
  apiName: 'proposeServiceOperation';
  type: 'action';
  unsanitizedApiName: 'propose-service-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeServiceOperation: proposeServiceOperation = {
  apiName: 'proposeServiceOperation',
  type: 'action',
  unsanitizedApiName: 'propose-service-operation',
  osdkMetadata: $osdkMetadata,
};
