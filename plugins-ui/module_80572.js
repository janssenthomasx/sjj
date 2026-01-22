/**
 * Module: module_80572
 * Original ID: 80572
 */

(e, t, n) => {

    var i = n(992716);
    (e.exports = n(986380)(!1)).push([e.id, ".beginner-steps-dialog .popupwindows {
            \n border-radius: 12px;
            \n overflow: hidden;
            \n
        }\n.beginner-steps-dialog .popupwindows.md-show {
        \n display: block !important;
        \n z-index: 6000;
        \n overflow: hidden;
        \n
    }\n.beginner-steps-dialog .popupoverlay {
    \n z-index: 4100 !important;
    \n
}\n.beginner-steps-wrapper {
\n position: absolute;
\n top: 50%;
\n left: 50%;
\n transform: translate(-50%, -50%);
\n display: flex;
\n flex-direction: column;
\n width: 900px;
\n height: 560px;
\n background: #fff;
\n
}\n.beginner-steps-header {
\n position: relative;
\n padding: 30px 25px 20px;
\n
}\n.beginner-steps-title {
\n font-family: 'AlibabaPuHuiTi-Bold' !important;
\n font-size: 36px;
\n color: #1C1C1C;
\n
}\n.beginner-steps-desc {
\n font-size: 16px;
\n font-style: italic;
\n color: #9EA3A6;
\n
}\n.beginner-steps-close {
\n position: absolute;
\n top: 30px;
\n right: 24px;
\n
}\n.beginner-steps-content {
\n flex: 1;
\n display: flex;
\n
}\n.beginner-steps-left {
\n width: 233px;
\n border-top-right-radius: 14px;
\n background: rgba(55, 55, 55, 0.04);
\n
}\n.beginner-steps-items {
\n padding-top: 25px;
\n padding-left: 50px;
\n
}\n.beginner-steps-item {
\n position: relative;
\n margin-bottom: 40px;
\n padding: 13px 0 13px 14px;
\n font-family: 'AlibabaPuHuiTi-Bold' !important;
\n font-size: 18px;
\n border-top-left-radius: 100px;
\n border-bottom-left-radius: 100px;
\n color: #9EA3A6;
\n -webkit-user-select: none;
\n -moz-user-select: none;
\n user-select: none;
\n
}\n.beginner-steps-item:first-child {
\n cursor: pointer;
\n
}\n.beginner-steps-item:not(:last-child):before {
\n content: \" \";\n position: absolute;\n top: 39px;\n left: -16px;\n width: 1px;\n height: 100%;\n min-height: 50px;\n background: #DFDFDF;\n transition: background-color 0.3s, opacity 0.3s;\n
}\n.beginner-steps-item.done {
\n cursor: pointer;\n color: #1C1C1C;\n opacity: 0.66;\n
}\n.beginner-steps-item.done.active {
\n opacity: 1;\n
}\n.beginner-steps-item.done:before {
\n opacity: 0.66;\n background: rgba(28, 28, 28, 0.76);
\n
}\n.beginner-steps-item.active {
\n cursor: pointer;
\n background: #fff;
\n color: #1C1C1C;
\n
}\n.beginner-steps-item_dot {
\n position: absolute;
\n top: 14px;
\n left: -24px;
\n width: 17px;
\n height: 17px;
\n opacity: 0.85;
\n background: #E7E7E7;
\n border-radius: 50%;
\n transition: all 0.3s;
\n
}\n.beginner-steps-item_dot::after {
\n content: \" \";
\n display: block;
\n width: 9px;
\n height: 9px;
\n margin-top: 4px;
\n margin-left: 4px;
\n background: #fff;
\n border-radius: 50%;
\n transition: all 0.3s;
\n
}\n.active .beginner-steps-item_dot, \n.done .beginner-steps-item_dot {
\n background-image: radial-gradient(closest-corner, rgba(255, 255, 255, 0) 50%, #C6C6C6 100%);
\n
}\n.active .beginner-steps-item_dot::after {
\n background: #1C1C1C;
\n
}\n.done .beginner-steps-item_dot::after {
\n width: 16px;
\n height: 13px;
\n margin-top: 2px;
\n margin-left: 2px;
\n background: url(" + i(n(216792)) + ") no-repeat center top / 100% 100%;
\n
}\n.beginner-steps-right {
\n flex: 1;
\n display: flex;
\n flex-direction: column;
\n
}\n.beginner-steps-right_top {
\n flex: 1;
\n padding-left: 30px;
\n
}\n.beginner-steps-content_header {
\n display: flex;
\n
}\n.beginner-steps-content_header_img {
\n width: 52px;
\n height: 52px;
\n margin-right: 10px;
\n
}\n.beginner-steps-content_header_title {
\n width: 560px;
\n margin-bottom: 8px;
\n padding-top: 6px;
\n font-family: 'AlibabaPuHuiTi-Bold' !important;
\n font-size: 24px;
\n color: #1C1C1C;
\n
}\n.beginner-steps-content_header_desc {
\n font-family: 'AlibabaPuHuiTi-Bold' !important;
\n font-size: 12px;
\n color: #9EA3A6;
\n
}\n.beginner-steps-content_header_desc p {
\n font-family: 'AlibabaPuHuiTi-Bold' !important;
\n display: inline-block;
\n
}\n.beginner-steps-tooltip.homestyler-ui-components.homestyler-popover-item {
\n width: 220px;
\n z-index: 10000;
\n
}\n.beginner-steps-tooltip.homestyler-ui-components.homestyler-popover-item .homestyler-popover-content {
\n padding: 20px 15px 12px;
\n
}\n.beginner-steps-tooltip_btn {
\n display: inline-block;
\n vertical-align: middle;
\n margin-left: 5px;
\n margin-top: -2px;
\n
}\n.beginner-steps-about_wrapper {
\n padding-top: 40px;
\n padding-left: 26px;
\n
}\n.beginner-steps-about_text {
\n margin-bottom: 20px;
\n font-family: 'AlibabaPuHuiTi-Bold' !important;
\n font-size: 18px;
\n color: #1C1C1C;
\n line-height: 26px;
\n
}\n.beginner-steps-select_wrapper {
\n position: relative;
\n display: inline-block;
\n vertical-align: middle;
\n margin-top: -8px;
\n cursor: pointer;
\n
}\n.beginner-steps-select_content {
\n height: 18px;
\n font-family: 'AlibabaPuHuiTi-Bold' !important;
\n font-style: italic;
\n font-size: 18px;
\n color: #4191FA;
\n
}\n.beginner-steps-select_content.empty {
\n min-width: 300px;
\n border-bottom: 2px solid #5baaff;
\n
}\n.beginner-steps-select_list {
\n position: absolute;
\n top: 18px;
\n left: 0;
\n display: none;
\n min-width: 330px;
\n max-height: 240px;
\n padding: 20px 24px;
\n background: #F9FAFA;
\n border-radius: 12px;
\n overflow-y: scroll;
\n z-index: 999;
\n transition: all 0.3s;
\n
}\n.beginner-steps-select_list.show {
\n display: block;
\n
}\n.beginner-steps-select_tips {
\n margin-bottom: 10px;
\n font-size: 14px;
\n color: #9EA3A6;
\n
}\n.beginner-steps-select_item {
\n position: relative;
\n line-height: 36px;
\n padding-right: 10px;
\n font-size: 16px;
\n color: #333333;
\n white-space: nowrap;
\n cursor: pointer;
\n
}\n.beginner-steps-select_item:hover {
\n color: #4191FA;
\n
}\n.beginner-steps-select_item.selected {
\n color: #4191FA;
\n
}\n.beginner-steps-select_item.selected::after {
\n content: \" \";
\n position: absolute;
\n top: 8px;
\n right: 0;
\n display: block;
\n width: 14px;
\n height: 10px;
\n background: url(" + i(n(983161)) + ') no-repeat left center / 100% 100%;
\n
}\n.beginner-steps-gift_items {
\n margin-top: 32px;
\n margin-left: 32px;
\n
}\n.beginner-steps-gift_item {
\n float: left;
\n position: relative;
\n display: flex;
\n flex-direction: column;
\n justify-content: center;
\n box-sizing: border-box;
\n width: 166px;
\n height: 85px;
\n margin-right: 20px;
\n margin-bottom: 27px;
\n padding: 0 10px;
\n background: #FFF6F6;
\n border-radius: 5px;
\n text-align: center;
\n
}\n.beginner-steps-gift_item-invite_tag {
\n min-width: 58px;
\n height: 18px;
\n background: #1C1C1C;
\n line-height: 10px;
\n border-radius: 100px 100px 100px 3px;
\n position: absolute;
\n right: 0;
\n top: -6px;
\n line-height: 18px;
\n display: none;
\n
}\n.beginner-steps-gift_item-invite_tag_text {
\n background: linear-gradient(-38deg, #61ABFF 0%, #B8A4FF 51%, #FF7266 100%);
\n font-size: 12px;
\n -webkit-background-clip: text;
\n color: transparent;
\n font-style: italic;
\n transform: scale(0.8);
\n display: inline-block;
\n
}\n.beginner-steps-gift_item:before {
\n content: " ";\n position: absolute;\n top: -6px;\n left: 1px;\n display: block;\n width: 164px;\n height: 13px;\n background: url(' + i(n(552030)) + ") no-repeat center / 100% 100%;
\n z-index: -1;
\n
}\n.beginner-steps-gift_item:nth-child(4) {
\n background-color: #F2F5FF;
\n
}\n.beginner-steps-gift_item:nth-child(4) .beginner-steps-gift_item-invite_tag {
\n display: inline-block;
\n
}\n.beginner-steps-gift_item:nth-child(4) .beginner-steps-gift_item-gift_desc {
\n color: #7D53D8;
\n
}\n.beginner-steps-gift_item:nth-child(4):before {
\n background-image: url(" + i(n(149300)) + ");
\n
}\n.beginner-steps-gift_title {
\n font-family: 'AlibabaPuHuiTi-Bold' !important;
\n font-size: 16px;
\n color: #1C1C1C;
\n
}\n.beginner-steps-gift_desc {
\n font-size: 14px;
\n color: #F45153;
\n
}\n.beginner-steps-guide_items {
\n display: flex;
\n margin-top: 50px;
\n margin-left: 25px;
\n
}\n.beginner-steps-guide_item {
\n position: relative;
\n width: 80px;
\n margin-right: 36px;
\n
}\n.beginner-steps-guide_item:not(:last-child)::after {
\n content: \" \";
\n position: absolute;
\n top: 36px;
\n right: -27px;
\n display: block;
\n width: 28px;
\n height: 3px;
\n background: url(" + i(n(82429)) + ") no-repeat center / 100% 100%;
\n
}\n.beginner-steps-guide_img {
\n display: block;
\n width: 70px;
\n height: 70px;
\n margin-bottom: 18px;
\n
}\n.beginner-steps-guide_text {
\n position: relative;
\n padding-left: 10px;
\n font-size: 12px;
\n color: #1C1C1C;
\n
}\n.beginner-steps-guide_num {
\n position: absolute;
\n top: -2px;
\n left: -8px;
\n font-family: 'AlibabaPuHuiTi-Bold' !important;
\n font-size: 24px;
\n color: #58D1DC;
\n
}\n.beginner-steps-tutorial_wrapper {
\n margin-top: 16px;
\n
}\n.beginner-steps-tutorial_img {
\n position: relative;
\n display: inline-block;
\n width: 250px;
\n height: 158px;
\n margin-right: 16px;
\n background: #D8D8D8;
\n border-radius: 8px;
\n overflow: hidden;
\n
}\n.beginner-steps-tutorial_img:hover .beginner-steps-tutorial_mask {
\n opacity: 1;
\n
}\n.beginner-steps-tutorial_img img {
\n display: block;
\n width: 100%;
\n height: 100%;
\n
}\n.beginner-steps-tutorial_mask {
\n position: absolute;
\n top: 0;
\n left: 0;
\n width: 100%;
\n height: 100%;
\n background: rgba(255, 255, 255, 0.5);
\n opacity: 0;
\n transition: all 0.3s;
\n
}\n.beginner-steps-tutorial_check {
\n position: absolute;
\n top: 50%;
\n left: 50%;
\n transform: translate(-50%, -50%);
\n display: block;
\n min-width: 140px;
\n height: 38px;
\n line-height: 38px;
\n background: rgba(15, 15, 15, 0.85);
\n border-radius: 5px;
\n font-size: 16px;
\n color: #FFDC0E;
\n text-align: center;
\n
}\n.beginner-steps-tutorial_check:hover {
\n color: #FFDC0E;
\n
}\n.beginner-steps-tutorial_check .icon-check {
\n display: inline-block;
\n vertical-align: middle;
\n margin-right: 5px;
\n
}\n.beginner-steps-tutorial_desc {
\n padding-top: 14px;
\n padding-bottom: 8px;
\n font-size: 14px;
\n color: #9EA3A6;
\n
}\n.beginner-steps-tutorial_btn {
\n display: inline-block;
\n height: 28px;
\n line-height: 28px;
\n margin-right: 8px;
\n padding: 0 12px;
\n border: 0.75px solid #1C1C1C;
\n border-radius: 4px;
\n font-size: 12px;
\n color: #1C1C1C;
\n
}\n.beginner-steps-tutorial_btn:hover {
\n color: #1C1C1C;
\n
}\n.beginner-steps-tutorial_btn .icon-logo, \n.beginner-steps-tutorial_btn .icon-youtube, \n.beginner-steps-tutorial_btn .icon-arrow {
\n display: inline-block;
\n vertical-align: middle;
\n
}\n.beginner-steps-tutorial_btn .icon-logo, \n.beginner-steps-tutorial_btn .icon-youtube {
\n margin-right: 5px;
\n
}\n.beginner-steps-tutorial_btn .icon-arrow {
\n margin-left: 5px;
\n
}\n.beginner-steps-right_bottom {
\n padding-bottom: 70px;
\n
}\n.beginner-steps-btn {
\n display: block;
\n width: 250px;
\n height: 48px;
\n line-height: 48px;
\n margin: 0 auto;
\n border-radius: 6px;
\n background: #1C1C1C;
\n font-family: 'AlibabaPuHuiTi-Bold' !important;
\n font-size: 16px;
\n color: #fff;
\n text-align: center;
\n -webkit-user-select: none;
\n -moz-user-select: none;
\n user-select: none;
\n
}\n.beginner-steps-btn:hover, \n.beginner-steps-btn:active, \n.beginner-steps-btn:focus {
\n color: #fff;
\n
}\n.beginner-steps-btn.disabled {
\n background: #D5D5D6;
\n cursor: not-allowed;
\n
}\n", ""])
}
