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

export namespace AvenantMarche {
  export type PropertyKeys =
    | 'avenantId'
    | 'createdAt'
    | 'dateAvenant'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'justification'
    | 'marcheId'
    | 'montantAvenant'
    | 'sousPlafond'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly marche: $SingleLinkAccessor<MarchePublique>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AvenantId'
     */
    readonly avenantId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DateAvenant'
     */
    readonly dateAvenant: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'Justification'
     */
    readonly justification: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MarcheId'
     */
    readonly marcheId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MontantAvenant'
     */
    readonly montantAvenant: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SousPlafond'
     */
    readonly sousPlafond: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AvenantMarche, AvenantMarche.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AvenantMarche.Props = keyof AvenantMarche.Props,
  > = $Osdk.Instance<AvenantMarche, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AvenantMarche.Props = keyof AvenantMarche.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AvenantMarche extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AvenantMarche';
  primaryKeyApiName: 'avenantId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AvenantMarche.ObjectSet;
    props: AvenantMarche.Props;
    linksType: AvenantMarche.Links;
    strictProps: AvenantMarche.StrictProps;
    requiredProps: 'avenantId';
    apiName: 'AvenantMarche';
    description: 'An avenant (contract amendment) under Article 53 of the Code des Marchés Publics, with value-ceiling validation against 20% of the base marché amount.';
    displayName: 'Contract Amendment';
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
      marche: $ObjectMetadata.Link<MarchePublique, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'avenantId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AvenantId'
       */
      avenantId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DateAvenant'
       */
      dateAvenant: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'Justification'
       */
      justification: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MarcheId'
       */
      marcheId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MontantAvenant'
       */
      montantAvenant: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SousPlafond'
       */
      sousPlafond: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.AvenantMarche';
    status: 'ACTIVE';
    titleProperty: 'avenantId';
    type: 'object';
    visibility: undefined;
  };
}

export const AvenantMarche = {
  type: 'object',
  apiName: 'AvenantMarche',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'avenantId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AvenantMarche',
  },
} satisfies AvenantMarche & { internalDoNotUseMetadata: { rid: string } } as AvenantMarche;
