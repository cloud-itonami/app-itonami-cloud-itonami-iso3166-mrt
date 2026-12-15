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

export namespace ControleCncmp {
  export type PropertyKeys =
    | 'controleId'
    | 'createdAt'
    | 'dateControle'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'observations'
    | 'resultatControle'
    | 'typeControle'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly marches: MarchePublique.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ControleId'
     */
    readonly controleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DateControle'
     */
    readonly dateControle: $PropType['timestamp'] | undefined;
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
     *   display name: 'Observations'
     */
    readonly observations: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResultatControle'
     */
    readonly resultatControle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TypeControle'
     */
    readonly typeControle: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ControleCncmp, ControleCncmp.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ControleCncmp.Props = keyof ControleCncmp.Props,
  > = $Osdk.Instance<ControleCncmp, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ControleCncmp.Props = keyof ControleCncmp.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ControleCncmp extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ControleCncmp';
  primaryKeyApiName: 'controleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ControleCncmp.ObjectSet;
    props: ControleCncmp.Props;
    linksType: ControleCncmp.Links;
    strictProps: ControleCncmp.StrictProps;
    requiredProps: 'controleId';
    apiName: 'ControleCncmp';
    description: "An a priori or a posteriori control record issued by CNCMP (Commission Nationale de Contrôle des Marchés Publics) under the Prime Minister's oversight.";
    displayName: 'CNCMP Control Record';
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
    primaryKeyApiName: 'controleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ControleId'
       */
      controleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DateControle'
       */
      dateControle: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'Observations'
       */
      observations: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResultatControle'
       */
      resultatControle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TypeControle'
       */
      typeControle: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ControleCncmp';
    status: 'ACTIVE';
    titleProperty: 'controleId';
    type: 'object';
    visibility: undefined;
  };
}

export const ControleCncmp = {
  type: 'object',
  apiName: 'ControleCncmp',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'controleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ControleCncmp',
  },
} satisfies ControleCncmp & { internalDoNotUseMetadata: { rid: string } } as ControleCncmp;
