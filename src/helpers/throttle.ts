type closure = () => unknown;

export class Throttle {
  // Stores the ID of the active interval (if any).
  protected activeCoroutine?: number;

  // Stores the callback to be executed at each interval.
  protected callback?: closure;

  // Private constructor to enforce factory method usage.
  private constructor() {}

  /**
   * Creates and starts an interval timer instance.
   *
   * @param callback The function to execute periodically.
   * @param interval The interval (in milliseconds) between executions.
   * @param immediate If true, the callback is executed immediately upon start.
   * @returns An instance of the Throttle.
   */
  public static atInterval(callback: closure, interval: number, immediate: boolean = false): Throttle {
    const instance = new Throttle();
    instance.callback = callback;
    instance.start(interval, immediate);
    return instance;
  }

  /**
   * Starts the timer to execute the callback at the specified interval.
   *
   * @param interval The interval (in milliseconds) between executions.
   * @param immediate If true, the callback is executed immediately upon start.
   */
  protected start(interval: number, immediate: boolean): void {
    if (this.callback !== undefined) {
      // Set the interval and store the active coroutine ID.
      this.activeCoroutine = setInterval(this.callback.bind(this), interval);
      // Execute the callback immediately if requested.
      if (immediate) {
        this.run();
      }
    }
  }

  /**
   * Executes the callback immediately.
   */
  public run(): void {
    if (this.callback !== undefined) {
      this.callback();
    }
  }

  /**
   * Stops the timer and clears the interval.
   */
  public stop(): void {
    if (this.activeCoroutine !== undefined) {
      clearInterval(this.activeCoroutine);
      this.activeCoroutine = undefined;
    }
  }
}
