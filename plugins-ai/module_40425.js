/**
 * Module: module_40425
 * Original ID: 40425
 */

(e, t, n) => {

    (e.exports = n(986380)(!1)).push([e.id, ".float-toggle-button-container {
            \n position: absolute;
            \n z-index: 110;
            \n display: inline-flex;
            \n justify-content: flex-end;
            \n right: 0;
            \n animation: showAnimation 1s forwards;\n -moz-animation: showAnimation 1s forwards;\n /* Firefox */\n -webkit-animation: showAnimation 1s forwards;\n /* Safari 和 Chrome */\n -o-animation: showAnimation 1s forwards;\n
        }\n@keyframes showAnimation {
        \n from {
            \n bottom: 0px;\n
        }\n to {
        \n bottom: 33px;\n
    }\n
}\n.float-toggle-button-container * {
\n box-sizing: border-box;\n
}\n.float-toggle-button-container .float-toggle-button {
\n --circle-size: 40px;\n --single-button-width: 116px;\n display: flex;\n position: relative;\n cursor: pointer;\n width: 40px;\n height: var(--circle-size);
\n flex-direction: row;
\n box-shadow: 0px 2px 4px 0px rgba(25, 25, 50, 0.3);
\n border-radius: calc(var(--circle-size) / 2);
\n transition: box-shadow 100ms 700ms, right 100ms 700ms;
\n right: 18px;
\n
}\n.float-toggle-button-container .float-toggle-button .float-button-container {
\n overflow: hidden;
\n height: 40px;
\n align-items: center;
\n background-color: #fff;
\n border-radius: 25px;
\n justify-content: center;
\n transition: width 500ms 200ms, margin 500ms 200ms, box-shadow 100ms 700ms;
\n
}\n.float-toggle-button-container .float-toggle-button .float-button-container.one-btn-container {
\n background: transparent;
\n
}\n.float-toggle-button-container .float-toggle-button .float-button-container .float-circle-image-container {
\n background: #fff;
\n transition: opacity 100ms 700ms;
\n background-color: #fff;
\n width: var(--circle-size);
\n height: var(--circle-size);
\n border-radius: calc(var(--circle-size));
\n display: flex;
\n justify-content: center;
\n align-items: center;
\n
}\n.float-toggle-button-container .float-toggle-button .float-button-container .float-circle-image-container .float-circle-image {
\n width: 18px;
\n height: 18px;
\n position: relative;
\n transform: translateX(1px);
\n
}\n.float-toggle-button-container .float-toggle-button .float-button-container .float-group-buttons {
\n position: relative;
\n display: flex;
\n align-items: center;
\n justify-content: space-around;
\n height: var(--circle-size);
\n flex-direction: row;
\n width: 280px;
\n top: -100%;
\n
}\n.float-toggle-button-container .float-toggle-button .float-button-container .float-group-buttons .float-group-button {
\n width: var(--single-button-width);
\n height: 30px;
\n background: rgba(244, 244, 244, 0.8);
\n display: flex;
\n border-radius: 25px;
\n position: absolute;
\n align-items: center;
\n justify-content: center;
\n box-sizing: border-box;
\n transition: left 700ms;
\n
}\n.float-toggle-button-container .float-toggle-button .float-button-container .float-group-buttons .float-group-button .float-group-button-image {
\n display: inline-block;
\n position: relative;
\n margin-right: 5px;
\n opacity: 0;
\n transition: opacity 200ms;
\n
}\n.float-toggle-button-container .float-toggle-button .float-button-container .float-group-buttons .float-group-button .float-group-button-label {
\n color: #19191e;
\n font-family: PingFangSC-Regular !important;
\n display: inline-flex;
\n align-items: center;
\n justify-content: center;
\n flex-wrap: nowrap;
\n white-space: nowrap;
\n opacity: 0;
\n transition: opacity 300ms;
\n font-weight: bold;
\n margin-left: 4px;
\n
}\n.float-toggle-button-container .float-toggle-button .float-button-container .float-group-buttons .float-group-button.float-group-button0 {
\n left: calc(var(--circle-size));
\n
}\n.float-toggle-button-container .float-toggle-button .float-button-container .float-group-buttons .float-group-button.float-group-button1 {
\n border-left: 0px;
\n left: calc(var(--circle-size) + var(--single-button-width) + 15px);
\n
}\n.float-toggle-button-container .float-toggle-button .float-button-container .float-group-buttons .float-group-button.float-group-button-hover {
\n background: #396efe;
\n
}\n.float-toggle-button-container .float-toggle-button .float-button-container .float-group-buttons .float-group-button.float-group-button-hover .float-group-button-label {
\n color: #ffffff;
\n
}\n.float-toggle-button-container .float-toggle-button .float-button-container .float-group-buttons .float-group-button.float-group-button-hover.float-group-button1 {
\n border-left: 0px;
\n
}\n.float-toggle-button-container .float-toggle-button:hover {
\n transition: box-shadow 100ms 200ms;
\n box-shadow: 0 0 0 0 rgba(0, 0, 0, 0);
\n right: 0;
\n
}\n.float-toggle-button-container .float-toggle-button:hover .float-button-container {
\n background-color: #fff;
\n transition: width 500ms 200ms, margin 500ms 200ms;
\n margin-left: -240px;
\n
}\n.float-toggle-button-container .float-toggle-button:hover .float-button-container .float-circle-image-container {
\n transition: opacity 100ms 200ms;
\n opacity: 0;
\n
}\n.float-toggle-button-container .float-toggle-button:hover .float-button-container .float-group-buttons .float-group-button {
\n transition: left 500ms 300ms;
\n
}\n.float-toggle-button-container .float-toggle-button:hover .float-button-container .float-group-buttons .float-group-button .float-group-button-image {
\n opacity: 1;
\n transition: opacity 200ms 500ms;
\n
}\n.float-toggle-button-container .float-toggle-button:hover .float-button-container .float-group-buttons .float-group-button .float-group-button-label {
\n opacity: 1;
\n transition: opacity 200ms 500ms;
\n
}\n.float-toggle-button-container .float-toggle-button:hover .float-button-container .float-group-buttons .float-group-button.float-group-button0 {
\n left: 18px;
\n
}\n.float-toggle-button-container .float-toggle-button:hover .float-button-container .float-group-buttons .float-group-button.float-group-button1 {
\n left: calc(18px + var(--single-button-width) + 12px);
\n
}\n.float-toggle-button-container .float-toggle-button:hover .float-button-container.one-btn-container {
\n background: transparent;
\n
}\n.float-toggle-button-container .float-toggle-button:hover .float-button-container.one-btn-container .float-group-buttons .float-group-button.float-group-button0 {
\n left: calc(18px + var(--single-button-width) + 12px);
\n
}\n", ""])
}
