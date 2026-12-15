import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace adoptGovernancePolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adoptedDate: {
      displayName: 'AdoptedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isBinding: {
      displayName: 'IsBinding';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyName: {
      displayName: 'PolicyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyScope: {
      displayName: 'PolicyScope';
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
    versionNumber: {
      displayName: 'VersionNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Formally adopts a new version of a governance policy and binds it to applicable rules.
   */
  export interface Params {
    readonly adoptedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBinding?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly policyScope: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versionNumber: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Formally adopts a new version of a governance policy and binds it to applicable rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: adoptGovernancePolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<adoptGovernancePolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Formally adopts a new version of a governance policy and binds it to applicable rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [adoptedDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBinding]
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"string">} policyScope
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} versionNumber
 */
export interface adoptGovernancePolicy extends ActionDefinition<adoptGovernancePolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'adoptGovernancePolicy';
    description: 'Formally adopts a new version of a governance policy and binds it to applicable rules.';
    displayName: 'Adopt Governance Policy';
    modifiedEntities: {
      GovernancePolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: adoptGovernancePolicy.ParamsDefinition;
    rid: 'ri.action.adopt-governance-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'adopt-governance-policy';

    signatures: adoptGovernancePolicy.Signatures;
  };
  apiName: 'adoptGovernancePolicy';
  type: 'action';
  unsanitizedApiName: 'adopt-governance-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const adoptGovernancePolicy: adoptGovernancePolicy = {
  apiName: 'adoptGovernancePolicy',
  type: 'action',
  unsanitizedApiName: 'adopt-governance-policy',
  osdkMetadata: $osdkMetadata,
};
