import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagFoodSafetyConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedMealCount: {
      displayName: 'AffectedMealCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    concernType: {
      displayName: 'ConcernType';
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
    flaggedTimestamp: {
      displayName: 'FlaggedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    resolutionTimestamp: {
      displayName: 'ResolutionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
   * Flags a food-safety issue at a facility, triggering governor review and preventing automatic finalization of safety-clearance decisions.
   */
  export interface Params {
    readonly affectedMealCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly concernType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flaggedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved: ActionParam.PrimitiveType<'boolean'>;

    readonly resolutionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a food-safety issue at a facility, triggering governor review and preventing automatic finalization of safety-clearance decisions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagFoodSafetyConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagFoodSafetyConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a food-safety issue at a facility, triggering governor review and preventing automatic finalization of safety-clearance decisions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [affectedMealCount]
 * @param {ActionParam.PrimitiveType<"string">} concernType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [flaggedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isResolved
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolutionTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagFoodSafetyConcern extends ActionDefinition<flagFoodSafetyConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagFoodSafetyConcern';
    description: 'Flags a food-safety issue at a facility, triggering governor review and preventing automatic finalization of safety-clearance decisions.';
    displayName: 'Flag Food Safety Concern';
    modifiedEntities: {
      FoodSafetyConcern: {
        created: true;
        modified: false;
      };
    };
    parameters: flagFoodSafetyConcern.ParamsDefinition;
    rid: 'ri.action.flag-food-safety-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-food-safety-concern';

    signatures: flagFoodSafetyConcern.Signatures;
  };
  apiName: 'flagFoodSafetyConcern';
  type: 'action';
  unsanitizedApiName: 'flag-food-safety-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagFoodSafetyConcern: flagFoodSafetyConcern = {
  apiName: 'flagFoodSafetyConcern',
  type: 'action',
  unsanitizedApiName: 'flag-food-safety-concern',
  osdkMetadata: $osdkMetadata,
};
