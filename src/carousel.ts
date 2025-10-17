export class Carousel {
    root: HTMLDivElement;
    carouselTrack: HTMLUListElement;
    carouselSlides: NodeListOf<HTMLLIElement>;
    paginatorItems: HTMLLIElement[];
    interval?: number;
    cycleCounter: number;

    constructor(selector: string) {
        this.root = document.querySelector(selector) as HTMLDivElement;
        if (!this.root) throw new Error(`Invalid selector: ${selector}`);
        this.carouselTrack = this.root.querySelector('ul') as HTMLUListElement;
        if (!this.carouselTrack) throw new Error("Carousel must have at least")
        this.carouselSlides = this.carouselTrack.querySelectorAll("li");
        if (!this.carouselSlides.length) throw new Error("Carousel must have at least one slide")
        this.cycleCounter = 0;

        this.paginatorItems = [];
        this.setup();
        this.run();
    }

    setup() {
        this.carouselTrack.style.width = `calc(${this.carouselSlides.length} * 100%)`
        this.carouselTrack.classList.add('carousel__track');
        this.carouselSlides.forEach(s => s.classList.add("carousel__slide"));

        const leftControl = document.createElement("div");
        this.root.appendChild(leftControl);
        leftControl.classList.add("carousel__control");
        leftControl.classList.add("carousel__control--left");
        leftControl.addEventListener("click", () => {
            this.moveBackward();
            this.stop();
            this.run();
        })

        const rightControl = document.createElement("div");
        this.root.appendChild(rightControl);
        rightControl.classList.add("carousel__control");
        rightControl.classList.add("carousel__control--right");
        rightControl.addEventListener("click", () => {
            this.moveForward();
            this.stop();
            this.run();
        })

        const pageControl = document.createElement('ul');
        pageControl.classList.add("carousel__paginator")
        for (let i = 0; i < this.carouselSlides.length; i++) {
            const pageControlItem = document.createElement("li");
            this.paginatorItems.push(pageControlItem);
            pageControlItem.textContent = "●";
            pageControlItem.addEventListener("click", () => {
                this.moveTo(i);
                this.stop();
                this.run();
            });
            pageControl.appendChild(pageControlItem);
        }
        this.root.appendChild(pageControl);
        this.update();
    }

    stop() {
        if (this.interval) clearInterval(this.interval);
    }

    moveTo(page: number) {
        this.cycleCounter = page;
        this.update();
    }

    moveForward() {
        this.cycleCounter = (this.cycleCounter + 1) % this.carouselSlides.length;
        this.update();
    }

    moveBackward() {
        this.cycleCounter = (this.cycleCounter - 1 + this.carouselSlides.length) % this.carouselSlides.length;
        this.update();
    }

    update() {
        const nslides = this.carouselSlides.length;
        this.carouselTrack.style.transform = `translateX(calc((-${this.cycleCounter % nslides})*(100%/${nslides})))`;
        this.paginatorItems.forEach((p, i) => {
            if (i === this.cycleCounter) p.classList.add('selected');
            else p.classList.remove("selected");
        })
    }

    run() {
        this.interval = setInterval(() => this.moveForward(), 2500);
    }
}