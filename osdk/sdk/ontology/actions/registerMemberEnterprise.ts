import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMemberEnterprise {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    enterpriseId: {
      displayName: 'EnterpriseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    enterpriseName: {
      displayName: 'EnterpriseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    joinedDate: {
      displayName: 'JoinedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    membershipTier: {
      displayName: 'MembershipTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orgNumber: {
      displayName: 'OrgNumber';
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
   * Registers a new enterprise as a member of Svenskt Näringsliv and assigns it to an industry sector.
   */
  export interface Params {
    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enterpriseId: ActionParam.PrimitiveType<'string'>;

    readonly enterpriseName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly joinedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly membershipTier: ActionParam.PrimitiveType<'string'>;

    readonly orgNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new enterprise as a member of Svenskt Näringsliv and assigns it to an industry sector.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMemberEnterprise.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMemberEnterprise.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new enterprise as a member of Svenskt Näringsliv and assigns it to an industry sector.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} enterpriseId
 * @param {ActionParam.PrimitiveType<"string">} enterpriseName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [joinedDate]
 * @param {ActionParam.PrimitiveType<"string">} membershipTier
 * @param {ActionParam.PrimitiveType<"string">} orgNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMemberEnterprise extends ActionDefinition<registerMemberEnterprise.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMemberEnterprise';
    description: 'Registers a new enterprise as a member of Svenskt Näringsliv and assigns it to an industry sector.';
    displayName: 'Register Member Enterprise';
    modifiedEntities: {
      MemberEnterprise: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMemberEnterprise.ParamsDefinition;
    rid: 'ri.action.register-member-enterprise';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-member-enterprise';

    signatures: registerMemberEnterprise.Signatures;
  };
  apiName: 'registerMemberEnterprise';
  type: 'action';
  unsanitizedApiName: 'register-member-enterprise';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMemberEnterprise: registerMemberEnterprise = {
  apiName: 'registerMemberEnterprise',
  type: 'action',
  unsanitizedApiName: 'register-member-enterprise',
  osdkMetadata: $osdkMetadata,
};
