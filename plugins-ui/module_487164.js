/**
 * Module: module_487164
 * Original ID: 487164
 */

(e, t, n) => {

    (e.exports = n(986380)(!1)).push([e.id, ".guideTip {
            \n font-size: 12px;
            \n
        }\n.guideTip .content .content-text {
        \n font-weight: bold;
        \n font-size: 18px;
        \n color: #fff;
        \n padding: 15px 12px;
        \n background: #396efe;
        \n border-radius: 8px;
        \n font-family: 'AlibabaPuHuiTi-Bold' !important;
        \n width: -moz-max-content;
        \n width: max-content;
        \n max-width: 380px;
        \n white-space: pre-line;
        \n
    }\n.guideTip .content .content-text .guideTipCloseBtn {
    \n display: inline-block;
    \n margin-left: 10px;
    \n margin-bottom: -2px;
    \n
}\n.guideTip .content .iconArrow {
\n width: 0;
\n height: 0;
\n border-width: 7px;
\n border-style: solid;
\n position: absolute;
\n border-color: #396efe;
\n
}\n.guideTip .content .right {
\n border-color: transparent #396efe transparent transparent;
\n top: 50%;
\n transform: translateY(-50%);
\n left: -14px;
\n
}\n.guideTip .content .left {
\n border-color: transparent transparent transparent #396efe;
\n top: 50%;
\n transform: translateY(-50%);
\n left: calc(100%);
\n
}\n.guideTip .content .bottom {
\n border-color: transparent transparent #396efe transparent;
\n top: -14px;
\n left: 50%;
\n transform: translateX(-50%);
\n
}\n.guideTip .content .top {
\n border-color: #396efe transparent transparent transparent;
\n top: 48px;
\n left: 50%;
\n transform: translateX(-50%);
\n
}\n.guideTip .content .noarrow {
\n border: none;
\n top: 0;
\n left: 0;
\n
}\n@keyframes bounce-y {
\n 0% {
    \n transform: translate3d(-50%, 0, 0);
    \n
}\n 50% {
\n transform: translate3d(-50%, -10px, 0);
\n
}\n 100% {
\n transform: translate3d(-50%, 0, 0);
\n
}\n
}\n@keyframes bounce-x {
\n 0% {
    \n transform: translate3d(0, -50%, 0);
    \n
}\n 50% {
\n transform: translate3d(10px, -50%, 0);
\n
}\n 100% {
\n transform: translate3d(0, -50%, 0);
\n
}\n
}\n.guide-tooltip {
\n position: absolute;
\n box-shadow: 6px 6px 30px 0px rgba(0, 0, 0, 0.3);
\n animation-duration: 1s;
\n animation-iteration-count: infinite;
\n
}\n.guide-tooltip.left {
\n top: 50%;
\n right: calc(100% + 18px);
\n transform: translateY(-50%);
\n animation-name: bounce-x;
\n
}\n.guide-tooltip.right {
\n top: 50%;
\n left: calc(100% + 18px);
\n transform: translateY(-50%);
\n animation-name: bounce-x;
\n
}\n.guide-tooltip.top {
\n left: 50%;
\n bottom: calc(100% + 18px);
\n transform: translateX(-50%);
\n animation-name: bounce-y;
\n
}\n.guide-tooltip.bottom {
\n left: 50%;
\n top: calc(100% + 18px);
\n transform: translateX(-50%);
\n animation-name: bounce-y;
\n
}\n", ""])
}
