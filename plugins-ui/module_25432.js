/**
 * Module: module_25432
 * Original ID: 25432
 */

(e, t, n) => {

    (e.exports = n(986380)(!1)).push([e.id, ".ps {
            \n touch-action: auto;
            \n overflow: hidden !important;
            \n -ms-overflow-style: none;
            \n
        }\n@supports (-ms-overflow-style: none) {
        \n .ps {
            \n overflow: auto !important;
            \n
        }\n
}\n@media screen and (-ms-high-contrast: active), (-ms-high-contrast: none) {
\n .ps {
    \n overflow: auto !important;
    \n
}\n
}\n.ps.ps--active-x > .ps__scrollbar-x-rail, \n.ps.ps--active-y > .ps__scrollbar-y-rail {
\n display: block;
\n background-color: transparent;
\n
}\n.ps.ps--in-scrolling.ps--x > .ps__scrollbar-x-rail {
\n background-color: #eee;
\n opacity: 0.9;
\n
}\n.ps.ps--in-scrolling.ps--x > .ps__scrollbar-x-rail > .ps__scrollbar-x {
\n background-color: #999;
\n height: 11px;
\n
}\n.ps.ps--in-scrolling.ps--y > .ps__scrollbar-y-rail {
\n background-color: #eee;
\n opacity: 0.9;
\n
}\n.ps.ps--in-scrolling.ps--y > .ps__scrollbar-y-rail > .ps__scrollbar-y {
\n background-color: #999;
\n width: 11px;
\n
}\n.ps > .ps__scrollbar-x-rail {
\n display: none;
\n position: absolute;
\n /* please don't change 'position' */\n opacity: 0;
\n transition: background-color 0.2s linear, opacity 0.2s linear;
\n bottom: 0px;
\n /* there must be 'bottom' for ps__scrollbar-x-rail */\n height: 15px;\n
}\n.ps > .ps__scrollbar-x-rail > .ps__scrollbar-x {
\n position: absolute;\n /* please don't change 'position' */\n background-color: #aaa;\n border-radius: 6px;\n transition: background-color 0.2s linear, height 0.2s linear, width 0.2s ease-in-out, border-radius 0.2s ease-in-out;\n bottom: 2px;\n /* there must be 'bottom' for ps__scrollbar-x */\n height: 6px;\n
}\n.ps > .ps__scrollbar-x-rail:hover > .ps__scrollbar-x, \n.ps > .ps__scrollbar-x-rail:active > .ps__scrollbar-x {
\n height: 11px;\n
}\n.ps > .ps__scrollbar-y-rail {
\n display: none;\n position: absolute;\n /* please don't change 'position' */\n opacity: 0;\n transition: background-color 0.2s linear, opacity 0.2s linear;\n right: 0;\n /* there must be 'right' for ps__scrollbar-y-rail */\n width: 15px;\n
}\n.ps > .ps__scrollbar-y-rail > .ps__scrollbar-y {
\n position: absolute;\n /* please don't change 'position' */\n background-color: #dbdde2;\n border-radius: 6px;\n transition: background-color 0.2s linear, height 0.2s linear, width 0.2s ease-in-out, border-radius 0.2s ease-in-out;\n right: 2px;\n /* there must be 'right' for ps__scrollbar-y */\n width: 4px;\n
}\n.ps > .ps__scrollbar-y-rail:hover > .ps__scrollbar-y, \n.ps > .ps__scrollbar-y-rail:active > .ps__scrollbar-y {
\n width: 11px;\n
}\n.ps:hover.ps--in-scrolling.ps--x > .ps__scrollbar-x-rail {
\n background-color: #eee;\n opacity: 0.9;\n
}\n.ps:hover.ps--in-scrolling.ps--x > .ps__scrollbar-x-rail > .ps__scrollbar-x {
\n background-color: #999;\n height: 11px;\n
}\n.ps:hover.ps--in-scrolling.ps--y > .ps__scrollbar-y-rail {
\n background-color: #eee;\n opacity: 0.9;\n
}\n.ps:hover.ps--in-scrolling.ps--y > .ps__scrollbar-y-rail > .ps__scrollbar-y {
\n background-color: #999;\n width: 11px;\n
}\n.ps:hover > .ps__scrollbar-x-rail, \n.ps:hover > .ps__scrollbar-y-rail {
\n opacity: 0.6;\n
}\n.ps:hover > .ps__scrollbar-x-rail:hover {
\n background-color: #eee;\n opacity: 0.9;\n
}\n.ps:hover > .ps__scrollbar-x-rail:hover > .ps__scrollbar-x {
\n background-color: #999;\n
}\n.ps:hover > .ps__scrollbar-y-rail:hover {
\n background-color: #eee;\n opacity: 0.9;\n
}\n.ps:hover > .ps__scrollbar-y-rail:hover > .ps__scrollbar-y {
\n background-color: #999;\n
}\n/*# sourceMappingURL=styles.css.map*/\n", ""])
}
