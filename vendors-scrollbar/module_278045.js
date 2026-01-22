/**
 * Module: module_278045
 * Original ID: 278045
 */

(e, t, n) => {

    (e.exports = n(986380)(!1)).push([e.id, "/* perfect-scrollbar v0.6.16 */\n.ps-container {
            \n touch-action: auto;
            \n overflow: hidden !important;
            \n -ms-overflow-style: none;
            \n
        }\n@supports (-ms-overflow-style: none) {
        \n .ps-container {
            \n overflow: auto !important;
            \n
        }\n
}\n@media screen and (-ms-high-contrast: active), (-ms-high-contrast: none) {
\n .ps-container {
    \n overflow: auto !important;
    \n
}\n
}\n.ps-container.ps-active-x > .ps-scrollbar-x-rail, \n.ps-container.ps-active-y > .ps-scrollbar-y-rail {
\n display: block;
\n background-color: transparent;
\n
}\n.ps-container.ps-in-scrolling.ps-x > .ps-scrollbar-x-rail {
\n background-color: #eee;
\n opacity: 0.9;
\n
}\n.ps-container.ps-in-scrolling.ps-x > .ps-scrollbar-x-rail > .ps-scrollbar-x {
\n background-color: #999;
\n height: 11px;
\n
}\n.ps-container.ps-in-scrolling.ps-y > .ps-scrollbar-y-rail {
\n background-color: #eee;
\n opacity: 0.9;
\n
}\n.ps-container.ps-in-scrolling.ps-y > .ps-scrollbar-y-rail > .ps-scrollbar-y {
\n background-color: #999;
\n width: 11px;
\n
}\n.ps-container > .ps-scrollbar-x-rail {
\n display: none;
\n position: absolute;
\n opacity: 0;
\n transition: background-color 0.2s linear, opacity 0.2s linear;
\n bottom: 0px;
\n height: 15px;
\n
}\n.ps-container > .ps-scrollbar-x-rail > .ps-scrollbar-x {
\n position: absolute;
\n background-color: #aaa;
\n border-radius: 6px;
\n transition: background-color 0.2s linear, height 0.2s linear, width 0.2s ease-in-out, border-radius 0.2s ease-in-out;
\n bottom: 2px;
\n height: 6px;
\n
}\n.ps-container > .ps-scrollbar-x-rail:hover > .ps-scrollbar-x, \n.ps-container > .ps-scrollbar-x-rail:active > .ps-scrollbar-x {
\n height: 11px;
\n
}\n.ps-container > .ps-scrollbar-y-rail {
\n display: none;
\n position: absolute;
\n opacity: 0;
\n transition: background-color 0.2s linear, opacity 0.2s linear;
\n right: 0;
\n width: 15px;
\n
}\n.ps-container > .ps-scrollbar-y-rail > .ps-scrollbar-y {
\n position: absolute;
\n background-color: #aaa;
\n border-radius: 6px;
\n transition: background-color 0.2s linear, height 0.2s linear, width 0.2s ease-in-out, border-radius 0.2s ease-in-out;
\n right: 2px;
\n width: 6px;
\n
}\n.ps-container > .ps-scrollbar-y-rail:hover > .ps-scrollbar-y, \n.ps-container > .ps-scrollbar-y-rail:active > .ps-scrollbar-y {
\n width: 11px;
\n
}\n.ps-container:hover.ps-in-scrolling.ps-x > .ps-scrollbar-x-rail {
\n background-color: #eee;
\n opacity: 0.9;
\n
}\n.ps-container:hover.ps-in-scrolling.ps-x > .ps-scrollbar-x-rail > .ps-scrollbar-x {
\n background-color: #999;
\n height: 11px;
\n
}\n.ps-container:hover.ps-in-scrolling.ps-y > .ps-scrollbar-y-rail {
\n background-color: #eee;
\n opacity: 0.9;
\n
}\n.ps-container:hover.ps-in-scrolling.ps-y > .ps-scrollbar-y-rail > .ps-scrollbar-y {
\n background-color: #999;
\n width: 11px;
\n
}\n.ps-container:hover > .ps-scrollbar-x-rail, \n.ps-container:hover > .ps-scrollbar-y-rail {
\n opacity: 0.6;
\n
}\n.ps-container:hover > .ps-scrollbar-x-rail:hover {
\n background-color: #eee;
\n opacity: 0.9;
\n
}\n.ps-container:hover > .ps-scrollbar-x-rail:hover > .ps-scrollbar-x {
\n background-color: #999;
\n
}\n.ps-container:hover > .ps-scrollbar-y-rail:hover {
\n background-color: #eee;
\n opacity: 0.9;
\n
}\n.ps-container:hover > .ps-scrollbar-y-rail:hover > .ps-scrollbar-y {
\n background-color: #999;
\n
}\n", ""])
}
