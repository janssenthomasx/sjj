/**
 * Module: module_9993
 * Original ID: 9993
 */

(e, t, n) => {

    (e.exports = n(986380)(!1)).push([e.id, ".walkthrough-container {
            \n top: 0;
            \n width: 100vw;
            \n height: 100%;
            \n position: absolute;
            \n transition: none;
            \n
        }\n.walkthrough-container.hide-walkthrough {
        \n top: -100%;
        \n
    }\n.walkthrough-container.animate-hide {
    \n transition: all 0.5s;
    \n
}\n.walkthrough-popup {
\n display: block;
\n position: absolute;
\n width: 100%;
\n height: 100%;
\n overflow: hidden;
\n background: linear-gradient(to bottom, rgba(255, 255, 255, 0.5), #ffffff);
\n backdrop-filter: blur(6px);
\n z-index: 10499;
\n
}\n.walkthrough-popup .walkthrough-content {
\n position: absolute;
\n top: 50%;
\n left: 50%;
\n transform: translate(-50%, -50%);
\n width: 950px;
\n height: 596px;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper {
\n position: absolute;
\n top: 0;
\n left: 50%;
\n transform: translate(-50%, 0%);
\n width: 900px;
\n height: 584px;
\n padding: 0;
\n box-sizing: content-box;
\n border-radius: 8px;
\n display: flex;
\n align-items: center;
\n justify-content: center;
\n flex-direction: column;
\n overflow: hidden;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper {
\n position: absolute;
\n height: 600px;
\n align-self: flex-start;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper .slider-images {
\n width: 900px;
\n height: 584px;
\n display: inline-block;
\n position: relative;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper .slider-images .slide-image-gif {
\n position: absolute;
\n left: 0;
\n top: 0;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper .image-content {
\n position: relative;
\n width: 836px;
\n height: 522px;
\n margin: 20px auto;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper .image-content.function-interview {
\n height: 484px;
\n box-shadow: unset;
\n margin: 20px auto 12px;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper .image-content.function-interview .slideImage {
\n box-shadow: unset;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper .image-content .slideImage {
\n border-radius: 12px;
\n box-shadow: 6px 6px 20px 0px rgba(0, 0, 0, 0.2);
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper .image-content .text-in-image {
\n position: absolute;
\n top: 50%;
\n left: 64px;
\n text-align: left;
\n transform: translateY(-50%);
\n width: 484px;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper .image-content .text-in-image .little-tip {
\n font-size: 14px;
\n margin-bottom: 10px;
\n font-style: italic;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper .image-content .text-in-image .title {
\n font-size: 40px;
\n line-height: 42px;
\n margin-bottom: 20px;
\n font-family: AlibabaPuHuiTi-Bold !important;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper .image-content .text-in-image .description {
\n font-size: 18px;
\n line-height: 24px;
\n margin-bottom: 30px;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper .image-content .text-in-image .button {
\n display: flex;
\n padding: 14px 20px;
\n width: -moz-fit-content;
\n width: fit-content;
\n font-size: 18px;
\n font-family: AlibabaPuHuiTi-Bold !important;
\n border-radius: 25px;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper .image-content .text-in-image .button .text {
\n margin-right: 6px;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper .bottom {
\n height: 52px;
\n font-size: 20px;
\n line-height: 26px;
\n font-family: AlibabaPuHuiTi-Bold !important;
\n text-align: center;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-wrapper .image-wrapper .slideImageHover:hover {
\n cursor: pointer;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-arrows {
\n pointer-events: none;
\n position: absolute;
\n width: 100%;
\n top: 300px;
\n transform: translate(0, -50%);
\n display: flex;
\n justify-content: space-between;
\n transition: 0.6s;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-arrows .arrow {
\n position: relative;
\n pointer-events: auto;
\n width: 50px;
\n height: 50px;
\n border-radius: 50%;
\n background-repeat: no-repeat;
\n cursor: pointer;
\n display: flex;
\n justify-content: center;
\n align-items: center;
\n color: #1C1C1C;
\n font-size: 20px;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-arrows .arrow:hover {
\n background-color: rgba(0, 0, 0, 0.04);
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-arrows .arrow:active {
\n color: #396EFE;
\n background-color: rgba(0, 0, 0, 0.04);
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-navigation {
\n position: absolute;
\n height: 12px;
\n padding: 0 3px;
\n left: 50%;
\n transform: translate(-50%, 0%);
\n bottom: 0px;
\n border-radius: 20px;
\n display: flex;
\n justify-content: space-around;
\n align-items: center;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-navigation .bar {
\n width: 8px;
\n height: 8px;
\n margin-left: 12px;
\n background-color: #b1b1b1;
\n border-radius: 4px;
\n transition: 0.3s;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-navigation .bar:first-child {
\n margin-left: 0px;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-navigation .bar:hover {
\n background-color: #1C1C1C;
\n cursor: pointer;
\n
}\n.walkthrough-popup .walkthrough-content .walkthrough-navigation .bar.current {
\n width: 27px;
\n background-color: #1C1C1C;
\n
}\n.walkthrough-popup .walkthrough-close-area {
\n position: absolute;
\n top: 0;
\n right: 0;
\n height: 130px;
\n width: 140px;
\n z-index: 2;
\n cursor: pointer;
\n
}\n.walkthrough-popup .walkthrough-close-area .walkthrough-close-wrapper {
\n position: absolute;
\n display: inline-flex;
\n align-items: center;
\n justify-content: center;
\n height: 60px;
\n border-radius: 30px;
\n right: 18px;
\n top: 30px;
\n background-color: transparent;
\n cursor: pointer;
\n font-size: 21px;
\n padding: 0 18px;
\n
}\n.walkthrough-popup .walkthrough-close-area .walkthrough-close-wrapper .walkthrough-close-text {
\n font-family: AlibabaPuHuiTi-Bold !important;
\n font-size: 24px;
\n color: #33353B;
\n margin-right: 6px;
\n
}\n.walkthrough-popup .walkthrough-close-area:hover .walkthrough-close-wrapper, \n.walkthrough-popup .walkthrough-close-area:active .walkthrough-close-wrapper {
\n background-color: rgba(0, 0, 0, 0.04);
\n
}\n", ""])
}
