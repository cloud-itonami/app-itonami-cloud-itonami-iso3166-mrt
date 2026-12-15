import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace cloturerProcedureRegistre {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dateCloture: {
      displayName: 'DateCloture';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dateOuverture: {
      displayName: 'DateOuverture';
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
    numeroProcedure: {
      displayName: 'NumeroProcedure';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registreId: {
      displayName: 'RegistreId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statutProcedure: {
      displayName: 'StatutProcedure';
      multiplicity: false;
      nullable: true;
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
   * Closes an open procurement procedure in the ARMP registry, recording the closure date and final status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dateCloture: ActionParam.PrimitiveType<'timestamp'>;

    readonly dateOuverture: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly numeroProcedure: ActionParam.PrimitiveType<'string'>;

    readonly registreId: ActionParam.PrimitiveType<'string'>;

    readonly statutProcedure?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Closes an open procurement procedure in the ARMP registry, recording the closure date and final status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: cloturerProcedureRegistre.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<cloturerProcedureRegistre.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Closes an open procurement procedure in the ARMP registry, recording the closure date and final status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dateCloture
 * @param {ActionParam.PrimitiveType<"timestamp">} dateOuverture
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} numeroProcedure
 * @param {ActionParam.PrimitiveType<"string">} registreId
 * @param {ActionParam.PrimitiveType<"string">} [statutProcedure]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface cloturerProcedureRegistre extends ActionDefinition<cloturerProcedureRegistre.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'cloturerProcedureRegistre';
    description: 'Closes an open procurement procedure in the ARMP registry, recording the closure date and final status.';
    displayName: 'Close ARMP Procurement Procedure';
    modifiedEntities: {
      RegistreArmp: {
        created: true;
        modified: false;
      };
    };
    parameters: cloturerProcedureRegistre.ParamsDefinition;
    rid: 'ri.action.cloturer-procedure-registre';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'cloturer-procedure-registre';

    signatures: cloturerProcedureRegistre.Signatures;
  };
  apiName: 'cloturerProcedureRegistre';
  type: 'action';
  unsanitizedApiName: 'cloturer-procedure-registre';
  osdkMetadata: typeof $osdkMetadata;
}

export const cloturerProcedureRegistre: cloturerProcedureRegistre = {
  apiName: 'cloturerProcedureRegistre',
  type: 'action',
  unsanitizedApiName: 'cloturer-procedure-registre',
  osdkMetadata: $osdkMetadata,
};
