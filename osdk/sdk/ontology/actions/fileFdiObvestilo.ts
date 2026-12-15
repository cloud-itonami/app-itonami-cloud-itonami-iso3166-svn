import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileFdiObvestilo {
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
    investicijaZnesek: {
      displayName: 'InvesticijaZnesek';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    investitorDrzava: {
      displayName: 'InvestitorDrzava';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    obvestiloOddano: {
      displayName: 'ObvestiloOddano';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    oddanoDatum: {
      displayName: 'OddanoDatum';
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
   * Files a foreign direct investment notification under ZSInv amended provisions implementing EU Regulation 2019/452, or flags a missing filing as fdi-notification-missing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly investicijaZnesek: ActionParam.PrimitiveType<'double'>;

    readonly investitorDrzava: ActionParam.PrimitiveType<'string'>;

    readonly obvestiloOddano: ActionParam.PrimitiveType<'boolean'>;

    readonly oddanoDatum?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Files a foreign direct investment notification under ZSInv amended provisions implementing EU Regulation 2019/452, or flags a missing filing as fdi-notification-missing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileFdiObvestilo.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileFdiObvestilo.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Files a foreign direct investment notification under ZSInv amended provisions implementing EU Regulation 2019/452, or flags a missing filing as fdi-notification-missing.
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
 * @param {ActionParam.PrimitiveType<"double">} investicijaZnesek
 * @param {ActionParam.PrimitiveType<"string">} investitorDrzava
 * @param {ActionParam.PrimitiveType<"boolean">} obvestiloOddano
 * @param {ActionParam.PrimitiveType<"timestamp">} [oddanoDatum]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileFdiObvestilo extends ActionDefinition<fileFdiObvestilo.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileFdiObvestilo';
    description: 'Files a foreign direct investment notification under ZSInv amended provisions implementing EU Regulation 2019/452, or flags a missing filing as fdi-notification-missing.';
    displayName: 'File FDI Notification';
    modifiedEntities: {
      FdiObvestilo: {
        created: true;
        modified: false;
      };
    };
    parameters: fileFdiObvestilo.ParamsDefinition;
    rid: 'ri.action.file-fdi-obvestilo';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-fdi-obvestilo';

    signatures: fileFdiObvestilo.Signatures;
  };
  apiName: 'fileFdiObvestilo';
  type: 'action';
  unsanitizedApiName: 'file-fdi-obvestilo';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileFdiObvestilo: fileFdiObvestilo = {
  apiName: 'fileFdiObvestilo',
  type: 'action',
  unsanitizedApiName: 'file-fdi-obvestilo',
  osdkMetadata: $osdkMetadata,
};
