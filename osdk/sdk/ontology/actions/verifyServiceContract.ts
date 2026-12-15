import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyServiceContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualMealVolume: {
      displayName: 'AnnualMealVolume';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    contractReference: {
      displayName: 'ContractReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractTermEnd: {
      displayName: 'ContractTermEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    contractTermStart: {
      displayName: 'ContractTermStart';
      multiplicity: false;
      nullable: false;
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
    governanceLevel: {
      displayName: 'GovernanceLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isIndependentlyRegistered: {
      displayName: 'IsIndependentlyRegistered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Marks a service contract as independently registered and verified in the store, satisfying the governor's facility-unverified HARD check.
   */
  export interface Params {
    readonly annualMealVolume?: ActionParam.PrimitiveType<'integer'> | null;

    readonly contractReference: ActionParam.PrimitiveType<'string'>;

    readonly contractTermEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly contractTermStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isIndependentlyRegistered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a service contract as independently registered and verified in the store, satisfying the governor's facility-unverified HARD check.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyServiceContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyServiceContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a service contract as independently registered and verified in the store, satisfying the governor's facility-unverified HARD check.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [annualMealVolume]
 * @param {ActionParam.PrimitiveType<"string">} contractReference
 * @param {ActionParam.PrimitiveType<"timestamp">} contractTermEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} contractTermStart
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [governanceLevel]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isIndependentlyRegistered]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyServiceContract extends ActionDefinition<verifyServiceContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyServiceContract';
    description: "Marks a service contract as independently registered and verified in the store, satisfying the governor's facility-unverified HARD check.";
    displayName: 'Verify Service Contract';
    modifiedEntities: {
      ServiceContract: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyServiceContract.ParamsDefinition;
    rid: 'ri.action.verify-service-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-service-contract';

    signatures: verifyServiceContract.Signatures;
  };
  apiName: 'verifyServiceContract';
  type: 'action';
  unsanitizedApiName: 'verify-service-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyServiceContract: verifyServiceContract = {
  apiName: 'verifyServiceContract',
  type: 'action',
  unsanitizedApiName: 'verify-service-contract',
  osdkMetadata: $osdkMetadata,
};
