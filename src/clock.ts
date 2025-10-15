export class Clock {
    element: HTMLElement;
    constructor(selector: string) {
        this.element = document.querySelector(selector) as HTMLElement;
        if (!this.element) throw new Error(`Invalid selector: ${selector}`)
    }

    init() {
        setInterval(() => {
            const timeString = new Date().toLocaleTimeString("en-GB");
            const dateString = new Date().toLocaleDateString("en-GB");
            this.element.textContent = `${dateString} ${timeString}`;
        }, 1);
    }
}