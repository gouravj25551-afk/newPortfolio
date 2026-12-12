export const OPEN_PALETTE_EVENT = 'open-command-palette'

/** Open the command palette from anywhere (e.g. the ⌘K button in the hero). */
export const openPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))
