export class ActionThrottle {
  protected after: number;
  protected count: number = 0;
  protected intervalId: number | undefined;
  protected callback: () => void;
  public constructor(after: number, callback: () => void) {
    this.after = after;
    this.callback = callback;
  }

  public increment() {
    if ((this.count += 1) === this.after) {
      this.callback();
    }
    clearInterval(this.intervalId);
    this.intervalId = setTimeout(() => (this.count = 0), 500);
  }
}

export function inputThrottle(timeout: number, callback: () => void) {
  let timer: number;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(callback, timeout);
  };
}
