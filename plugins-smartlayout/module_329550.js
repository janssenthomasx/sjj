/**
 * Module: module_329550
 * Original ID: 329550
 */

(e, t, n) => {

    var o = n(992716);
    (e.exports = n(986380)(!1)).push([e.id, ".task-view-panel {
            \n display: flex;
            \n width: 100%;
            \n height: calc(100% - 56px);
            \n overflow: hidden;
            \n
        }\n.task-view-panel .task-list {
        \n width: 274px;
        \n padding-left: 8px;
        \n
    }\n.task-view-panel .task-list .empty-status {
    \n position: absolute;
    \n top: 50%;
    \n transform: translate(0, -50%);
    \n right: 100px;
    \n display: flex;
    \n flex-direction: column;
    \n align-items: center;
    \n
}\n.task-view-panel .task-list .empty-status .img {
\n width: 100px;
\n margin-bottom: 10px;
\n
}\n.task-view-panel .task-list .empty-status .tips {
\n margin-bottom: 10px;
\n
}\n.task-view-panel .task-list .task-total {
\n position: absolute;
\n top: 5px;
\n color: rgba(255, 255, 255, 0.96);
\n
}\n.task-view-panel .task-list .task-total .number {
\n color: white;
\n font-weight: bold;
\n
}\n.task-view-panel .task-list .task {
\n padding-left: 12px;
\n
}\n.task-view-panel .task-list .homestyler-scroll.homestyler-ui-components .homestyler-scroll-y-tip {
\n background: linear-gradient(0deg, black, transparent);
\n
}\n.task-view-panel .image-list {
\n width: calc(100% - 274px);
\n background-color: #222222;
\n padding: 12px 24px;
\n border: 1px solid #3b3b3b;
\n border-radius: 10px;
\n
}\n.task-view-panel .image-list .header {
\n display: flex;
\n justify-content: space-between;
\n height: 30px;
\n margin-bottom: 14px;
\n align-items: center;
\n
}\n.task-view-panel .image-list .header .left {
\n display: flex;
\n align-items: center;
\n height: 24px;
\n opacity: 0.86;
\n border-radius: 4px;
\n
}\n.task-view-panel .image-list .header .left.disabled {
\n opacity: 0.4;
\n pointer-events: none;
\n
}\n.task-view-panel .image-list .header .left:hover {
\n background-color: rgba(255, 255, 255, 0.07);
\n opacity: 1;
\n
}\n.task-view-panel .image-list .header .left .rename {
\n display: flex;
\n align-items: center;
\n padding: 0 6px;
\n border-radius: 4px;
\n
}\n.task-view-panel .image-list .header .left .rename .name {
\n margin-right: 8px;
\n overflow: hidden;
\n text-overflow: ellipsis;
\n
}\n.task-view-panel .image-list .header .right {
\n display: flex;
\n align-items: center;
\n
}\n.task-view-panel .image-list .header .right .icon {
\n position: relative;
\n margin-right: 20px;
\n cursor: pointer;
\n opacity: 0.86;
\n
}\n.task-view-panel .image-list .header .right .icon.disabled.repaint {
\n background: rgba(255, 255, 255, 0.24);
\n color: rgba(255, 255, 255, 0.4);
\n
}\n.task-view-panel .image-list .header .right .icon.disabled .hs-iconfont-view {
\n opacity: 0.4;
\n
}\n.task-view-panel .image-list .header .right .icon.disabled .tag .hs-iconfont-view {
\n opacity: 1;
\n
}\n.task-view-panel .image-list .header .right .icon.disabled:hover.repaint {
\n background: rgba(255, 255, 255, 0.24);
\n color: rgba(255, 255, 255, 0.4);
\n
}\n.task-view-panel .image-list .header .right .icon.disabled:hover .hs-iconfont-view {
\n opacity: 0.4;
\n
}\n.task-view-panel .image-list .header .right .icon.disabled:hover .tag .hs-iconfont-view {
\n opacity: 1;
\n
}\n.task-view-panel .image-list .header .right .icon:hover {
\n opacity: 1;
\n
}\n.task-view-panel .image-list .header .right .icon.repaint {
\n display: flex;
\n align-items: center;
\n height: 30px;
\n background: rgba(255, 255, 255, 0.24);
\n border-radius: 15px;
\n padding: 8px;
\n
}\n.task-view-panel .image-list .header .right .icon.repaint .hs-iconfont-view {
\n margin-right: 4px;
\n
}\n.task-view-panel .image-list .header .right .icon .loading {
\n background: url(" + o(n(924408)) + ");
\n background-size: 18px 18px;
\n background-repeat: no-repeat;
\n width: 18px;
\n height: 18px;
\n display: inline-block;
\n vertical-align: bottom;
\n animation: rotateit 1.5s linear infinite;
\n
}\n.task-view-panel .image-list .header .right .icon .tag {
\n display: flex;
\n align-items: center;
\n justify-content: center;
\n position: absolute;
\n color: black;
\n line-height: 18px;
\n font-size: 12px;
\n right: 0;
\n top: -12px;
\n width: -moz-fit-content;
\n width: fit-content;
\n padding: 0 6px;
\n height: 18px;
\n border-top-left-radius: 9px;
\n border-top-right-radius: 2px;
\n border-bottom-right-radius: 9px;
\n border-bottom-left-radius: 2px;
\n background-image: linear-gradient(to right, #FEDE9D, #81ADFF);
\n
}\n.task-view-panel .image-list .header .right .icon .tag .hs-iconfont-view {
\n margin-right: 2px;
\n
}\n.task-view-panel .image-list .content {
\n display: flex;
\n width: 100%;
\n height: calc(100% - 44px);
\n align-items: center;
\n justify-content: center;
\n overflow: hidden;
\n flex-wrap: wrap;
\n
}\n.task-view-panel .image-list .content .empty-status {
\n display: flex;
\n flex-direction: column;
\n align-items: center;
\n
}\n.task-view-panel .image-list .content .empty-status .img {
\n width: 100px;
\n margin-bottom: 10px;
\n
}\n.task-view-panel .image-list .content .empty-status .tips {
\n margin-bottom: 10px;
\n
}\n.task-view-panel .image-list .content .empty-status .create-image {
\n color: #396EFE;
\n cursor: pointer;
\n
}\n.task-view-panel .image-list .content .empty-status .create-image .arrow {
\n position: relative;
\n border-radius: 9px;
\n background-color: #000;
\n
}\n.task-view-panel .image-list .content .empty-status .create-image .arrow:after {
\n position: absolute;
\n content: '';
\n width: 8px;
\n height: 8px;
\n border-top: 2px solid #396EFE;
\n border-right: 2px solid #396EFE;
\n border-bottom: 2px solid transparent;
\n border-left: 2px solid transparent;
\n transform: rotate(45deg);
\n left: 3px;
\n top: 5px;
\n
}\n.task-view-panel .image-list .content .empty-status .scrollbar-container {
\n display: flex;
\n align-items: center;
\n justify-content: center;
\n flex-wrap: wrap;
\n
}\n.task-view-panel .image-list .content .image-list-scroll {
\n display: flex;
\n align-items: center;
\n flex-wrap: wrap;
\n
}\n.task-view-panel .homestyler-scroll.homestyler-ui-components .homestyler-scroll-y-tip {
\n height: 40px;
\n background: linear-gradient(0deg, #222222, transparent);
\n
}\n.task-view-panel .homestyler-scroll.homestyler-ui-components .homestyler-scroll-y-tip-icon {
\n color: white;
\n font-size: 20px;
\n
}\n.task-view-panel .ps .ps__rail-y:hover {
\n background: unset;
\n
}\n@keyframes rotateit {
\n from {
    \n transform: rotate(0deg);
    \n
}\n to {
\n transform: rotate(360deg);
\n
}\n
}\n", ""])
}
