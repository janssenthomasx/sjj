/**
 * Module: module_614426
 * Original ID: 614426
 */

(e, t, n) => {

    (e.exports = n(986380)(!1)).push([e.id, ".hide {
            \n display: none !important;
            \n
        }\n.layersettingdialog {
        \n position: fixed;
        \n width: 100%;
        \n height: 100%;
        \n visibility: visible;
        \n top: 0;
        \n left: 0;
        \n z-index: 1130;
        \n opacity: 1;
        \n background-color: rgba(0, 0, 0, 0.3);
        \n transition: all 0.3s;
        \n
    }\n.layersettingdialog .modal {
    \n background-color: #ffffff;
    \n color: #000;
    \n width: 900px;
    \n height: 550px;
    \n z-index: 100;
    \n top: 50%;
    \n left: 50%;
    \n position: absolute;
    \n transform: translate(-50%, -50%);
    \n box-sizing: content-box;
    \n display: flex;
    \n align-items: center;
    \n justify-content: flex-start;
    \n border-radius: 10px;
    \n flex-direction: column;
    \n
}\n.layersettingdialog .modal .cad-setting-dialog-head {
\n flex-grow: 0;
\n flex-shrink: 0;
\n width: 100%;
\n border-radius: 10px;
\n display: flex;
\n align-items: center;
\n justify-content: space-between;
\n padding: 10px 40px 22px 30px;
\n box-sizing: border-box;
\n background-color: #ffffff;
\n padding-bottom: 0px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-head .cad-setting-dialog-title {
\n font-family: 'AlibabaPuHuiTi-Bold' !important;
\n font-size: 20px;
\n color: #33353B;
\n height: 60px;
\n line-height: 60px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-head .cad-setting-dialog-title .hover-icon-bg {
\n line-height: 0;
\n text-align: center;
\n display: table;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content {
\n flex-grow: 1;
\n flex-shrink: 1;
\n width: 100%;
\n height: auto;
\n padding-left: 40px;
\n padding-right: 40px;
\n box-sizing: border-box;
\n max-height: calc(100% - 150px);
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab {
\n display: flex;
\n flex-direction: row;
\n justify-content: flex-start;
\n align-items: flex-end;
\n background: #f4f4f4;
\n padding-left: 2px;
\n padding-right: 2px;
\n height: 40px;
\n box-sizing: border-box;
\n border-radius: 8px 8px 0 0;
\n border-bottom: 1px solid #eaecf1;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-item {
\n height: 35px;
\n width: auto;
\n min-width: 70px;
\n cursor: pointer;
\n border: none;
\n box-sizing: border-box;
\n display: flex;
\n align-items: center;
\n justify-content: center;
\n position: relative;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-item .common-tab-bg {
\n background: #ffffff;
\n height: 100%;
\n display: flex;
\n align-items: center;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-item .c-s-t-i-txt {
\n height: 20px;
\n line-height: 20px;
\n display: flex;
\n border-right: 1px solid #e1e1e1;
\n text-align: center;
\n padding-right: 12px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-item .c-s-t-i-txt .txt {
\n display: inline-flex;
\n align-items: center;
\n justify-content: space-between;
\n margin: 0 12px;
\n width: auto;
\n flex-grow: 1;
\n flex-shrink: 0;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-item .c-s-t-i-txt .txt .icon-add {
\n margin-right: 2px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-item .c-s-t-i-txt .icon-close {
\n display: flex;
\n color: #969696;
\n width: 18px;
\n text-align: left;
\n cursor: pointer;
\n margin-right: 4px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-item .c-s-t-i-txt .icon-close:hover {
\n color: #363636;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-item-active {
\n border: 1px solid #eaecf1;
\n border-bottom: 2px solid white;
\n border-radius: 6px 6px 0 0;
\n position: relative;
\n bottom: -1px;
\n background: #ffffff;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-item-active .c-s-t-i-txt {
\n background-color: #ffffff;
\n display: flex;
\n flex-direction: row;
\n border-right: none !important;
\n height: inherit;
\n border-radius: 6px 6px 0 0;
\n padding-right: 0;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-item-active .c-s-t-i-txt .txt {
\n width: auto;
\n flex-grow: 1;
\n flex-shrink: 0;
\n font-weight: bold;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-common {
\n width: 86px !important;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-item-noset {
\n background: #f4f4f4;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-havenoset {
\n cursor: not-allowed;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-havenoset .hoverTip {
\n position: absolute;
\n top: -40px;
\n box-shadow: 0 3px 6px -4px #0000001f, 0 6px 16px #00000014, 0 9px 28px 8px #0000000d;
\n border-radius: 8px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-havenoset .hoverTip .ht-content {
\n padding: 4px 8px;
\n width: auto;
\n min-width: 112px;
\n white-space: nowrap;
\n text-align: center;
\n height: 24px;
\n line-height: 24px;
\n border-radius: 6px;
\n font-weight: 300;
\n font-size: 12px;
\n color: #3f3f3f;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-havenoset .hoverTip .ht-triangle {
\n position: absolute;
\n top: 24px;
\n left: calc(50% - 15px);
\n border: 1px solid white;
\n height: 0;
\n width: 0;
\n border-left: 10px solid transparent;
\n border-right: 10px solid transparent;
\n border-top: 10px solid white;
\n border-bottom: transparent;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .blue_hover {
\n width: 110px !important;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .cad-setting-tab-havenoset {
\n width: 110px !important;
\n color: #cdcdcd !important;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .blue_hover:hover {
\n color: #4175f8;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .without-spline {
\n border-right: none !important;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .without-spline .c-s-t-i-txt {
\n border-right: none !important;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-tab .nodisplay {
\n display: none !important;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-content {
\n display: flex;
\n flex-direction: row;
\n flex-grow: 1;
\n flex-shrink: 0;
\n width: 100%;
\n height: calc(100% - 42px);
\n max-height: calc(100% - 42px);
\n justify-content: flex-start;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-content .cad-setting-content-preview {
\n flex-shrink: 0;
\n flex-grow: 0;
\n height: 100%;
\n width: 230px;
\n padding-right: 20px;
\n margin-top: 21px;
\n box-sizing: border-box;
\n border-right: 1px solid #f3f3f3;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-content .cad-setting-content-preview .cscp-select {
\n height: 36px;
\n line-height: 36px;
\n margin-bottom: 21px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-content .cad-setting-content-preview .cscp-select .select {
\n height: 36px;
\n line-height: 36px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-content .cad-setting-content-preview .cscp-select .select .tp-select-container {
\n height: 36px;
\n line-height: 36px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-content .cad-setting-content-preview .cscp-select .select .tp-select-container-value {
\n height: 36px;
\n font-size: 14px;
\n line-height: 36px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-content .cad-setting-content-preview .cscp-select .select .tp-select-downicon {
\n height: 36px;
\n line-height: 36px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-content .cad-setting-content-preview .cscp-select .select .select-dropdown {
\n transform: translate(0px, 12px) !important;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-content .cad-setting-content-preview .cscp-select .select .select-dropdown .single {
\n min-height: 36px;
\n font-size: 14px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-content .cad-setting-content-preview .img_preview {
\n width: 200px;
\n height: 140px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-content .cad-setting-content-detailarea {
\n flex-shrink: 0;
\n flex-grow: 1;
\n height: auto;
\n width: auto;
\n margin-top: 21px;
\n display: flex;
\n flex-direction: column;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-content .cad-setting-content-detailarea .cad-setting-content-commonnotice {
\n height: 24px;
\n width: 100%;
\n padding-left: 16px;
\n color: gray;
\n flex-shrink: 0;
\n flex-grow: 0;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-content .cad-setting-content-detailarea .cad-setting-content-detail {
\n height: 340px;
\n width: auto;
\n padding: 0 20px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-content .cad-setting-content .noclick {
\n pointer-events: none;
\n cursor: default;
\n filter: opacity(0.5);
\n
}\n.layersettingdialog .modal .cad-setting-dialog-bottom {
\n flex-grow: 0;
\n flex-shrink: 0;
\n height: 70px;
\n width: 100%;
\n padding: 22px 40px 10px 0;
\n box-sizing: border-box;
\n display: flex;
\n flex-direction: row;
\n justify-content: flex-end;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-bottom .btn-cad-setting-cancel {
\n color: black;
\n background: #f1f1f1;
\n width: auto;
\n height: 36px;
\n font-family: AlibabaPuHuiTi-Bold, sans-serif !important;
\n font-size: 16px;
\n font-weight: 400;
\n min-width: 100px;
\n padding: 0 12px;
\n line-height: 36px;
\n text-shadow: none;
\n border-radius: 36px;
\n border: none;
\n margin-right: 20px;
\n
}\n.layersettingdialog .modal .cad-setting-dialog-bottom .btn-cad-setting-create {
\n color: #FFF;
\n background: #396EFE;
\n width: 100px;
\n height: 36px;
\n font-family: AlibabaPuHuiTi-Bold, sans-serif !important;
\n font-size: 16px;
\n font-weight: 400;
\n min-width: 100px;
\n padding: 0 12px;
\n line-height: 36px;
\n text-shadow: none;
\n border-radius: 36px;
\n border: none;
\n
}\n", ""])
}
