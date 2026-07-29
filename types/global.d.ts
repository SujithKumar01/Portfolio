export {};

declare global {
  interface Window {
    /**
     * Set by <CinematicBackground />. Lets the hero's CTAs nudge the canvas
     * scene on hover (0 → 1) without threading a context through the tree or
     * re-rendering React on pointer movement.
     */
    __sceneExcite?: (v: number) => void;
  }
}
