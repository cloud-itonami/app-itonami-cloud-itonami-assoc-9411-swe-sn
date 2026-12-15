import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordComplianceFact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditTrailRef: {
      displayName: 'AuditTrailRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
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
    factId: {
      displayName: 'FactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factType: {
      displayName: 'FactType';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observedDate: {
      displayName: 'ObservedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Logs an adherence or violation observation against a specific regulatory rule for a member enterprise.
   */
  export interface Params {
    readonly auditTrailRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factId: ActionParam.PrimitiveType<'string'>;

    readonly factType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs an adherence or violation observation against a specific regulatory rule for a member enterprise.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordComplianceFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordComplianceFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs an adherence or violation observation against a specific regulatory rule for a member enterprise.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditTrailRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factId
 * @param {ActionParam.PrimitiveType<"string">} factType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} observedDate
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordComplianceFact extends ActionDefinition<recordComplianceFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordComplianceFact';
    description: 'Logs an adherence or violation observation against a specific regulatory rule for a member enterprise.';
    displayName: 'Record Compliance Fact';
    modifiedEntities: {
      ComplianceFact: {
        created: true;
        modified: false;
      };
    };
    parameters: recordComplianceFact.ParamsDefinition;
    rid: 'ri.action.record-compliance-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-compliance-fact';

    signatures: recordComplianceFact.Signatures;
  };
  apiName: 'recordComplianceFact';
  type: 'action';
  unsanitizedApiName: 'record-compliance-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordComplianceFact: recordComplianceFact = {
  apiName: 'recordComplianceFact',
  type: 'action',
  unsanitizedApiName: 'record-compliance-fact',
  osdkMetadata: $osdkMetadata,
};
