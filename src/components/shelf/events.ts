/**
 * Other islands (the category index, Spec 002 AC2-11) ask the shelf to open a
 * curation by dispatching this event on window, after their link has scrolled to
 * #shelf. Without JavaScript the link still scrolls to the shelf.
 */
export const SHELF_CURATION_EVENT = "marigo:shelf-curation";

export function requestShelfCuration(id: string) {
  window.dispatchEvent(new CustomEvent<string>(SHELF_CURATION_EVENT, { detail: id }));
}
