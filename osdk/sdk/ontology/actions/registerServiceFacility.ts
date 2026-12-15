import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerServiceFacility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacitySeats: {
      displayName: 'CapacitySeats';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    contractId: {
      displayName: 'ContractId';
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
    facilityName: {
      displayName: 'FacilityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    facilityType: {
      displayName: 'FacilityType';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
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
   * Registers a new institutional food-service facility and initiates the independent verification workflow required by the governor's first HARD check.
   */
  export interface Params {
    readonly capacitySeats?: ActionParam.PrimitiveType<'integer'> | null;

    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityName: ActionParam.PrimitiveType<'string'>;

    readonly facilityType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new institutional food-service facility and initiates the independent verification workflow required by the governor's first HARD check.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerServiceFacility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerServiceFacility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new institutional food-service facility and initiates the independent verification workflow required by the governor's first HARD check.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [capacitySeats]
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityName
 * @param {ActionParam.PrimitiveType<"string">} facilityType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerServiceFacility extends ActionDefinition<registerServiceFacility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerServiceFacility';
    description: "Registers a new institutional food-service facility and initiates the independent verification workflow required by the governor's first HARD check.";
    displayName: 'Register Service Facility';
    modifiedEntities: {
      ServiceFacility: {
        created: true;
        modified: false;
      };
    };
    parameters: registerServiceFacility.ParamsDefinition;
    rid: 'ri.action.register-service-facility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-service-facility';

    signatures: registerServiceFacility.Signatures;
  };
  apiName: 'registerServiceFacility';
  type: 'action';
  unsanitizedApiName: 'register-service-facility';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerServiceFacility: registerServiceFacility = {
  apiName: 'registerServiceFacility',
  type: 'action',
  unsanitizedApiName: 'register-service-facility',
  osdkMetadata: $osdkMetadata,
};
