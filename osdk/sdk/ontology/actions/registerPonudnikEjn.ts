import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPonudnikEjn {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aktivnaUzavetitev: {
      displayName: 'AktivnaUzavetitev';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    davcnaStevilka: {
      displayName: 'DavcnaStevilka';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ponudnikName: {
      displayName: 'PonudnikName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registracijaDatum: {
      displayName: 'RegistracijaDatum';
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
   * Registers a new already-incorporated operator as a bidder (ponudnik) on the e-JN electronic tender portal, validating the davčna številka and activating the registration.
   */
  export interface Params {
    readonly aktivnaUzavetitev?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly davcnaStevilka: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ponudnikName: ActionParam.PrimitiveType<'string'>;

    readonly registracijaDatum: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new already-incorporated operator as a bidder (ponudnik) on the e-JN electronic tender portal, validating the davčna številka and activating the registration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPonudnikEjn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPonudnikEjn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new already-incorporated operator as a bidder (ponudnik) on the e-JN electronic tender portal, validating the davčna številka and activating the registration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [aktivnaUzavetitev]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} davcnaStevilka
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ponudnikName
 * @param {ActionParam.PrimitiveType<"timestamp">} registracijaDatum
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPonudnikEjn extends ActionDefinition<registerPonudnikEjn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPonudnikEjn';
    description: 'Registers a new already-incorporated operator as a bidder (ponudnik) on the e-JN electronic tender portal, validating the davčna številka and activating the registration.';
    displayName: 'Register Bidder on e-JN';
    modifiedEntities: {
      Ponudnik: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPonudnikEjn.ParamsDefinition;
    rid: 'ri.action.register-ponudnik-ejn';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-ponudnik-ejn';

    signatures: registerPonudnikEjn.Signatures;
  };
  apiName: 'registerPonudnikEjn';
  type: 'action';
  unsanitizedApiName: 'register-ponudnik-ejn';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPonudnikEjn: registerPonudnikEjn = {
  apiName: 'registerPonudnikEjn',
  type: 'action',
  unsanitizedApiName: 'register-ponudnik-ejn',
  osdkMetadata: $osdkMetadata,
};
