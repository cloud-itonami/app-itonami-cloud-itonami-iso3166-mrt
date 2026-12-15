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

export namespace EntiteJuridique {
  export type PropertyKeys =
    | 'createdAt'
    | 'dateEnregistrement'
    | 'egressPermitted'
    | 'entiteId'
    | 'estEligible'
    | 'executionMode'
    | 'governanceStatus'
    | 'nif'
    | 'raisonSociale'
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
     *   display name: 'DateEnregistrement'
     */
    readonly dateEnregistrement: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntiteId'
     */
    readonly entiteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EstEligible'
     */
    readonly estEligible: $PropType['boolean'] | undefined;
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
     *   display name: 'Nif'
     */
    readonly nif: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RaisonSociale'
     */
    readonly raisonSociale: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EntiteJuridique, EntiteJuridique.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EntiteJuridique.Props = keyof EntiteJuridique.Props,
  > = $Osdk.Instance<EntiteJuridique, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EntiteJuridique.Props = keyof EntiteJuridique.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EntiteJuridique extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EntiteJuridique';
  primaryKeyApiName: 'entiteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EntiteJuridique.ObjectSet;
    props: EntiteJuridique.Props;
    linksType: EntiteJuridique.Links;
    strictProps: EntiteJuridique.StrictProps;
    requiredProps: 'entiteId';
    apiName: 'EntiteJuridique';
    description: "A business or legal entity participating in public procurement, registered under Mauritania's national framework (not OHADA).";
    displayName: 'Legal Entity';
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
    primaryKeyApiName: 'entiteId';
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
       *   display name: 'DateEnregistrement'
       */
      dateEnregistrement: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntiteId'
       */
      entiteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstEligible'
       */
      estEligible: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'Nif'
       */
      nif: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RaisonSociale'
       */
      raisonSociale: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EntiteJuridique';
    status: 'ACTIVE';
    titleProperty: 'entiteId';
    type: 'object';
    visibility: undefined;
  };
}

export const EntiteJuridique = {
  type: 'object',
  apiName: 'EntiteJuridique',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entiteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EntiteJuridique',
  },
} satisfies EntiteJuridique & { internalDoNotUseMetadata: { rid: string } } as EntiteJuridique;
