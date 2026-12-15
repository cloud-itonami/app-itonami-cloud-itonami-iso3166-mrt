import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifierPlafondAvenant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    avenantId: {
      displayName: 'AvenantId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dateAvenant: {
      displayName: 'DateAvenant';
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
    justification: {
      displayName: 'Justification';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    marcheId: {
      displayName: 'MarcheId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    montantAvenant: {
      displayName: 'MontantAvenant';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sousPlafond: {
      displayName: 'SousPlafond';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Validates that an avenant amount does not exceed 20% of the base marché amount per Article 53 of the Code des Marchés Publics.
   */
  export interface Params {
    readonly avenantId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dateAvenant: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly justification: ActionParam.PrimitiveType<'string'>;

    readonly marcheId?: ActionParam.PrimitiveType<'string'> | null;

    readonly montantAvenant: ActionParam.PrimitiveType<'double'>;

    readonly sousPlafond?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates that an avenant amount does not exceed 20% of the base marché amount per Article 53 of the Code des Marchés Publics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifierPlafondAvenant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifierPlafondAvenant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validates that an avenant amount does not exceed 20% of the base marché amount per Article 53 of the Code des Marchés Publics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} avenantId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dateAvenant
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} justification
 * @param {ActionParam.PrimitiveType<"string">} [marcheId]
 * @param {ActionParam.PrimitiveType<"double">} montantAvenant
 * @param {ActionParam.PrimitiveType<"boolean">} [sousPlafond]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifierPlafondAvenant extends ActionDefinition<verifierPlafondAvenant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifierPlafondAvenant';
    description: 'Validates that an avenant amount does not exceed 20% of the base marché amount per Article 53 of the Code des Marchés Publics.';
    displayName: 'Verify Amendment Value Ceiling';
    modifiedEntities: {
      AvenantMarche: {
        created: true;
        modified: false;
      };
    };
    parameters: verifierPlafondAvenant.ParamsDefinition;
    rid: 'ri.action.verifier-plafond-avenant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verifier-plafond-avenant';

    signatures: verifierPlafondAvenant.Signatures;
  };
  apiName: 'verifierPlafondAvenant';
  type: 'action';
  unsanitizedApiName: 'verifier-plafond-avenant';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifierPlafondAvenant: verifierPlafondAvenant = {
  apiName: 'verifierPlafondAvenant',
  type: 'action',
  unsanitizedApiName: 'verifier-plafond-avenant',
  osdkMetadata: $osdkMetadata,
};
