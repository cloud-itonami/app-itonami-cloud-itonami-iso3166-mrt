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

export namespace RegistreArmp {
  export type PropertyKeys =
    | 'createdAt'
    | 'dateCloture'
    | 'dateOuverture'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'numeroProcedure'
    | 'registreId'
    | 'statutProcedure'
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
     *   display name: 'DateCloture'
     */
    readonly dateCloture: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DateOuverture'
     */
    readonly dateOuverture: $PropType['timestamp'] | undefined;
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
     *   display name: 'NumeroProcedure'
     */
    readonly numeroProcedure: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistreId'
     */
    readonly registreId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StatutProcedure'
     */
    readonly statutProcedure: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RegistreArmp, RegistreArmp.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegistreArmp.Props = keyof RegistreArmp.Props,
  > = $Osdk.Instance<RegistreArmp, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegistreArmp.Props = keyof RegistreArmp.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegistreArmp extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegistreArmp';
  primaryKeyApiName: 'registreId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegistreArmp.ObjectSet;
    props: RegistreArmp.Props;
    linksType: RegistreArmp.Links;
    strictProps: RegistreArmp.StrictProps;
    requiredProps: 'registreId';
    apiName: 'RegistreArmp';
    description: 'A registry entry maintained by ARMP (Autorité de Régulation des Marchés Publics) tracking procurement procedures and compliance status.';
    displayName: 'ARMP Procurement Registry Entry';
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
    primaryKeyApiName: 'registreId';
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
       *   display name: 'DateCloture'
       */
      dateCloture: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DateOuverture'
       */
      dateOuverture: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'NumeroProcedure'
       */
      numeroProcedure: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistreId'
       */
      registreId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatutProcedure'
       */
      statutProcedure: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RegistreArmp';
    status: 'ACTIVE';
    titleProperty: 'registreId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegistreArmp = {
  type: 'object',
  apiName: 'RegistreArmp',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registreId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegistreArmp',
  },
} satisfies RegistreArmp & { internalDoNotUseMetadata: { rid: string } } as RegistreArmp;
