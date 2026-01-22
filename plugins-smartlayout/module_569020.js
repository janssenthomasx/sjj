/**
 * Module: module_569020
 * Original ID: 569020
 */

(e, t, n) => {

    var o = n(992716);
    (e.exports = n(986380)(!1)).push([e.id, ".left_panel {
            \n position: relative;
            \n height: 100%;
            \n width: 100%;
            \n z-index: 1;
            \n padding-bottom: 10px;
            \n background-image: url(" + o(n(1701)) + ');
            \n background-size: 280px 248px;
            \n background-repeat: no-repeat;
            \n font-size: 12px;
            \n
        }\n.left_panel .icon {
        \n width: 100%;
        \n height: 44px;
        \n padding: 0 18px;
        \n
    }\n.left_panel .icon img {
    \n height: 44px;
    \n
}\n.left_panel .content {
\n height: calc(100% - 52px);
\n overflow: auto;
\n overflow-x: hidden;
\n /*定义滑块 内阴影+圆角*/\n
}\n.left_panel .content::-webkit-scrollbar {
\n width: 5px;
\n height: 6px;
\n
}\n.left_panel .content::-webkit-scrollbar-thumb {
\n border-radius: 10px;
\n background-color: rgba(255, 255, 255, 0.3);
\n
}\n.left_panel .content .content_item {
\n width: 100%;
\n margin: 8px 0 18px 0;
\n padding-left: 18px;
\n
}\n.left_panel .content .content_item .title {
\n height: 40px;
\n font-size: 14px;
\n line-height: 40px;
\n display: flex;
\n justify-content: space-between;
\n align-items: center;
\n padding-right: 18px;
\n font-weight: bold;
\n margin-bottom: 5px;
\n
}\n.left_panel .content .content_item .detail {
\n display: flex;
\n align-items: center;
\n flex-wrap: wrap;
\n width: 100%;
\n
}\n.left_panel .content .content_item .detail .label_item {
\n width: 54px;
\n height: 24px;
\n text-align: center;
\n font-size: 12px;
\n line-height: 24px;
\n background: rgba(255, 255, 255, 0.14);
\n cursor: pointer;
\n border-radius: 4px;
\n margin-bottom: 10px;
\n margin-right: 10px;
\n
}\n.left_panel .content .content_item .detail .label_item:hover {
\n background: #396EFE;
\n
}\n.left_panel .content .content_item .detail .label_item_selected {
\n background: #396EFE;
\n
}\n.left_panel .content .content_item .detail .label_item_disable {
\n opacity: 0.25;
\n pointer-events: none;
\n
}\n.left_panel .content .content_item .detail .label_item_disable:hover {
\n background: rgba(255, 255, 255, 0.14);
\n
}\n.left_panel .content .content_item .detail .credits_item {
\n width: 100%;
\n margin-right: 20px;
\n padding: 0 16px;
\n height: 40px;
\n background: rgba(0, 0, 0, 0.2);
\n border: 1px solid rgba(255, 255, 255, 0.14);
\n border-radius: 4px;
\n display: flex;
\n align-items: center;
\n justify-content: space-between;
\n color: white;
\n
}\n.left_panel .content .content_item .detail .credits_item.cursor_on_hover:hover {
\n border-color: rgba(255, 255, 255, 0.33);
\n background-color: rgba(45, 45, 45, 0.2);
\n cursor: pointer;
\n
}\n.left_panel .content .content_item .detail .credits_item .text {
\n font-size: 12px;
\n opacity: 0.86;
\n
}\n.left_panel .content .content_item .detail .proportion_item {
\n width: 75px;
\n margin-bottom: 10px;
\n margin-right: 10px;
\n
}\n.left_panel .content .content_item .detail .resolution_item {
\n display: flex;
\n align-items: center;
\n justify-content: space-between;
\n width: 100%;
\n margin-bottom: 10px;
\n
}\n.left_panel .content .content_item .detail .resolution_item .left_area {
\n width: 180px;
\n height: 24px;
\n display: flex;
\n align-items: center;
\n justify-content: space-between;
\n background: rgba(255, 255, 255, 0.14);
\n cursor: pointer;
\n border-radius: 4px;
\n padding: 0 8px;
\n
}\n.left_panel .content .content_item .detail .resolution_item .left_area .area_title {
\n display: flex;
\n
}\n.left_panel .content .content_item .detail .resolution_item .left_area .area_title .benefit_img {
\n width: 50px;
\n height: 12px;
\n margin-left: 4px;
\n
}\n.left_panel .content .content_item .detail .resolution_item .left_area .area_title .free {
\n width: auto;
\n
}\n.left_panel .content .content_item .detail .resolution_item .left_area:hover {
\n background: #396EFE;
\n
}\n.left_panel .content .content_item .detail .resolution_item .right_area {
\n margin-right: 18px;
\n
}\n.left_panel .content .content_item .detail .resolution_item .count_red {
\n color: red;
\n
}\n.left_panel .content .content_item .detail .resolution_item_forbid span {
\n opacity: 0.3;\n
}\n.left_panel .content .content_item .detail .resolution_item_selected .left_area {
\n background: #396EFE;\n
}\n.left_panel .content .content_item .detail .image_count {
\n position: relative;\n
}\n.left_panel .content .content_item .detail .image_count .image_count_item_selected {
\n background: #396EFE;\n
}\n.left_panel .content .content_item .detail .image_count .benefit_img {
\n position: absolute;\n top: 0;\n right: 10px;\n width: 16px;\n height: 10px;\n
}\n.left_panel .content .resolution .title {
\n margin-bottom: 0;\n
}\n.left_panel .content .resolution .more_credits {
\n max-width: 92px;\n max-height: 16px;\n cursor: pointer;\n
}\n.left_panel .content .image_reference_strength .title {
\n justify-content: flex-start;\n
}\n.left_panel .content .image_reference_strength .title .hs-iconfont-view {
\n margin-left: 6px;\n
}\n.left_panel .content .image_reference_strength .slider-outer {
\n width: 244px;\n
}\n.left_panel .content .image_reference_strength .slider-outer .ant-slider {
\n width: 100%;\n
}\n.left_panel .content .image_reference_strength .slider-outer .ant-slider .ant-slider-track {
\n background-color: #396EFE;\n border-radius: 1.5px;\n z-index: 1;\n
}\n.left_panel .content .image_reference_strength .slider-outer .ant-slider .ant-slider-step {
\n background: #6B6C6D;\n border-radius: 1.5px;\n
}\n.left_panel .content .image_reference_strength .slider-outer .ant-slider .ant-slider-step .ant-slider-dot {
\n border: none;\n background-color: #6B6C6D;\n
}\n.left_panel .content .image_reference_strength .slider-outer .ant-slider .ant-slider-step .ant-slider-dot.ant-slider-dot-active {
\n background-color: #396EFE;\n
}\n.left_panel .content .image_reference_strength .slider-outer .ant-slider .ant-slider-handle {
\n background: #000;\n box-shadow: none;\n border: 2px solid #396EFE;\n z-index: 2;\n
}\n.left_panel .content .image_reference_strength .slider-outer .ant-slider .ant-slider-handle::before {
\n content: "";\n display: block;\n position: absolute;\n top: -4px;\n bottom: -4px;\n left: -4px;\n right: -4px;\n z-index: -1;\n pointer-events: none;\n border: 2px solid #000;\n border-radius: 50%;\n
}\n.left_panel .content .image_reference_strength .slider-outer .ant-slider .ant-slider-mark {
\n font-size: 12px;\n
}\n.left_panel .content .styler .image_item {
\n display: flex;\n flex-direction: column;\n align-items: center;\n justify-content: space-between;\n border: 1px solid transparent;\n width: 117px;\n border-radius: 8px;\n margin-bottom: 10px;\n margin-right: 10px;\n cursor: pointer;\n position: relative;\n
}\n.left_panel .content .styler .image_item .tag_type {
\n position: absolute;\n top: 0;\n left: 0;\n width: 37px;\n height: 16px;\n background-color: #EB5D46;\n font-size: 12px;\n border-radius: 8px 2px 8px 2px;\n text-align: center;\n line-height: 16px;\n
}\n.left_panel .content .styler .image_item img {
\n width: 117px;\n height: 75px;\n -o-object-fit: fill;\n object-fit: fill;\n -webkit-user-drag: none;\n border-radius: 8px;\n
}\n.left_panel .content .styler .image_item .image_name {
\n overflow: hidden;\n display: -webkit-box;\n -webkit-line-clamp: 1;\n -webkit-box-orient: vertical;\n word-break: break-all;\n width: 100%;\n margin-top: 6px;\n margin-left: 4px;\n margin-bottom: 6px;\n font-size: 12px;\n
}\n.left_panel .content .styler .image_item:hover {
\n background: #396efe;\n border: 1px solid #396efe;\n
}\n.left_panel .content .styler .image_item_selected {
\n background: #396efe;\n border: 1px solid #396efe;\n
}\n.left_panel .content .styler .image_item_disable {
\n pointer-events: none;\n opacity: 0.25;\n
}\n.spark-pic-popover-overwrap-dark .ant-popover-content .ant-popover-arrow {
\n border-color: rgba(52, 52, 52);
\n
}\n.spark-pic-popover-overwrap-dark .ant-popover-content .ant-popover-arrow .ant-popover-arrow-content {
\n background: rgba(52, 52, 52);
\n
}\n.spark-pic-popover-overwrap-dark .ant-popover-inner {
\n background: rgba(52, 52, 52);
\n border-radius: 8px;
\n
}\n.spark-pic-popover-overwrap-dark .ant-popover-inner .ant-popover-inner-content {
\n border-radius: 8px;
\n color: white;
\n
}\n.spark-pic-popover-overwrap-dark .ant-popover-inner .ant-popover-inner-content .popover_content {
\n max-width: 178px;
\n
}\n.model_container {
\n background-color: #343538;
\n border-radius: 10px;
\n
}\n.model_container .ant-modal-content {
\n background-color: #343538;
\n border-radius: 10px;
\n
}\n.model_container .ant-modal-content .ant-modal-close .ant-modal-close-x {
\n color: #fff;
\n
}\n.model_container .ant-modal-content .ant-modal-body {
\n background-color: #343538;
\n border-radius: 10px;
\n
}\n.model_container .ant-modal-content .ant-modal-confirm-title {
\n color: #fff;
\n
}\n.model_container .ant-modal-content .ant-modal-confirm-content {
\n color: #fff;
\n
}\n.model_container .ant-modal-content .ant-modal-confirm-btns {
\n display: flex;
\n justify-content: flex-end;
\n
}\n.model_container .ant-modal-content .ant-modal-confirm-btns .ant-btn {
\n min-width: 80px;
\n height: 32px;
\n border-radius: 18px;
\n background: rgba(255, 255, 255, 0.1);
\n color: white;
\n font-size: 13px;
\n font-weight: bold;
\n cursor: pointer;
\n border: none;
\n
}\n.model_container .ant-modal-content .ant-modal-confirm-btns .ant-btn.ant-btn-primary {
\n color: white;
\n background: #396efe;
\n margin-left: 18px;
\n
}\n', ""])
}
