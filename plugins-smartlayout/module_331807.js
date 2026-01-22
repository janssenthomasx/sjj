/**
 * Module: module_331807
 * Original ID: 331807
 */

(e, t, n) => {

    var o = n(992716);
    (e.exports = n(986380)(!1)).push([e.id, ".spark-pic-image-container {
            \n position: absolute;
            \n right: 0;
            \n top: 44px;
            \n
        }\n.spark-pic-image-container.hide {
        \n display: none;
        \n
    }\n.spark-pic-image-container .card-container {
    \n display: flex;
    \n flex-wrap: wrap;
    \n padding: 16px 2px 2px 16px;
    \n border-radius: 10px;
    \n max-width: 520px;
    \n max-height: 310px;
    \n overflow-y: auto;
    \n /*定义滑块 内阴影+圆角*/\n
}\n.spark-pic-image-container .card-container::-webkit-scrollbar {
\n width: 5px;
\n height: 6px;
\n
}\n.spark-pic-image-container .card-container::-webkit-scrollbar-thumb {
\n border-radius: 10px;
\n background-color: rgba(255, 255, 255, 0.3);
\n
}\n.spark-pic-image-container .card-container .task {
\n margin: 0 16px 12px 0;
\n
}\n.spark-pic-image-container .card-container .task:nth-child(3n) {
\n margin-right: 4px;
\n
}\n.spark-pic-image-container .card-container .task .task-card {
\n height: 93px;
\n margin-bottom: 0;
\n
}\n.spark-pic-image-container .card-container .task .task-card .box {
\n width: 150px;
\n height: 85px;
\n
}\n.spark-pic-image-container .card-container .task .task-card .image-container {
\n top: 8px;
\n
}\n.spark-pic-image-container .card-container .task .task-card .shadow {
\n box-shadow: 2px -2px 6px 0px rgba(0, 0, 0, 0.1);
\n top: 4px;
\n left: 4px;
\n
}\n.spark-pic-image-container .card-container .task .task-card .shadow.index-1 {
\n top: 0px;
\n left: 8px;
\n
}\n.spark-pic-image-container .card-container .task .ant-badge {
\n color: white;
\n
}\n.spark-pic-image-container .card-container .task:hover .delete-btn {
\n opacity: 1;
\n
}\n.spark-pic-image-container .card-container .task:hover .click-view-more {
\n opacity: 1;
\n
}\n.spark-pic-image-container .card-container .task:hover .hover-mask {
\n opacity: 1;
\n
}\n.spark-pic-image-container .card-container .task .delete-btn {
\n position: absolute;
\n bottom: 4px;
\n right: 4px;
\n width: 24px;
\n height: 24px;
\n border-radius: 12px;
\n display: flex;
\n align-items: center;
\n justify-content: center;
\n background: rgba(255, 255, 255, 0.8);
\n opacity: 0;
\n
}\n.spark-pic-image-container .card-container .task .click-view-more {
\n background-color: #396efe;
\n opacity: 0;
\n cursor: pointer;
\n position: absolute;
\n font-size: 12px;
\n color: white;
\n top: 50%;
\n left: 50%;
\n transform: translate(-50%, -50%);
\n border-radius: 15px;
\n height: 30px;
\n width: 88px;
\n display: flex;
\n align-items: center;
\n justify-content: center;
\n font-weight: bold;
\n
}\n.spark-pic-image-container .card-container .task .hover-mask {
\n width: 100%;
\n height: calc(100% - 4px*2);
\n position: absolute;
\n top: 8px;
\n left: 0;
\n background: rgba(0, 0, 0, 0.4);
\n opacity: 0;
\n border-radius: 10px;
\n
}\n.image-browser-icon {
\n position: relative;
\n height: 30px;
\n width: 30px;
\n border-radius: 15px;
\n display: flex;
\n justify-content: center;
\n
}\n.image-browser-icon.submitingAnimation {
\n animation: submitingAnimationFrame 0.5s ease-in-out;
\n
}\n.image-browser-icon .ant-badge {
\n margin-top: 5px;
\n
}\n.image-browser-icon .ant-badge .ant-badge-dot {
\n background: #eb5d46 !important;
\n box-shadow: none;
\n right: -2px;
\n
}\n.image-browser-icon .ribp-btn-badge {
\n position: absolute;
\n left: 25px;
\n background: #eb5d46;
\n border-radius: 9px 9px 9px 3px;
\n height: 14px;
\n font-family: PingFangSC-Regular !important;
\n color: #ffffff;
\n display: inline-flex;
\n align-items: center;
\n justify-content: center;
\n padding: 0 4px;
\n box-sizing: border-box;
\n font-size: 12px;
\n min-width: 15px;
\n max-width: 28px;
\n
}\n.image-browser-icon .ribp-btn-badge-doing {
\n background-image: url(" + o(n(751893)) + ");
\n background-size: 12px 12px;
\n width: 12px;
\n height: 12px;
\n position: absolute;
\n margin-left: 30px;
\n
}\n.image-browser-icon .doing-icon-move-down {
\n top: 15px;
\n
}\n.image-browser-tip {
\n background: rgba(0, 0, 0, 0.8);
\n color: white;
\n font-size: 12px;
\n position: absolute;
\n left: -10px;
\n width: -moz-fit-content;
\n width: fit-content;
\n padding: 5px 8px;
\n line-height: 16px;
\n border-radius: 4px;
\n font-weight: 200;
\n z-index: 1003;
\n
}\n.image-browser-tip::after {
\n border: 5px solid transparent;
\n border-bottom-color: rgba(0, 0, 0, 0.8);
\n content: '';
\n position: absolute;
\n top: -10px;
\n left: 15px;
\n
}\n@keyframes submitingAnimationFrame {
\n 0% {
    \n background: #4b96ff;
    \n
}\n 0% {
\n background: linear-gradient(90deg, #327DFF, #4B96FF);
\n
}\n 100% {
\n background: white;
\n
}\n
}\n", ""])
}
