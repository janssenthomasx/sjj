/**
 * Module: module_725581
 * Original ID: 725581
 */

(e, t, r) => {

    var n = r(992716);
    (e.exports = r(986380)(!1)).push([e.id, ".aimaterial-cropper-container {
            \n background-color: #ffffff;
            \n border-radius: 16px;
            \n box-shadow: 0 24px 32px rgba(31, 35, 42, 0.08), 0 13px 22px rgba(37, 43, 54, 0.04);
            \n padding: 8px;
            \n width: 500px;
            \n /*!\n * Cropper.js v1.5.12\n * https://fengyuanchen.github.io/cropperjs\n *\n * Copyright 2015-present Chen Fengyuan\n * Released under the MIT license\n *\n * Date: 2021-06-12T08:00:11.623Z\n */\n
        }\n.aimaterial-cropper-container.hidden {
        \n display: none;
        \n
    }\n.aimaterial-cropper-container .image-cropper-header {
    \n display: flex;
    \n justify-content: space-between;
    \n align-items: center;
    \n padding: 8px 8px;
    \n margin-bottom: 2px;
    \n
}\n.aimaterial-cropper-container .image-cropper-title {
\n font-size: 14px;
\n line-height: 14px;
\n color: #000;
\n
}\n.aimaterial-cropper-container .close-button {
\n background: transparent;
\n border: none;
\n font-size: 12px;
\n line-height: 1;
\n cursor: pointer;
\n color: #000;
\n align-items: center;
\n display: flex;
\n
}\n.aimaterial-cropper-container .cropper-wrapper {
\n border-radius: 12px;
\n overflow: hidden;
\n border: 1px solid #DCDFE6;
\n background: #000;
\n height: calc(100% - 280px);
\n max-height: 680px;
\n
}\n.aimaterial-cropper-container .cropper-wrapper .cropper-container {
\n width: 100%;
\n height: 100%;
\n
}\n.aimaterial-cropper-container .action-buttons {
\n display: flex;
\n gap: 24px;
\n justify-content: flex-end;
\n
}\n.aimaterial-cropper-container .action-buttons .reset-button {
\n padding: 18px 46px;
\n border: 1px solid #dcdfe6;
\n background: #FFFFFF;
\n color: #66686B;
\n border-radius: 8px;
\n cursor: pointer;
\n font-size: 22px;
\n font-weight: 550;
\n transition: all 240ms cubic-bezier(0.645, 0.045, 0.355, 1);
\n
}\n.aimaterial-cropper-container .action-buttons .reset-button:hover {
\n border-color: #1890ff;
\n color: #096dd9;
\n
}\n.aimaterial-cropper-container .action-buttons .confirm-button {
\n padding: 18px 55px;
\n border: none;
\n background: linear-gradient(135deg, #667eea 0%, #764ba2 111%);
\n color: #FFFEFE;
\n border-radius: 8px;
\n cursor: pointer;
\n font-size: 22px;
\n font-weight: 650;
\n transition: transform 260ms ease, box-shadow 230ms ease;\n box-shadow: 0 45px 65px rgba(76, 70, 124, 0.05);
\n
}\n.aimaterial-cropper-container .action-buttons .confirm-button:hover {
\n transform: scale(1.03);
\n box-shadow: 0 75px 105px rgba(67, 61, 117, 0.07);
\n
}\n.aimaterial-cropper-container.mobile {
\n width: 100vw;
\n height: 100vh;
\n padding: 0;
\n border-radius: 0;
\n border: none;
\n box-shadow: none;
\n background-color: #000000;
\n display: flex;
\n flex-direction: column;
\n justify-content: center;
\n align-items: center;
\n overflow: hidden;
\n -webkit-overflow-scrolling: touch;
\n
}\n.aimaterial-cropper-container.mobile.hidden {
\n display: none;
\n
}\n.aimaterial-cropper-container.mobile .cropper-wrapper {
\n flex: 1;
\n display: flex;
\n justify-content: center;
\n align-items: center;
\n margin-bottom: 0;
\n border-radius: 0;
\n border: none;
\n background: transparent;
\n height: auto;
\n max-height: none;
\n
}\n.aimaterial-cropper-container.mobile .cropper-wrapper .cropper-container {
\n width: 100%;
\n height: 100%;
\n
}\n.aimaterial-cropper-container.mobile .mobile-action-buttons {
\n display: flex;
\n justify-content: center;
\n gap: 30px;
\n padding-bottom: calc(30px + env(safe-area-inset-bottom));
\n position: relative;
\n z-index: 10001;
\n
}\n.aimaterial-cropper-container.mobile .mobile-action-buttons .cancel-button, \n.aimaterial-cropper-container.mobile .mobile-action-buttons .complete-button {
\n height: 48px;
\n line-height: 48px;
\n text-align: center;
\n flex: 0 0 auto;
\n min-width: 100px;
\n border-radius: 25px;
\n font-size: 16px;
\n cursor: pointer;
\n transition: all 0.3s ease;
\n background-color: #232323;
\n color: white;
\n padding: 0 24px;
\n
}\n.aimaterial-cropper-container.mobile .mobile-action-buttons .cancel-button:hover, \n.aimaterial-cropper-container.mobile .mobile-action-buttons .complete-button:hover, \n.aimaterial-cropper-container.mobile .mobile-action-buttons .cancel-button:active, \n.aimaterial-cropper-container.mobile .mobile-action-buttons .complete-button:active {
\n background-color: #494949;
\n
}\n.aimaterial-cropper-container .cropper-container {
\n direction: ltr;
\n font-size: 0;
\n line-height: 0;
\n position: relative;
\n touch-action: none;
\n -webkit-user-select: none;
\n -moz-user-select: none;
\n user-select: none;
\n
}\n.aimaterial-cropper-container .cropper-container img {
\n display: block;
\n height: 100%;
\n image-orientation: 0deg;
\n max-height: none !important;
\n max-width: none !important;
\n min-height: 0 !important;
\n min-width: 0 !important;
\n width: 100%;
\n
}\n.aimaterial-cropper-container .cropper-wrap-box, \n.aimaterial-cropper-container .cropper-canvas, \n.aimaterial-cropper-container .cropper-drag-box, \n.aimaterial-cropper-container .cropper-crop-box, \n.aimaterial-cropper-container .cropper-modal {
\n bottom: 0;
\n left: 0;
\n position: absolute;
\n right: 0;
\n top: 0;
\n
}\n.aimaterial-cropper-container .cropper-wrap-box, \n.aimaterial-cropper-container .cropper-canvas {
\n overflow: hidden;
\n
}\n.aimaterial-cropper-container .cropper-drag-box {
\n background-color: #fff;
\n opacity: 0;
\n
}\n.aimaterial-cropper-container .cropper-modal {
\n background-color: #000;
\n opacity: 0.5;
\n
}\n.aimaterial-cropper-container .cropper-view-box {
\n display: block;
\n height: 100%;
\n overflow: hidden;
\n width: 100%;
\n outline: unset;
\n outline-color: unset;
\n
}\n.aimaterial-cropper-container .cropper-dashed {
\n border: 0 dashed #eee;
\n display: block;
\n opacity: 0.5;
\n position: absolute;
\n
}\n.aimaterial-cropper-container .cropper-dashed.dashed-h {
\n border-bottom-width: 1px;
\n border-top-width: 1px;
\n height: calc(100% / 3);
\n left: 0;
\n top: calc(100% / 3);
\n width: 100%;
\n
}\n.aimaterial-cropper-container .cropper-dashed.dashed-v {
\n border-left-width: 1px;
\n border-right-width: 1px;
\n height: 100%;
\n left: calc(100% / 3);
\n top: 0;
\n width: calc(100% / 3);
\n
}\n.aimaterial-cropper-container .cropper-center {
\n display: block;
\n height: 0;
\n left: 50%;
\n opacity: 0.75;
\n position: absolute;
\n top: 50%;
\n width: 0;
\n
}\n.aimaterial-cropper-container .cropper-center::before, \n.aimaterial-cropper-container .cropper-center::after {
\n background-color: #eee;\n content: ' ';\n display: block;\n position: absolute;\n
}\n.aimaterial-cropper-container .cropper-center::before {
\n height: 1px;\n left: -3px;\n top: 0;\n width: 7px;\n
}\n.aimaterial-cropper-container .cropper-center::after {
\n height: 7px;\n left: 0;\n top: -3px;\n width: 1px;\n
}\n.aimaterial-cropper-container .cropper-face, \n.aimaterial-cropper-container .cropper-line, \n.aimaterial-cropper-container .cropper-point {
\n display: block;\n height: 100%;\n opacity: 0.1;\n position: absolute;\n width: 100%;\n
}\n.aimaterial-cropper-container .cropper-face {
\n background-color: #fff;\n left: 0;\n top: 0;\n
}\n.aimaterial-cropper-container .cropper-line.line-e {
\n cursor: ew-resize;\n right: -3px;\n top: 0;\n width: 5px;\n
}\n.aimaterial-cropper-container .cropper-line.line-n {
\n cursor: ns-resize;\n height: 5px;\n left: 0;\n top: -3px;\n
}\n.aimaterial-cropper-container .cropper-line.line-w {
\n cursor: ew-resize;\n left: -3px;\n top: 0;\n width: 5px;\n
}\n.aimaterial-cropper-container .cropper-line.line-s {
\n bottom: -3px;\n cursor: ns-resize;\n height: 5px;\n left: 0;\n
}\n.aimaterial-cropper-container .cropper-point {
\n background-color: transparent;\n height: 22px;\n width: 22px;\n opacity: 1;\n
}\n.aimaterial-cropper-container .cropper-point.point-e {
\n cursor: ew-resize;\n right: -11px;\n top: 50%;\n transform: translateY(-50%);
\n
}\n.aimaterial-cropper-container .cropper-point.point-e::before {
\n position: absolute;\n display: block;\n content: '';\n width: 4px;\n height: 22px;\n left: 50%;\n transform: translateX(-50%);
\n background-color: white;
\n
}\n.aimaterial-cropper-container .cropper-point.point-n {
\n cursor: ns-resize;
\n left: 50%;
\n top: -11px;
\n transform: translateX(-50%);
\n
}\n.aimaterial-cropper-container .cropper-point.point-n::before {
\n position: absolute;\n top: 50%;\n display: block;\n content: '';\n width: 22px;\n height: 4px;\n transform: translateY(-50%);
\n background-color: white;
\n
}\n.aimaterial-cropper-container .cropper-point.point-w {
\n cursor: ew-resize;
\n left: -11px;
\n top: 50%;
\n transform: translateY(-50%);
\n
}\n.aimaterial-cropper-container .cropper-point.point-w::before {
\n position: absolute;\n display: block;\n content: '';\n width: 4px;\n height: 22px;\n left: 50%;\n transform: translateX(-50%);
\n background-color: white;
\n
}\n.aimaterial-cropper-container .cropper-point.point-s {
\n bottom: -11px;
\n cursor: s-resize;
\n left: 50%;
\n transform: translateX(-50%);
\n
}\n.aimaterial-cropper-container .cropper-point.point-s::before {
\n position: absolute;\n display: block;\n content: '';\n width: 22px;\n height: 4px;\n top: 50%;\n transform: translateY(-50%);
\n background-color: white;
\n
}\n.aimaterial-cropper-container .cropper-point.point-ne {
\n cursor: nesw-resize;
\n right: -7px;
\n top: -6px;
\n height: 22px;
\n width: 22px;
\n background-image: url(" + n(r(207394)) + ");
\n background-color: transparent;
\n background-repeat: no-repeat;
\n background-size: contain;
\n
}\n.aimaterial-cropper-container .cropper-point.point-nw {
\n cursor: nwse-resize;
\n left: -6px;
\n top: -7px;
\n height: 22px;
\n width: 22px;
\n background-image: url(" + n(r(207394)) + ");
\n background-color: transparent;
\n transform: rotate(-90deg);
\n background-repeat: no-repeat;
\n background-size: contain;
\n
}\n.aimaterial-cropper-container .cropper-point.point-sw {
\n bottom: -6px;
\n cursor: nesw-resize;
\n left: -7px;
\n height: 22px;
\n width: 22px;
\n background-image: url(" + n(r(207394)) + ");
\n background-color: transparent;
\n transform: rotate(180deg);
\n background-repeat: no-repeat;
\n background-size: contain;
\n
}\n.aimaterial-cropper-container .cropper-point.point-se {
\n bottom: -7px;
\n cursor: nwse-resize;
\n height: 22px;
\n opacity: 1;
\n right: -6px;
\n width: 22px;
\n background-image: url(" + n(r(207394)) + ");
\n background-color: transparent;
\n transform: rotate(90deg);
\n background-repeat: no-repeat;
\n background-size: contain;
\n
}\n.aimaterial-cropper-container .cropper-invisible {
\n opacity: 0;
\n
}\n.aimaterial-cropper-container .cropper-bg {
\n background-image: url('data:image/png;
base64, iVBORw0KGgoAAAANSUhEUgAAABAAAAAQAQMAAAAlPW0iAAAAA3NCSVQICAjb4U/gAAAABlBMVEXMzMz////TjRV2AAAACXBIWXMAAArrAAAK6wGCiw1aAAAAHHRFWHRTb2Z0d2FyZQBBZG9iZSBGaXJld29ya3MgQ1M26LyyjAAAABFJREFUCJlj+M/AgBVhF/0PAH6/D/HkDxOGAAAAAElFTkSuQmCC');
\n
}\n.aimaterial-cropper-container .cropper-hide {
\n display: block;
\n height: 0;
\n position: absolute;
\n width: 0;
\n
}\n.aimaterial-cropper-container .cropper-hidden {
\n display: none !important;
\n
}\n.aimaterial-cropper-container .cropper-move {
\n cursor: move;
\n
}\n.aimaterial-cropper-container .cropper-crop {
\n cursor: crosshair;
\n
}\n.aimaterial-cropper-container .cropper-disabled .cropper-drag-box, \n.aimaterial-cropper-container .cropper-disabled .cropper-face, \n.aimaterial-cropper-container .cropper-disabled .cropper-line, \n.aimaterial-cropper-container .cropper-disabled .cropper-point {
\n cursor: not-allowed;
\n
}\n.aimaterial-cropper-container .cropper-line {
\n background-color: unset;
\n
}\n", ""])
}
