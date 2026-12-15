import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace markCardInactive {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cardLabel: {
      displayName: 'CardLabel';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sortOrder: {
      displayName: 'SortOrder';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    targetUrl: {
      displayName: 'TargetUrl';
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
    workspaceParam: {
      displayName: 'WorkspaceParam';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Sets isActive to false on a card entry, removing it from the rendered hub page on next build.
   */
  export interface Params {
    readonly cardLabel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sortOrder?: ActionParam.PrimitiveType<'integer'> | null;

    readonly targetUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workspaceParam: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isActive to false on a card entry, removing it from the rendered hub page on next build.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: markCardInactive.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<markCardInactive.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isActive to false on a card entry, removing it from the rendered hub page on next build.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cardLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} [sortOrder]
 * @param {ActionParam.PrimitiveType<"string">} targetUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workspaceParam
 */
export interface markCardInactive extends ActionDefinition<markCardInactive.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'markCardInactive';
    description: 'Sets isActive to false on a card entry, removing it from the rendered hub page on next build.';
    displayName: 'Mark Card Inactive';
    modifiedEntities: {
      KamiAppCard: {
        created: true;
        modified: false;
      };
    };
    parameters: markCardInactive.ParamsDefinition;
    rid: 'ri.action.mark-card-inactive';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mark-card-inactive';

    signatures: markCardInactive.Signatures;
  };
  apiName: 'markCardInactive';
  type: 'action';
  unsanitizedApiName: 'mark-card-inactive';
  osdkMetadata: typeof $osdkMetadata;
}

export const markCardInactive: markCardInactive = {
  apiName: 'markCardInactive',
  type: 'action',
  unsanitizedApiName: 'mark-card-inactive',
  osdkMetadata: $osdkMetadata,
};
