/**
 * Mirrors reference `setProgress().loaded()` so Scene can defer rim + intro
 * until “loading” completes without the original LoadingProvider.
 */
export function createSceneProgress() {
  return {
    loaded: () =>
      new Promise<number>((resolve) => {
        resolve(100);
      }),
  };
}
