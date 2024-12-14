export class FormValidator {
  //@ts-ignore
  protected inputs: NodeListOf<HTMLInputElement>;
  protected container: Element;

  constructor(container: Element) {
    this.container = container;
    this.recalculateInputs();
  }

  public recalculateInputs(): void {
    if (this.container) {
      this.inputs = this.container.querySelectorAll('input');
    }
  }

  protected required(input: HTMLInputElement) {
    if (input.required === undefined) {
      return;
    }

    if (input.required && input.value.trim() === '') {
      throw Error('required');
    }
  }

  protected type(input: HTMLInputElement) {
    if (input.type === undefined || input.value.trim() === '') {
      return;
    }

    if (input.type === 'number' && isNaN(Number(input.value))) {
      throw Error('invalid number');
    } else if (input.type === 'email' && !/^\S+@\S+\.\S+$/.test(input.value)) {
      throw Error('invalid email');
    } else if (input.type === 'url' && this.isValidHttpUrl(input.value) === null) {
      throw Error('invalid email');
    }
  }

  protected length(input: HTMLInputElement) {
    const length = input.value.trim().length;
    const min = Number(input.minLength || '-1');
    const max = Number(input.maxLength || '-1');

    if ((min === -1 && max === -1) || length === 0) {
      return;
    }

    if (min > -1 && length < min) {
      throw Error(`value too short. min character limit is ${input.minLength}`);
    } else if (max > -1 && length > max) {
      throw Error(`value too long. max character limit is ${input.maxLength}`);
    }
  }

  protected range(input: HTMLInputElement) {
    if ((input.min.trim() === '' && input.max.trim() === '') || input.value.trim() === '') {
      return;
    }

    const min = Number(input.min.trim());
    const max = Number(input.max.trim());
    const value = Number(input.value.trim());

    if (min > -1 && value < min) {
      throw Error(`value cant be bellow ${min}`);
    } else if (max > -1 && value > max) {
      throw Error(`value cant be above ${max}`);
    }
  }

  protected pattern(input: HTMLInputElement) {
    if ((input.pattern ?? '').length > 0 && !new RegExp(input.pattern).test(input.value)) {
      throw Error(input.getAttribute('data-pattern-msg') || 'Invalid value');
    }
  }

  protected isValidHttpUrl(url: string): URL | null {
    try {
      return new URL(url);
    } catch (_) {
      return null;
    }
  }

  public validate(): string[] | null {
    const errors: string[] = [];
    this.inputs?.forEach((input) => {
      const container = input.closest('.input-container') as Element;
      const isSelect = input.tagName === 'SELECT';
      try {
        this.required(input);
        if (!isSelect) {
          this.type(input);
          this.length(input);
          this.range(input);
          this.pattern(input);
        }
        container.classList.remove('is-invalid');
      } catch (e) {
        // @ts-ignore
        const label = input.name || input.id || (isSelect ? input.options[0].textContent : input.placeholder);
        container.classList.add('is-invalid');
        errors.push(`${label ? `${label.replace(/[-_]/i, ' ')}: ` : ''}${(e as Error).message}`);
      }
    });

    return errors.length ? errors : null;
  }
}

export function validateInputs(container: Element) {
  return new FormValidator(container).validate();
}
