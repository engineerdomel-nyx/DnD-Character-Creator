import type { CampaignModuleEntry } from '../types/ttrpg.ts';
import { CAMPAIGN_MODULES_5E } from './campaignModules5e.ts';
import { CAMPAIGN_MODULES_CROSS_EDITION } from './campaignModulesCrossEdition.ts';
import { PF1E_CAMPAIGN_MODULES } from './campaignModulesPf1e.ts';
import { CAMPAIGN_MODULES_PF2E } from './campaignModulesPf2e.ts';

/**
 * Unified Campaign Module catalog uniting all edition-exclusive modules and
 * adventure paths for Pathfinder 1e, Pathfinder 2e, D&D 5e (2014), and D&D 5.5 (2024),
 * plus multi-system cross-edition campaigns, complete with all multi-book volumes
 * and associated Map Folio / Poster Map collections.
 */
export const CAMPAIGN_MODULES: CampaignModuleEntry[] = [
  ...CAMPAIGN_MODULES_CROSS_EDITION,
  ...CAMPAIGN_MODULES_5E,
  ...PF1E_CAMPAIGN_MODULES,
  ...CAMPAIGN_MODULES_PF2E,
];
