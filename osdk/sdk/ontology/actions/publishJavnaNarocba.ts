import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishJavnaNarocba {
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
    objavaDatum: {
      displayName: 'ObjavaDatum';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    postopekNaziv: {
      displayName: 'PostopekNaziv';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postopekTip: {
      displayName: 'PostopekTip';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    predvidenaVrednost: {
      displayName: 'PredvidenaVrednost';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Publishes a new public procurement procedure on e-JN, linking it to the applicable Zakon o javnem naročanju obligations and setting the objavaDatum.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly objavaDatum: ActionParam.PrimitiveType<'timestamp'>;

    readonly postopekNaziv: ActionParam.PrimitiveType<'string'>;

    readonly postopekTip?: ActionParam.PrimitiveType<'string'> | null;

    readonly predvidenaVrednost: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a new public procurement procedure on e-JN, linking it to the applicable Zakon o javnem naročanju obligations and setting the objavaDatum.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishJavnaNarocba.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishJavnaNarocba.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a new public procurement procedure on e-JN, linking it to the applicable Zakon o javnem naročanju obligations and setting the objavaDatum.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} objavaDatum
 * @param {ActionParam.PrimitiveType<"string">} postopekNaziv
 * @param {ActionParam.PrimitiveType<"string">} [postopekTip]
 * @param {ActionParam.PrimitiveType<"double">} predvidenaVrednost
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishJavnaNarocba extends ActionDefinition<publishJavnaNarocba.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishJavnaNarocba';
    description: 'Publishes a new public procurement procedure on e-JN, linking it to the applicable Zakon o javnem naročanju obligations and setting the objavaDatum.';
    displayName: 'Publish Procurement Notice';
    modifiedEntities: {
      JavnaNarocba: {
        created: true;
        modified: false;
      };
    };
    parameters: publishJavnaNarocba.ParamsDefinition;
    rid: 'ri.action.publish-javna-narocba';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-javna-narocba';

    signatures: publishJavnaNarocba.Signatures;
  };
  apiName: 'publishJavnaNarocba';
  type: 'action';
  unsanitizedApiName: 'publish-javna-narocba';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishJavnaNarocba: publishJavnaNarocba = {
  apiName: 'publishJavnaNarocba',
  type: 'action',
  unsanitizedApiName: 'publish-javna-narocba',
  osdkMetadata: $osdkMetadata,
};
