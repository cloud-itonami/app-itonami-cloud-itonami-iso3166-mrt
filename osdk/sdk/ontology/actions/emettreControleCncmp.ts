import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emettreControleCncmp {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    controleId: {
      displayName: 'ControleId';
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
    dateControle: {
      displayName: 'DateControle';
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
    observations: {
      displayName: 'Observations';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resultatControle: {
      displayName: 'ResultatControle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    typeControle: {
      displayName: 'TypeControle';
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
   * Creates an a priori or a posteriori control record by CNCMP for a given procurement contract.
   */
  export interface Params {
    readonly controleId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dateControle: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly observations?: ActionParam.PrimitiveType<'string'> | null;

    readonly resultatControle: ActionParam.PrimitiveType<'string'>;

    readonly typeControle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an a priori or a posteriori control record by CNCMP for a given procurement contract.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emettreControleCncmp.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emettreControleCncmp.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an a priori or a posteriori control record by CNCMP for a given procurement contract.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} controleId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dateControle
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [observations]
 * @param {ActionParam.PrimitiveType<"string">} resultatControle
 * @param {ActionParam.PrimitiveType<"string">} typeControle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emettreControleCncmp extends ActionDefinition<emettreControleCncmp.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emettreControleCncmp';
    description: 'Creates an a priori or a posteriori control record by CNCMP for a given procurement contract.';
    displayName: 'Issue CNCMP Control Record';
    modifiedEntities: {
      ControleCncmp: {
        created: true;
        modified: false;
      };
    };
    parameters: emettreControleCncmp.ParamsDefinition;
    rid: 'ri.action.emettre-controle-cncmp';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emettre-controle-cncmp';

    signatures: emettreControleCncmp.Signatures;
  };
  apiName: 'emettreControleCncmp';
  type: 'action';
  unsanitizedApiName: 'emettre-controle-cncmp';
  osdkMetadata: typeof $osdkMetadata;
}

export const emettreControleCncmp: emettreControleCncmp = {
  apiName: 'emettreControleCncmp',
  type: 'action',
  unsanitizedApiName: 'emettre-controle-cncmp',
  osdkMetadata: $osdkMetadata,
};
