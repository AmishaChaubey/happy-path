/**
 * Campaign Mapper Integration Helper
 * 
 * This helper connects all services and triggers appropriate
 * notifications and audit logs for Campaign Mapper actions.
 */

import { NotificationHelpers } from '@/app/services/NotificationService';
import { AuditHelpers } from '@/app/services/AuditService';
import { toast } from 'sonner';
import type { Campaign, FieldChange } from '@/types/campaign.types';

export class CampaignMapperHelper {
  /**
   * Handle campaign creation with full integration
   */
  static handleCreate(campaign: Campaign, userId: string) {
    // Audit log
    AuditHelpers.campaignCreated(campaign.id, campaign.name, {
      client: campaign.client,
      manager: campaign.manager,
      budget: campaign.budget,
      startDate: campaign.startDate,
    });

    // Notification
    NotificationHelpers.campaignCreated(campaign.id, campaign.name, userId);

    // Toast
    toast.success(`Campaign "${campaign.name}" created successfully!`);

    // TODO: Sync to other modules
    // - Financial Dashboard: budget allocation
    // - Staffing Planner: resource requirements
    // - Dashboard: update metrics
  }

  /**
   * Handle campaign update with change tracking
   */
  static handleUpdate(
    campaignId: string,
    campaignName: string,
    changes: FieldChange[],
    userId: string
  ) {
    // Audit log with changes
    AuditHelpers.campaignUpdated(campaignId, campaignName, changes);

    // Toast
    toast.success(`Campaign "${campaignName}" updated`);

    // Create version history entry
    // TODO: Add to version history array
  }

  /**
   * Handle campaign archive
   */
  static handleArchive(campaign: Campaign, userId: string) {
    // Audit log
    AuditHelpers.campaignArchived(campaign.id, campaign.name);

    // Notification
    NotificationHelpers.campaignArchived(campaign.id, campaign.name, userId);

    // Toast
    toast.success(`Campaign "${campaign.name}" archived`);
  }

  /**
   * Handle campaign deletion
   */
  static handleDelete(campaignId: string, campaignName: string, userId: string) {
    // Audit log
    AuditHelpers.campaignDeleted(campaignId, campaignName);

    // Notification
    NotificationHelpers.campaignDeleted(campaignName, userId);

    // Toast
    toast.success(`Campaign "${campaignName}" deleted permanently`);
  }

  /**
   * Handle status change
   */
  static handleStatusChange(
    campaignId: string,
    campaignName: string,
    oldStatus: string,
    newStatus: string,
    userId: string
  ) {
    // Audit log
    AuditHelpers.campaignStatusChanged(campaignId, campaignName, oldStatus, newStatus);

    // Notification
    NotificationHelpers.campaignStatusChanged(campaignId, campaignName, oldStatus, newStatus, userId);

    // Toast
    toast.success(`Campaign status changed to ${newStatus}`);
  }

  /**
   * Handle project mapping
   */
  static handleProjectMapping(
    campaignId: string,
    campaignName: string,
    projectId: string,
    projectName: string,
    taskCount: number,
    userId: string
  ) {
    // Audit log
    AuditHelpers.campaignProjectMapped(campaignId, campaignName, projectId, projectName, taskCount);

    // Toast
    toast.success(`Mapped ${taskCount} tasks from "${projectName}"`);
  }

  /**
   * Handle campaign duplication
   */
  static handleDuplicate(
    originalId: string,
    originalName: string,
    newId: string,
    newName: string,
    userId: string
  ) {
    // Audit log
    AuditHelpers.campaignDuplicated(originalId, originalName, newId, newName);

    // Toast
    toast.success(`Campaign duplicated: ${newName}`);
  }

  /**
   * Handle bulk archive
   */
  static handleBulkArchive(campaignIds: string[], userId: string) {
    // Audit log
    AuditHelpers.bulkArchive(campaignIds, campaignIds.length);

    // Toast
    toast.success(`${campaignIds.length} campaign(s) archived`);
  }

  /**
   * Handle bulk delete
   */
  static handleBulkDelete(campaignIds: string[], userId: string) {
    // Audit log
    AuditHelpers.bulkDelete(campaignIds, campaignIds.length);

    // Toast
    toast.success(`${campaignIds.length} campaign(s) deleted permanently`);
  }

  /**
   * Handle budget warning
   */
  static handleBudgetWarning(
    campaignId: string,
    campaignName: string,
    percentage: number,
    recipients: string[]
  ) {
    // Notification
    NotificationHelpers.campaignBudgetWarning(campaignId, campaignName, percentage, recipients);

    // Already handled by useEffect in CampaignMapper
  }

  /**
   * Handle budget exceeded
   */
  static handleBudgetExceeded(
    campaignId: string,
    campaignName: string,
    recipients: string[]
  ) {
    // Notification
    NotificationHelpers.campaignBudgetExceeded(campaignId, campaignName, recipients);

    // Already handled by useEffect in CampaignMapper
  }
}

/**
 * Usage in CampaignMapper:
 * 
 * import { CampaignMapperHelper } from '@/app/helpers/CampaignMapperHelper';
 * 
 * const handleCreateCampaign = async () => {
 *   // ... validation
 *   
 *   const newCampaign = { ... };
 *   setCampaigns([...campaigns, newCampaign]);
 *   
 *   // Use helper
 *   CampaignMapperHelper.handleCreate(newCampaign, currentUser.id);
 * };
 */
