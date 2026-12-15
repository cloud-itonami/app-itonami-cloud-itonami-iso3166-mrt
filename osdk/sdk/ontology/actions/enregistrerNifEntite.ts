import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enregistrerNifEntite {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dateEnregistrement: {
      displayName: 'DateEnregistrement';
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
    entiteId: {
      displayName: 'EntiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estEligible: {
      displayName: 'EstEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    nif: {
      displayName: 'Nif';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    raisonSociale: {
      displayName: 'RaisonSociale';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Records a new NIF (Numéro d'Identification Fiscale) issued by DGI for a legal entity participating in public procurement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dateEnregistrement: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entiteId: ActionParam.PrimitiveType<'string'>;

    readonly estEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nif: ActionParam.PrimitiveType<'string'>;

    readonly raisonSociale: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new NIF (Numéro d'Identification Fiscale) issued by DGI for a legal entity participating in public procurement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enregistrerNifEntite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enregistrerNifEntite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new NIF (Numéro d'Identification Fiscale) issued by DGI for a legal entity participating in public procurement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dateEnregistrement
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entiteId
 * @param {ActionParam.PrimitiveType<"boolean">} [estEligible]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} nif
 * @param {ActionParam.PrimitiveType<"string">} raisonSociale
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enregistrerNifEntite extends ActionDefinition<enregistrerNifEntite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enregistrerNifEntite';
    description: "Records a new NIF (Numéro d'Identification Fiscale) issued by DGI for a legal entity participating in public procurement.";
    displayName: 'Register NIF for Legal Entity';
    modifiedEntities: {
      EntiteJuridique: {
        created: true;
        modified: false;
      };
    };
    parameters: enregistrerNifEntite.ParamsDefinition;
    rid: 'ri.action.enregistrer-nif-entite';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enregistrer-nif-entite';

    signatures: enregistrerNifEntite.Signatures;
  };
  apiName: 'enregistrerNifEntite';
  type: 'action';
  unsanitizedApiName: 'enregistrer-nif-entite';
  osdkMetadata: typeof $osdkMetadata;
}

export const enregistrerNifEntite: enregistrerNifEntite = {
  apiName: 'enregistrerNifEntite',
  type: 'action',
  unsanitizedApiName: 'enregistrer-nif-entite',
  osdkMetadata: $osdkMetadata,
};
