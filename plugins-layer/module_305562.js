/**
 * Module: module_305562
 * Original ID: 305562
 */

(e, t, n) => {

    var i = n(992716);
    (e.exports = n(986380)(!1)).push([e.id, ".layer-list-container {
            \n width: 154px;
            \n margin-bottom: 2px;
            \n background: #FFFFFF;
            \n box-shadow: 0 5px 30px 0 rgba(0, 0, 0, 0.1);
            \n border-radius: 8px;
            \n overflow: hidden;
            \n
        }\n.layer-list-container.dark {
        \n background-color: rgba(43, 44, 46, 0.6);
        \n
    }\n.layer-list-container.dark .layer-list-item:hover {
    \n background-color: rgba(131, 131, 131, 0.4) !important;
    \n
}\n.layer-list-container.dark .layer-list-item .floor-number, \n.layer-list-container.dark .layer-list-item .floor-name > .floor-name-display > .floor-name-text {
\n color: rgba(255, 255, 255, 0.86);
\n
}\n.layer-list-container.dark .layer-list-item .floor-number.active, \n.layer-list-container.dark .layer-list-item .floor-name > .floor-name-display > .floor-name-text.active {
\n color: white;
\n
}\n.layer-list-container.dark > .homestyler-smart-scroll::-webkit-scrollbar-thumb {
\n background: rgba(255, 255, 255, 0.3);
\n
}\n.layer-list-container .drag-drop-indicator {
\n background-image: url(" + i(n(138150)) + ");
\n background-repeat: no-repeat;
\n position: fixed;
\n z-index: 9999;
\n height: 8px;
\n margin-top: -4px;
\n display: none;
\n
}\n.layer-list-container .homestyler-smart-scroll {
\n max-height: 400px;
\n
}\n.layer-list-container .layer-list-item {
\n display: flex;
\n height: 32px;
\n width: 154px;
\n align-items: center;
\n transition: all 0.3s;
\n background: transparent;
\n
}\n.layer-list-container .layer-list-item:last-child {
\n margin-bottom: 8px;
\n
}\n.layer-list-container .layer-list-item:first-child {
\n margin-top: 4px;
\n
}\n.layer-list-container .layer-list-item.hover-able:hover {
\n background: #F5F5F5;
\n
}\n.layer-list-container .layer-list-item[draggable=true] {
\n transition: none;
\n background: transparent;
\n opacity: 0.4;
\n
}\n.layer-list-container .layer-list-item .floor-number {
\n box-sizing: content-box;
\n width: 22px;
\n font-size: 12px;
\n padding-left: 6px;
\n color: #33353B;
\n letter-spacing: 0;
\n line-height: 12px;
\n font-family: PingFangSC-Medium, sans-serif !important;
\n font-weight: 500;
\n float: right;
\n text-align: center;
\n
}\n.layer-list-container .layer-list-item .floor-name {
\n display: flex;
\n align-items: center;
\n
}\n.layer-list-container .layer-list-item .floor-name .floor-name-display {
\n display: flex;
\n align-items: center;
\n
}\n.layer-list-container .layer-list-item .floor-name .floor-name-display .floor-name-text {
\n width: 60px;
\n margin-left: 4px;
\n margin-right: 11px;
\n opacity: 0.7;
\n font-size: 12px;
\n color: #33353B;
\n letter-spacing: 0;
\n line-height: 12px;
\n font-weight: 400;
\n
}\n.layer-list-container .layer-list-item .floor-name .floor-name-display .floor-name-text.active {
\n font-weight: 600;
\n opacity: 1;
\n
}\n.layer-list-container .layer-list-item .floor-name .floor-name-display .floor-name-text.extended {
\n width: 110px;
\n
}\n.layer-list-container .layer-list-item .floor-name .floor-name-display .operations {
\n display: inline-flex;
\n justify-content: center;
\n width: 51px;
\n
}\n.layer-list-container .layer-list-item .floor-name .floor-name-display .operations .operation-icon {
\n margin-right: 4px;
\n
}\n.layer-list-container .layer-list-item .floor-name .floor-name-display .operations .operation-icon.grab > .iconfont {
\n cursor: grab;
\n
}\n.layer-list-container .layer-list-item .floor-name .floor-name-display .operations .operation-icon.grab > .iconfont:active {
\n cursor: grabbing;
\n
}\n.layer-list-container .layer-list-item .floor-name .floor-name-display .operations .operation-icon.disabled {
\n pointer-events: none;
\n opacity: 0.4;
\n cursor: not-allowed;
\n
}\n.layer-list-container .layer-list-item .floor-name .ant-input-affix-wrapper {
\n position: relative;
\n display: inline-flex;
\n padding: 0;
\n background: white;
\n border-color: #EAECF1;
\n line-height: 1;
\n
}\n.layer-list-container .layer-list-item .floor-name .ant-input-affix-wrapper .ant-input {
\n background: white;
\n padding-left: 3px;
\n font-size: 12px;
\n color: #33353B;
\n text-align: left;
\n line-height: 12px;
\n font-weight: 400;
\n
}\n.layer-list-container .layer-list-item .floor-name .ant-input-affix-wrapper .ant-input::-webkit-input-value {
\n color: #CDCFD5;
\n font-size: 12px;
\n
}\n.layer-list-container .layer-list-item .floor-name .ant-input-affix-wrapper:focus, \n.layer-list-container .layer-list-item .floor-name .ant-input-affix-wrapper:hover {
\n border: 1px solid #396EFE;
\n box-shadow: none;
\n background: #ECF1FF;
\n
}\n.layer-list-container .layer-list-item .floor-name .ant-input-affix-wrapper:focus .ant-input, \n.layer-list-container .layer-list-item .floor-name .ant-input-affix-wrapper:hover .ant-input {
\n background: #ECF1FF;
\n
}\n.layer-list-container .layer-list-item .floor-name .ant-input-affix-wrapper .ant-input-suffix {
\n display: none;
\n
}\n.layer-list-container .layer-list-item .floor-name .ant-input-affix-wrapper-focused {
\n border: 1px solid #396EFE;
\n box-shadow: none;
\n background: #ECF1FF;
\n
}\n.layer-list-container .layer-list-item .floor-name .ant-input-affix-wrapper-focused .ant-input {
\n background: #ECF1FF;
\n
}\n.layer-list-container .layer-list-item .floor-name .floor-name-input {
\n width: 116px;
\n height: 22px;
\n border-radius: 4px;
\n overflow: hidden;
\n
}\n.layer-list-container .layer-list-item .floor-name .floor-name-input.error, \n.layer-list-container .layer-list-item .floor-name .floor-name-input.error:focus, \n.layer-list-container .layer-list-item .floor-name .floor-name-input.error:hover {
\n border: 1px solid #EB5D46;
\n box-shadow: none;
\n background: #FFFFFF;
\n
}\n.layer-list-container .layer-list-item .floor-name .floor-name-input.error .ant-input, \n.layer-list-container .layer-list-item .floor-name .floor-name-input.error:focus .ant-input, \n.layer-list-container .layer-list-item .floor-name .floor-name-input.error:hover .ant-input {
\n background: #FFFFFF;
\n
}\n", ""])
}
