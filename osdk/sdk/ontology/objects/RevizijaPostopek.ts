import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { JavnaNarocba } from './JavnaNarocba.js';
import type { AuditZapis } from './AuditZapis.js';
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

export namespace RevizijaPostopek {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'revizijaOddana'
    | 'revizijaOdprta'
    | 'revizijaSklep'
    | 'revizijaVlagatelj'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly narocba: $SingleLinkAccessor<JavnaNarocba>;
    readonly zapisi: AuditZapis.ObjectSet;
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
     *   display name: 'RevizijaOddana'
     */
    readonly revizijaOddana: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevizijaOdprta'
     */
    readonly revizijaOdprta: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevizijaSklep'
     */
    readonly revizijaSklep: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevizijaVlagatelj'
     */
    readonly revizijaVlagatelj: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RevizijaPostopek, RevizijaPostopek.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RevizijaPostopek.Props = keyof RevizijaPostopek.Props,
  > = $Osdk.Instance<RevizijaPostopek, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RevizijaPostopek.Props = keyof RevizijaPostopek.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RevizijaPostopek extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RevizijaPostopek';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RevizijaPostopek.ObjectSet;
    props: RevizijaPostopek.Props;
    linksType: RevizijaPostopek.Links;
    strictProps: RevizijaPostopek.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RevizijaPostopek';
    description: 'A review procedure before the Državna revizijska komisija (DKOM) challenging the legality of a procurement award.';
    displayName: 'Procurement Review Procedure (Revizijski postopek)';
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
      narocba: $ObjectMetadata.Link<JavnaNarocba, false>;
      zapisi: $ObjectMetadata.Link<AuditZapis, true>;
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
       *   display name: 'RevizijaOddana'
       */
      revizijaOddana: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevizijaOdprta'
       */
      revizijaOdprta: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevizijaSklep'
       */
      revizijaSklep: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevizijaVlagatelj'
       */
      revizijaVlagatelj: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RevizijaPostopek';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RevizijaPostopek = {
  type: 'object',
  apiName: 'RevizijaPostopek',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RevizijaPostopek',
  },
} satisfies RevizijaPostopek & { internalDoNotUseMetadata: { rid: string } } as RevizijaPostopek;
