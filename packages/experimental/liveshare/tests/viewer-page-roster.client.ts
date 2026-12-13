/**
 * Test-only client roster of the assembled viewer page.
 *
 * A served viewer page is the owner's own Web shell with the owner's client plugins; this roster is the
 * subset the viewer page specs need: the wire plugin, the Gateway, remote access, the Session/Workspace controllers,
 * Session status, the menu service, presentation plugins, and the Liveshare `./client` face, which mounts the viewer
 * surfaces when the carrier names a share. Every row is the package's own `/client` face registered as a module-table
 * factory. It must be imported only after {@link prepareViewerRemoteFaces} answered the generated
 * `/remote` faces these plugins import.
 *
 * @module @x1a0f3n9/dsh-experimental-liveshare/tests/viewer-page-roster
 */

import * as apiGateway from '@x1a0f3n9/dsh-api-gateway/client'
import * as apiRemoteAccess from '@x1a0f3n9/dsh-api-remote-access/client'
import * as apiRemotes from '@x1a0f3n9/dsh-api-remotes/client'
import * as apiSessionController from '@x1a0f3n9/dsh-api-session-controller/client'
import * as apiWorkspaceController from '@x1a0f3n9/dsh-api-workspace-controller/client'
import * as clientConnection from '@x1a0f3n9/dsh-client-connection/client'
import * as clientFileUpload from '@x1a0f3n9/dsh-client-file-upload/client'
import * as clientLocale from '@x1a0f3n9/dsh-client-locale/client'
import * as clientModules from '@x1a0f3n9/dsh-client-modules/client'
import * as clientResources from '@x1a0f3n9/dsh-client-resources/client'
import * as clientShortcuts from '@x1a0f3n9/dsh-client-shortcuts/client'
import * as uiAttachment from '@x1a0f3n9/dsh-client-ui-attachment/client'
import * as uiChat from '@x1a0f3n9/dsh-client-ui-chat/client'
import * as uiContextMenu from '@x1a0f3n9/dsh-client-ui-context-menu/client'
import * as uiConversation from '@x1a0f3n9/dsh-client-ui-conversation/client'
import * as uiDeliverables from '@x1a0f3n9/dsh-client-ui-deliverables/client'
import * as uiFileDrag from '@x1a0f3n9/dsh-client-ui-file-drag/client'
import * as uiLayout from '@x1a0f3n9/dsh-client-ui-layout/client'
import * as uiRenderer from '@x1a0f3n9/dsh-client-ui-renderer/client'
import * as uiResponsive from '@x1a0f3n9/dsh-client-ui-responsive/client'
import * as uiSession from '@x1a0f3n9/dsh-client-ui-session/client'
import * as uiSessionStatus from '@x1a0f3n9/dsh-client-ui-session-status/client'
import * as uiSettings from '@x1a0f3n9/dsh-client-ui-settings/client'
import * as uiSidebar from '@x1a0f3n9/dsh-client-ui-sidebar/client'
import * as uiSidebarRight from '@x1a0f3n9/dsh-client-ui-sidebar-right/client'
import * as uiTheme from '@x1a0f3n9/dsh-client-ui-theme/client'
import * as uiTool from '@x1a0f3n9/dsh-client-ui-tool/client'
import * as uiTrajectory from '@x1a0f3n9/dsh-client-ui-trajectory/client'
import * as uiWorkspace from '@x1a0f3n9/dsh-client-ui-workspace/client'
import * as typertRegistry from '@x1a0f3n9/dsh-typert-registry/client'
import * as liveshare from '../src/client/index.ts'

/** One module-table row: the entry id the Loader creates, and that plugin's client exports. */
export interface ViewerPageRosterRow {
  readonly id: string
  readonly exports: Readonly<Record<string, unknown>>
}

/** Entry id of the module-system bootstrap whose exports the facade hands to the module system. */
export const VIEWER_PAGE_BOOTSTRAP_ID = '@x1a0f3n9/dsh-client-modules'

/** The viewer page roster; Cordis composes these entries by service injection, so order is irrelevant. */
export const VIEWER_PAGE_ROSTER: readonly ViewerPageRosterRow[] = [
  { id: '@x1a0f3n9/dsh-typert-registry', exports: typertRegistry },
  { id: '@x1a0f3n9/dsh-experimental-liveshare', exports: liveshare },
  { id: VIEWER_PAGE_BOOTSTRAP_ID, exports: clientModules },
  { id: '@x1a0f3n9/dsh-client-connection', exports: clientConnection },
  { id: '@x1a0f3n9/dsh-api-gateway', exports: apiGateway },
  { id: '@x1a0f3n9/dsh-api-remote-access', exports: apiRemoteAccess },
  { id: '@x1a0f3n9/dsh-api-remotes', exports: apiRemotes },
  { id: '@x1a0f3n9/dsh-api-session-controller', exports: apiSessionController },
  { id: '@x1a0f3n9/dsh-api-workspace-controller', exports: apiWorkspaceController },
  { id: '@x1a0f3n9/dsh-client-file-upload', exports: clientFileUpload },
  { id: '@x1a0f3n9/dsh-client-locale', exports: clientLocale },
  { id: '@x1a0f3n9/dsh-client-resources', exports: clientResources },
  { id: '@x1a0f3n9/dsh-client-shortcuts', exports: clientShortcuts },
  { id: '@x1a0f3n9/dsh-client-ui-renderer', exports: uiRenderer },
  { id: '@x1a0f3n9/dsh-client-ui-theme', exports: uiTheme },
  { id: '@x1a0f3n9/dsh-client-ui-settings', exports: uiSettings },
  { id: '@x1a0f3n9/dsh-client-ui-layout', exports: uiLayout },
  { id: '@x1a0f3n9/dsh-client-ui-responsive', exports: uiResponsive },
  { id: '@x1a0f3n9/dsh-client-ui-session', exports: uiSession },
  { id: '@x1a0f3n9/dsh-client-ui-session-status', exports: uiSessionStatus },
  { id: '@x1a0f3n9/dsh-client-ui-sidebar', exports: uiSidebar },
  { id: '@x1a0f3n9/dsh-client-ui-conversation', exports: uiConversation },
  { id: '@x1a0f3n9/dsh-client-ui-chat', exports: uiChat },
  { id: '@x1a0f3n9/dsh-client-ui-context-menu', exports: uiContextMenu },
  { id: '@x1a0f3n9/dsh-client-ui-tool', exports: uiTool },
  { id: '@x1a0f3n9/dsh-client-ui-attachment', exports: uiAttachment },
  { id: '@x1a0f3n9/dsh-client-ui-file-drag', exports: uiFileDrag },
  { id: '@x1a0f3n9/dsh-client-ui-sidebar-right', exports: uiSidebarRight },
  { id: '@x1a0f3n9/dsh-client-ui-trajectory', exports: uiTrajectory },
  { id: '@x1a0f3n9/dsh-client-ui-deliverables', exports: uiDeliverables },
  { id: '@x1a0f3n9/dsh-client-ui-workspace', exports: uiWorkspace },
]
