import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarchePublique } from './MarchePublique.js';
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

export namespace StatutJuridique {
  export type PropertyKeys =
    | 'createdAt'
    | 'dateEntreeEnVigueur'
    | 'egressPermitted'
    | 'estAbroge'
    | 'executionMode'
    | 'governanceStatus'
    | 'journalOfficiel'
    | 'referenceLegale'
    | 'statutId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly marches: MarchePublique.ObjectSet;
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
     *   display name: 'DateEntreeEnVigueur'
     */
    readonly dateEntreeEnVigueur: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstAbroge'
     */
    readonly estAbroge: $PropType['boolean'] | undefined;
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
     *   display name: 'JournalOfficiel'
     */
    readonly journalOfficiel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReferenceLegale'
     */
    readonly referenceLegale: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatutId'
     */
    readonly statutId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<StatutJuridique, StatutJuridique.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatutJuridique.Props = keyof StatutJuridique.Props,
  > = $Osdk.Instance<StatutJuridique, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatutJuridique.Props = keyof StatutJuridique.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StatutJuridique extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StatutJuridique';
  primaryKeyApiName: 'statutId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StatutJuridique.ObjectSet;
    props: StatutJuridique.Props;
    linksType: StatutJuridique.Links;
    strictProps: StatutJuridique.StrictProps;
    requiredProps: 'statutId';
    apiName: 'StatutJuridique';
    description: 'A statutory reference record from the Code des Marchés Publics or related legislation, used as a compliance authority.';
    displayName: 'Legal Statute Record';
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
      marches: $ObjectMetadata.Link<MarchePublique, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'statutId';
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
       *   display name: 'DateEntreeEnVigueur'
       */
      dateEntreeEnVigueur: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstAbroge'
       */
      estAbroge: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'JournalOfficiel'
       */
      journalOfficiel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferenceLegale'
       */
      referenceLegale: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatutId'
       */
      statutId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.StatutJuridique';
    status: 'ACTIVE';
    titleProperty: 'statutId';
    type: 'object';
    visibility: undefined;
  };
}

export const StatutJuridique = {
  type: 'object',
  apiName: 'StatutJuridique',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'statutId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StatutJuridique',
  },
} satisfies StatutJuridique & { internalDoNotUseMetadata: { rid: string } } as StatutJuridique;
