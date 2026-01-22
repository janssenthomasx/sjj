/**
 * Module: module_39368
 * Original ID: 39368
 */

(e, t, n) => {

    var i = n(992716);
    (e.exports = n(986380)(!1)).push([e.id, ".enableoperate {
            \n pointer-events: auto;
            \n
        }\n.guideloadingWrapper {
        \n position: fixed;
        \n top: 0;
        \n left: 0;
        \n right: 0;
        \n bottom: 0;
        \n z-index: 4050;
        \n
    }\n.guideloadingWrapper .guideloading {
    \n position: absolute;
    \n top: calc(((100% - 560px) / 2) + 285px);
    \n left: calc(((100% - 840px) / 2) + 238px);
    \n width: 600px;
    \n height: 250px;
    \n
}\n.guideWrapper {
\n pointer-events: none;
\n position: absolute;
\n width: 100%;
\n height: 100%;
\n z-index: 4100;
\n
}\n.guideWrapper .scoreTip {
\n position: absolute;
\n top: -100px;
\n left: 50%;
\n z-index: 3004;
\n margin-left: -190px;
\n width: 380px;
\n height: 46px;
\n border: 1px solid #e0f3d8;
\n background: #f0f8eb;
\n font-size: 14px;
\n font-weight: bold;
\n color: #67c13a;
\n border-radius: 4px;
\n line-height: 46px;
\n transition: top 600ms cubic-bezier(0.78, 0.24, 0.03, 0.17);
\n
}\n.guideWrapper .scoreTip span {
\n position: relative;
\n top: 3px;
\n display: inline-block;
\n width: 15px;
\n height: 15px;
\n margin: 0 6px 0 20px;
\n background: url(" + i(n(769281)) + ") center center no-repeat;
\n background-size: cover;
\n
}\n.guideWrapper .guide-build-block-top {
\n width: 100%;
\n pointer-events: auto;
\n position: relative;
\n background: rgba(0, 0, 0, 0.66);
\n
}\n.guideWrapper .guide-build-block-middle {
\n position: relative;
\n pointer-events: none;
\n width: 100%;
\n display: flex;
\n flex-wrap: nowrap;
\n flex-direction: row;
\n justify-content: flex-start;
\n
}\n.guideWrapper .guide-build-block-middle .guide-build-block-middle-left {
\n background: rgba(0, 0, 0, 0.66);
\n pointer-events: auto;
\n height: 100%;
\n position: relative;
\n
}\n.guideWrapper .guide-build-block-middle .guide-build-block-middle-center {
\n position: relative;
\n pointer-events: none;
\n box-sizing: border-box;
\n
}\n.guideWrapper .guide-build-block-middle .guide-build-block-middle-center::before {
\n content: '';\n position: absolute;\n width: 100%;\n height: 100%;\n display: inline-flex;\n border: 4px solid rgba(0, 0, 0, 0.66);
\n
}\n.guideWrapper .guide-build-block-middle .guide-build-block-middle-center::after {
\n content: '';
\n position: absolute;
\n width: 100%;
\n height: 100%;
\n display: inline-flex;
\n border: 4px solid #376eff;
\n border-radius: 10px;
\n
}\n.guideWrapper .guide-build-block-middle .mask-before-render {
\n background: rgba(0, 0, 0, 0.66);
\n pointer-events: visible;
\n
}\n.guideWrapper .guide-build-block-middle .mask-before-render::before {
\n content: '';\n position: absolute;\n width: 100%;\n height: 100%;\n display: inline-flex;\n border: unset;\n
}\n.guideWrapper .guide-build-block-middle .mask-before-render::after {
\n content: '';\n position: absolute;\n width: 100%;\n height: 100%;\n display: inline-flex;\n border: unset;\n border-radius: 10px;\n
}\n.guideWrapper .guide-build-block-middle .guide-build-block-middle-right {
\n background: rgba(0, 0, 0, 0.66);
\n pointer-events: auto;
\n height: 100%;
\n position: relative;
\n flex-grow: 1;
\n
}\n.guideWrapper .guide-build-block-bottom {
\n width: 100%;
\n pointer-events: auto;
\n position: relative;
\n background: rgba(0, 0, 0, 0.66);
\n
}\n.guideWrapper .guideToolbarMask {
\n background: rgba(0, 0, 0, 0.66);
\n height: 51px;
\n position: absolute;
\n width: 100%;
\n z-index: 1020;
\n
}\n.guideWrapper .guideMask {
\n pointer-events: auto;
\n background: rgba(0, 0, 0, 0.66);
\n height: calc(100% - 50px);
\n left: 0;
\n position: fixed;
\n width: 100%;
\n z-index: 4000;
\n
}\n.guideWrapper .guideMasks {
\n pointer-events: auto;
\n
}\n.guideWrapper .guideMasks .leftMask {
\n background: rgba(0, 0, 0, 0.66);
\n height: calc(100% - 130px);
\n left: 0;
\n position: fixed;
\n top: 50px;
\n width: 363px;
\n z-index: 4050;
\n
}\n.guideWrapper .guideMasks .leftMask .border {
\n position: relative;
\n left: 362px;
\n top: 0px;
\n width: 4px;
\n height: 100%;
\n background: #376eff;
\n
}\n.guideWrapper .guideMasks .rightMask {
\n background: rgba(0, 0, 0, 0.66);
\n height: calc(100% - 50px);
\n right: 0;
\n position: fixed;
\n top: 50px;
\n width: 262px;
\n z-index: 4050;
\n
}\n.guideWrapper .guideMasks .rightMask .border {
\n position: relative;
\n left: -2px;
\n top: 0;
\n width: 4px;
\n height: calc(100% - 80px);
\n background: #376eff;
\n
}\n.guideWrapper .guideMasks .topMask {
\n left: 363px;
\n position: fixed;
\n width: calc(100% - 374px);
\n z-index: 1000;
\n height: 50px;
\n background: rgba(0, 0, 0, 0.66);
\n
}\n.guideWrapper .guideMasks .topMask .border {
\n position: relative;
\n left: 0;
\n top: 50px;
\n width: calc(100% - 249px);
\n height: 2px;
\n background: #376eff;
\n
}\n.guideWrapper .guideMasks .bottomMask {
\n background: rgba(0, 0, 0, 0.66);
\n height: 80px;
\n bottom: 0;
\n position: fixed;
\n width: calc(100% - 262px);
\n z-index: 4050;
\n
}\n.guideWrapper .guideMasks .bottomMask .border {
\n position: relative;
\n left: 364px;
\n top: -2px;
\n width: calc(100% - 364px);
\n height: 2px;
\n background: #376eff;
\n
}\n.guideWrapper .guideMasks_twoleveltoolbar .leftMask {
\n background: rgba(0, 0, 0, 0.66);
\n height: calc(100% - 130px);
\n left: 0;
\n position: fixed;
\n top: 50px;
\n width: 363px;
\n z-index: 4050;
\n
}\n.guideWrapper .guideMasks_twoleveltoolbar .leftMask .border {
\n position: relative;
\n left: 362px;
\n top: 50px;
\n width: 4px;
\n height: calc(100% - 50px);
\n background: #376eff;
\n
}\n.guideWrapper .guideMasks_twoleveltoolbar .rightMask {
\n background: rgba(0, 0, 0, 0.66);
\n height: calc(100% - 50px);
\n right: 0;
\n position: fixed;
\n top: 100px;
\n width: 262px;
\n z-index: 4050;
\n
}\n.guideWrapper .guideMasks_twoleveltoolbar .rightMask .border {
\n position: relative;
\n left: -2px;
\n top: 0;
\n width: 4px;
\n height: calc(100% - 130px);
\n background: #376eff;
\n
}\n.guideWrapper .guideMasks_twoleveltoolbar .topMask {
\n left: 363px;
\n position: fixed;
\n width: calc(100% - 363px);
\n z-index: 1000;
\n top: 50px;
\n
}\n.guideWrapper .guideMasks_twoleveltoolbar .topMask .border {
\n position: relative;
\n left: 0;
\n top: 50px;
\n width: calc(100% - 249px);
\n height: 2px;
\n background: #376eff;
\n
}\n.guideWrapper .guideMasks_twoleveltoolbar .bottomMask {
\n background: rgba(0, 0, 0, 0.66);
\n height: 80px;
\n bottom: 0;
\n position: fixed;
\n width: calc(100% - 262px);
\n z-index: 4050;
\n
}\n.guideWrapper .guideMasks_twoleveltoolbar .bottomMask .border {
\n position: relative;
\n left: 364px;
\n top: -2px;
\n width: calc(100% - 364px);
\n height: 2px;
\n background: #376eff;
\n
}\n.brief-Introduction-v2-window .contentsWrapper::after {
\n height: 0px;
\n
}\n", ""])
}
