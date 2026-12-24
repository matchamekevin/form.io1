import { Component } from '@angular/core';

/**
 * Background 3D soft, 100% CSS, hors du flux du layout.
 * Volumes lumineux diffus en palette Novi (blanc, ardoise, émeraude)
 * avec ombres teintées et mouvement lent sur transform / opacity uniquement.
 */
@Component({
  selector: 'app-soft-background',
  standalone: true,
  template: `
    <div class="soft-stage" aria-hidden="true">
      <span class="soft-volume soft-volume-left"></span>
      <span class="soft-volume soft-volume-right"></span>
      <span class="soft-volume soft-volume-horizon"></span>
      <span class="soft-volume soft-orb"></span>
      <span class="soft-halo"></span>
      <span class="soft-pulse"></span>
      <span class="soft-mote soft-mote-1"></span>
      <span class="soft-mote soft-mote-2"></span>
      <span class="soft-mote soft-mote-3"></span>
      <span class="soft-light"></span>
    </div>
  `,
  styles: [`
    :host {
      position: fixed;
      inset: 0;
      z-index: -1;
      display: block;
      pointer-events: none;
      overflow: hidden;
    }

    .soft-stage {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }

    .soft-volume,
    .soft-halo,
    .soft-pulse,
    .soft-mote,
    .soft-light {
      position: absolute;
      display: block;
      pointer-events: none;
      will-change: transform, opacity;
    }

    /* Volume émeraude en haut à gauche : lumière douce venant du haut */
    .soft-volume-left {
      width: min(94vw, 1000px);
      height: min(94vw, 1000px);
      top: -20%;
      left: -14%;
      border-radius: 50%;
      background: radial-gradient(
        circle at 34% 30%,
        rgba(255, 255, 255, 0.86) 0%,
        rgba(167, 243, 208, 0.9) 20%,
        rgba(110, 231, 183, 0.74) 42%,
        rgba(16, 185, 129, 0.5) 60%,
        rgba(5, 150, 105, 0.24) 72%,
        transparent 84%
      );
      box-shadow:
        inset 24px 28px 70px rgba(255, 255, 255, 0.82),
        inset -30px -36px 90px rgba(4, 120, 87, 0.16),
        48px 72px 140px -40px rgba(5, 150, 105, 0.36);
      animation: drift-left 17s cubic-bezier(0.32, 0.72, 0, 1) infinite alternate;
    }

    /* Volume émeraude profond en bas à droite pour équilibrer la profondeur */
    .soft-volume-right {
      width: min(90vw, 960px);
      height: min(90vw, 960px);
      right: -16%;
      bottom: -24%;
      border-radius: 50%;
      background: radial-gradient(
        circle at 66% 68%,
        rgba(255, 255, 255, 0.84) 0%,
        rgba(167, 243, 208, 0.82) 24%,
        rgba(110, 231, 183, 0.7) 44%,
        rgba(16, 185, 129, 0.44) 62%,
        rgba(4, 120, 87, 0.16) 72%,
        transparent 82%
      );
      box-shadow:
        inset -22px -26px 72px rgba(4, 120, 87, 0.14),
        inset 20px 24px 64px rgba(255, 255, 255, 0.86),
        -48px -64px 140px -40px rgba(4, 120, 87, 0.32);
      animation: drift-right 19s cubic-bezier(0.32, 0.72, 0, 1) infinite alternate;
    }

    /* Second volume à mi-hauteur à droite : le vert encadre aussi la carte */
    .soft-orb {
      width: min(52vw, 560px);
      height: min(52vw, 560px);
      right: -8%;
      top: 12%;
      border-radius: 50%;
      background: radial-gradient(
        circle at 38% 36%,
        rgba(255, 255, 255, 0.76) 0%,
        rgba(167, 243, 208, 0.86) 26%,
        rgba(110, 231, 183, 0.62) 52%,
        rgba(16, 185, 129, 0.3) 70%,
        transparent 82%
      );
      box-shadow:
        inset -18px -22px 60px rgba(4, 120, 87, 0.13),
        -24px 40px 100px -38px rgba(5, 150, 105, 0.28);
      animation: drift-orb 14s cubic-bezier(0.32, 0.72, 0, 1) infinite alternate;
    }

    /* Horizon lumineux émeraude, donne une sensation de plan 3D */
    .soft-volume-horizon {
      width: 134vw;
      height: 58vh;
      left: -17vw;
      bottom: -18vh;
      border-radius: 50%;
      background: radial-gradient(
        ellipse at 50% 50%,
        rgba(5, 150, 105, 0.48) 0%,
        rgba(16, 185, 129, 0.36) 34%,
        rgba(167, 243, 208, 0.18) 58%,
        transparent 78%
      );
      animation: breathe 13s cubic-bezier(0.32, 0.72, 0, 1) infinite alternate;
    }

    /* Halo vert diffus derrière la carte : fait ressortir le background
       sans jamais concurrencer la lecture du formulaire */
    .soft-halo {
      inset: -4% 0;
      background: radial-gradient(
        ellipse 68% 62% at 50% 48%,
        rgba(110, 231, 183, 0.62) 0%,
        rgba(16, 185, 129, 0.34) 38%,
        rgba(5, 150, 105, 0.14) 62%,
        transparent 82%
      );
      transform-origin: center;
      animation: halo 11s cubic-bezier(0.32, 0.72, 0, 1) infinite alternate;
    }

    /* Onde émeraude qui se dilate lentement derrière la carte */
    .soft-pulse {
      inset: 6% 14%;
      border-radius: 50%;
      background: radial-gradient(
        ellipse at 50% 50%,
        transparent 52%,
        rgba(110, 231, 183, 0.18) 62%,
        rgba(16, 185, 129, 0.1) 70%,
        transparent 80%
      );
      animation: pulse 9s cubic-bezier(0.22, 0.61, 0.36, 1) infinite;
    }

    /* Lucioles lumineuses émeraude qui traversent la scène en diagonale */
    .soft-mote {
      width: 160px;
      height: 160px;
      border-radius: 50%;
      background: radial-gradient(
        circle at 50% 50%,
        rgba(209, 250, 229, 0.85) 0%,
        rgba(110, 231, 183, 0.5) 28%,
        rgba(16, 185, 129, 0.16) 58%,
        transparent 76%
      );
      box-shadow: 0 0 60px -10px rgba(16, 185, 129, 0.25);
    }

    .soft-mote-1 {
      left: 6%;
      top: 64%;
      animation: mote-1 13s cubic-bezier(0.37, 0, 0.63, 1) infinite alternate;
    }

    .soft-mote-2 {
      left: 62%;
      top: 12%;
      width: 120px;
      height: 120px;
      animation: mote-2 16s cubic-bezier(0.37, 0, 0.63, 1) infinite alternate;
    }

    .soft-mote-3 {
      left: 34%;
      bottom: 4%;
      width: 200px;
      height: 200px;
      opacity: 0.7;
      animation: mote-3 19s cubic-bezier(0.37, 0, 0.63, 1) infinite alternate;
    }

    /* Reflet de lumière diagonal, très subtil */
    .soft-light {
      inset: -20%;
      background: linear-gradient(
        128deg,
        transparent 38%,
        rgba(255, 255, 255, 0.34) 50%,
        transparent 62%
      );
      opacity: 0.55;
      animation: sheen 14s cubic-bezier(0.32, 0.72, 0, 1) infinite alternate;
    }

    @keyframes drift-left {
      from { transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
      to   { transform: translate3d(7%, 8%, 0) scale(1.09) rotate(6deg); }
    }

    @keyframes drift-right {
      from { transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
      to   { transform: translate3d(-7%, -7%, 0) scale(1.08) rotate(-7deg); }
    }

    @keyframes breathe {
      from { transform: translate3d(0, 0, 0) scale(1); opacity: 0.65; }
      to   { transform: translate3d(0, -7%, 0) scale(1.12); opacity: 1; }
    }

    @keyframes drift-orb {
      from { transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
      to   { transform: translate3d(-9%, 10%, 0) scale(1.12) rotate(-9deg); }
    }

    @keyframes halo {
      from { transform: scale(0.96); opacity: 0.68; }
      to   { transform: scale(1.12); opacity: 1; }
    }

    @keyframes pulse {
      0%   { transform: scale(0.82); opacity: 0; }
      35%  { opacity: 0.9; }
      100% { transform: scale(1.28); opacity: 0; }
    }

    @keyframes mote-1 {
      from { transform: translate3d(0, 0, 0) scale(0.85); opacity: 0.35; }
      to   { transform: translate3d(24vw, -32vh, 0) scale(1.25); opacity: 0.85; }
    }

    @keyframes mote-2 {
      from { transform: translate3d(0, 0, 0) scale(0.8); opacity: 0.25; }
      to   { transform: translate3d(-22vw, 38vh, 0) scale(1.3); opacity: 0.8; }
    }

    @keyframes mote-3 {
      from { transform: translate3d(0, 0, 0) scale(0.9); opacity: 0.25; }
      to   { transform: translate3d(18vw, -26vh, 0) scale(1.2); opacity: 0.75; }
    }

    @keyframes sheen {
      from { transform: translate3d(-9%, -5%, 0) rotate(-3deg); }
      to   { transform: translate3d(9%, 5%, 0) rotate(3deg); }
    }

    @media (prefers-reduced-motion: reduce) {
      .soft-volume,
      .soft-halo,
      .soft-pulse,
      .soft-mote,
      .soft-light {
        animation: none;
      }
    }
  `]
})
export class SoftBackgroundComponent {}
