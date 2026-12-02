import { afterNextRender, Component, DestroyRef, ElementRef, inject } from '@angular/core';

type TnsInstance = { destroy?: () => void };
type TnsFactory = (options: Record<string, unknown>) => TnsInstance;

@Component({
  imports: [],
  selector: 'app-pricing',
  styleUrl: './pricing.css',
  templateUrl: './pricing.html',
})
export class Pricing {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private slider?: TnsInstance;

  constructor() {
    afterNextRender({
      mixedReadWrite: () => {
        const tnsFn = (window as unknown as { tns?: TnsFactory }).tns;
        const container = this.elementRef.nativeElement.querySelector('.pricing-active');
        if (typeof tnsFn === 'function' && container) {
          this.slider = tnsFn({
            container,
            autoplay: false,
            mouseDrag: true,
            gutter: 0,
            nav: false,
            controls: true,
            controlsText: [
              '<i class="lni lni-chevron-left prev"></i>',
              '<i class="lni lni-chevron-right prev"></i>',
            ],
            responsive: {
              0: {
                items: 1,
              },
              768: {
                items: 2,
              },
              992: {
                items: 1.2,
              },
              1200: {
                items: 2,
              },
            },
          });
        }
      },
    });

    this.destroyRef.onDestroy(() => {
      this.slider?.destroy?.();
    });
  }
}
