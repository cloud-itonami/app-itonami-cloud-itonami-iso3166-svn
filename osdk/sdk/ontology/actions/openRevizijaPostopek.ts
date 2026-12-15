import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openRevizijaPostopek {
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
    revizijaOddana: {
      displayName: 'RevizijaOddana';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    revizijaOdprta: {
      displayName: 'RevizijaOdprta';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    revizijaSklep: {
      displayName: 'RevizijaSklep';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revizijaVlagatelj: {
      displayName: 'RevizijaVlagatelj';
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
   * Initiates a procurement review procedure before the Državna revizijska komisija (DKOM) challenging a procurement award, recording the revizijaOddana timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly revizijaOddana: ActionParam.PrimitiveType<'timestamp'>;

    readonly revizijaOdprta?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly revizijaSklep: ActionParam.PrimitiveType<'string'>;

    readonly revizijaVlagatelj: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a procurement review procedure before the Državna revizijska komisija (DKOM) challenging a procurement award, recording the revizijaOddana timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openRevizijaPostopek.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openRevizijaPostopek.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a procurement review procedure before the Državna revizijska komisija (DKOM) challenging a procurement award, recording the revizijaOddana timestamp.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} revizijaOddana
 * @param {ActionParam.PrimitiveType<"boolean">} [revizijaOdprta]
 * @param {ActionParam.PrimitiveType<"string">} revizijaSklep
 * @param {ActionParam.PrimitiveType<"string">} revizijaVlagatelj
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openRevizijaPostopek extends ActionDefinition<openRevizijaPostopek.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openRevizijaPostopek';
    description: 'Initiates a procurement review procedure before the Državna revizijska komisija (DKOM) challenging a procurement award, recording the revizijaOddana timestamp.';
    displayName: 'Open Review Procedure';
    modifiedEntities: {
      RevizijaPostopek: {
        created: true;
        modified: false;
      };
    };
    parameters: openRevizijaPostopek.ParamsDefinition;
    rid: 'ri.action.open-revizija-postopek';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-revizija-postopek';

    signatures: openRevizijaPostopek.Signatures;
  };
  apiName: 'openRevizijaPostopek';
  type: 'action';
  unsanitizedApiName: 'open-revizija-postopek';
  osdkMetadata: typeof $osdkMetadata;
}

export const openRevizijaPostopek: openRevizijaPostopek = {
  apiName: 'openRevizijaPostopek',
  type: 'action',
  unsanitizedApiName: 'open-revizija-postopek',
  osdkMetadata: $osdkMetadata,
};
