import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Ponudnik } from './Ponudnik.js';
import type { ZakonObligation } from './ZakonObligation.js';
import type { RevizijaPostopek } from './RevizijaPostopek.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace JavnaNarocba {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'objavaDatum'
    | 'postopekNaziv'
    | 'postopekTip'
    | 'predvidenaVrednost'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly obveznosti: ZakonObligation.ObjectSet;
    readonly ponudnik: $SingleLinkAccessor<Ponudnik>;
    readonly revizije: RevizijaPostopek.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObjavaDatum'
     */
    readonly objavaDatum: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PostopekNaziv'
     */
    readonly postopekNaziv: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PostopekTip'
     */
    readonly postopekTip: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PredvidenaVrednost'
     */
    readonly predvidenaVrednost: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<JavnaNarocba, JavnaNarocba.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JavnaNarocba.Props = keyof JavnaNarocba.Props,
  > = $Osdk.Instance<JavnaNarocba, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JavnaNarocba.Props = keyof JavnaNarocba.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface JavnaNarocba extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'JavnaNarocba';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: JavnaNarocba.ObjectSet;
    props: JavnaNarocba.Props;
    linksType: JavnaNarocba.Links;
    strictProps: JavnaNarocba.StrictProps;
    requiredProps: 'entityId';
    apiName: 'JavnaNarocba';
    description: 'A public procurement procedure initiated under the Zakon o javnem naročanju (Public Procurement Act) and conducted through the e-JN electronic tender portal.';
    displayName: 'Public Procurement Procedure (Javna naročba)';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      obveznosti: $ObjectMetadata.Link<ZakonObligation, true>;
      ponudnik: $ObjectMetadata.Link<Ponudnik, false>;
      revizije: $ObjectMetadata.Link<RevizijaPostopek, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObjavaDatum'
       */
      objavaDatum: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PostopekNaziv'
       */
      postopekNaziv: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PostopekTip'
       */
      postopekTip: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PredvidenaVrednost'
       */
      predvidenaVrednost: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.JavnaNarocba';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const JavnaNarocba = {
  type: 'object',
  apiName: 'JavnaNarocba',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.JavnaNarocba',
  },
} satisfies JavnaNarocba & { internalDoNotUseMetadata: { rid: string } } as JavnaNarocba;
