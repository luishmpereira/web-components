export class MonetaryTextInput {
  input: HTMLInputElement;
  lastValidValue: string;
  maximum: number;
  locale: string;
  currency: string;

  constructor (selector: string, currency = "BRL", locale = navigator.language, maximum: number = 999999999) {
    this.lastValidValue = "";
    this.maximum = maximum;
    this.locale = locale;
    this.currency = currency;
    this.input = document.querySelector(selector) as HTMLInputElement;
    if (!this.input) throw Error(`Invalid selector: ${selector}`);
    this.input.oninput = this.onInputEvent.bind(this);
    this.input.value = this.formatCurrency(0);
  }
  
  formatCurrency(value: number) {
    const formatter = new Intl.NumberFormat(this.locale, { style: "currency", currency: this.currency });
    return formatter.format(value);
  }

  onInputEvent(event: Event) {
    const target = event.target as HTMLInputElement;
    const rawNumber = +target.value.replaceAll(/[^0-9]/g, "") / 100;

    if (rawNumber > this.maximum) {
      target.value = this.lastValidValue;
      return;
    }

    const formatted = this.formatCurrency(rawNumber);
    target.value = formatted;
    this.lastValidValue = formatted;
  }
}