import AuditView from '@/src/views/AuditView.astro'
import ConfidentialiteView from '@/src/views/ConfidentialiteView.astro'
import ConseilView from '@/src/views/ConseilView.astro'
import ContactView from '@/src/views/ContactView.astro'
import ConvictionsView from '@/src/views/ConvictionsView.astro'
import MentionsLegalesView from '@/src/views/MentionsLegalesView.astro'
import MethodeView from '@/src/views/MethodeView.astro'
import SouveraineteView from '@/src/views/SouveraineteView.astro'
import type { CataloguePageId } from '@/lib/routes'

/**
 * Which body renders which catalogue page. The route is locale-generic, so
 * this is where a page id turns into a component; a new page is an entry
 * in lib/routes plus one line here, in every language at once.
 */
export const CATALOGUE_VIEWS = {
  conseil: ConseilView,
  audit: AuditView,
  methode: MethodeView,
  convictions: ConvictionsView,
  souverainete: SouveraineteView,
  contact: ContactView,
  mentionsLegales: MentionsLegalesView,
  confidentialite: ConfidentialiteView,
} satisfies Record<CataloguePageId, unknown>
