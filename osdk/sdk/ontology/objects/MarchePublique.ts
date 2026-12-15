import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AvenantMarche } from './AvenantMarche.js';
import type { EntiteJuridique } from './EntiteJuridique.js';
import type { RegistreArmp } from './RegistreArmp.js';
import type { ControleCncmp } from './ControleCncmp.js';
import type { StatutJuridique } from './StatutJuridique.js';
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

export namespace MarchePublique {
  export type PropertyKeys =
    | 'controleId'
    | 'createdAt'
    | 'dateSignature'
    | 'egressPermitted'
    | 'entiteId'
    | 'estAmendable'
    | 'executionMode'
    | 'governanceStatus'
    | 'marcheId'
    | 'montantBase'
    | 'objetMarche'
    | 'registreId'
    | 'statutId'
    | 'typeMarche'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly avenants: AvenantMarche.ObjectSet;
    readonly controle: $SingleLinkAccessor<ControleCncmp>;
    readonly entite: $SingleLinkAccessor<EntiteJuridique>;
    readonly registre: $SingleLinkAccessor<RegistreArmp>;
    readonly statut: $SingleLinkAccessor<StatutJuridique>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ControleId'
     */
    readonly controleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DateSignature'
     */
    readonly dateSignature: $PropType['timestamp'] | undefined;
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
    readonly entiteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstAmendable'
     */
    readonly estAmendable: $PropType['boolean'] | undefined;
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
     *   display name: 'MarcheId'
     */
    readonly marcheId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MontantBase'
     */
    readonly montantBase: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObjetMarche'
     */
    readonly objetMarche: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistreId'
     */
    readonly registreId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatutId'
     */
    readonly statutId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TypeMarche'
     */
    readonly typeMarche: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MarchePublique, MarchePublique.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarchePublique.Props = keyof MarchePublique.Props,
  > = $Osdk.Instance<MarchePublique, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarchePublique.Props = keyof MarchePublique.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarchePublique extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarchePublique';
  primaryKeyApiName: 'marcheId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarchePublique.ObjectSet;
    props: MarchePublique.Props;
    linksType: MarchePublique.Links;
    strictProps: MarchePublique.StrictProps;
    requiredProps: 'marcheId';
    apiName: 'MarchePublique';
    description: 'A public-sector procurement contract (marché public) governed under the Code des Marchés Publics, including base amount and amendment tracking.';
    displayName: 'Public Procurement Contract';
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
      avenants: $ObjectMetadata.Link<AvenantMarche, true>;
      controle: $ObjectMetadata.Link<ControleCncmp, false>;
      entite: $ObjectMetadata.Link<EntiteJuridique, false>;
      registre: $ObjectMetadata.Link<RegistreArmp, false>;
      statut: $ObjectMetadata.Link<StatutJuridique, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'marcheId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ControleId'
       */
      controleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DateSignature'
       */
      dateSignature: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      entiteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstAmendable'
       */
      estAmendable: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'MarcheId'
       */
      marcheId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MontantBase'
       */
      montantBase: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObjetMarche'
       */
      objetMarche: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistreId'
       */
      registreId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatutId'
       */
      statutId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TypeMarche'
       */
      typeMarche: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MarchePublique';
    status: 'ACTIVE';
    titleProperty: 'marcheId';
    type: 'object';
    visibility: undefined;
  };
}

export const MarchePublique = {
  type: 'object',
  apiName: 'MarchePublique',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'marcheId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarchePublique',
  },
} satisfies MarchePublique & { internalDoNotUseMetadata: { rid: string } } as MarchePublique;
