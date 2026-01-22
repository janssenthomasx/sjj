/**
 * Module: module_793505
 * Original ID: 793505
 */

(e, t, n) => {

    (e.exports = n(986380)(!1)).push([e.id, "ul li {
            \n list-style: none;
            \n
        }\n.favGroup_panel_mask {
        \n width: 100%;
        \n height: 100%;
        \n position: absolute;
        \n z-index: 200;
        \n top: 0;
        \n left: 0;
        \n text-align: 2px;
        \n /*triangle implement*/\n
    }\n.favGroup_panel_mask .favGroup_panel {
    \n width: 400px;
    \n transform: translate(-50%, -50%);
    \n background-color: white;
    \n border-radius: 4px;
    \n position: absolute;
    \n top: 45%;
    \n left: 50%;
    \n color: #343a40;
    \n list-style: none;
    \n font-size: 12px;
    \n font-weight: 300;
    \n border: 1px solid #4d9bd6;
    \n
}\n.favGroup_panel_mask .favGroup_panel .scroll_wrapper {
\n width: 100%;
\n max-height: 85px;
\n margin-top: 5px;
\n
}\n.favGroup_panel_mask .favGroup_panel .scroll_wrapper .scrollbar-container {
\n position: relative;
\n max-height: 84px;
\n
}\n.favGroup_panel_mask .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup {
\n width: 100%;
\n padding-bottom: 5px;
\n
}\n.favGroup_panel_mask .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup li {
\n clear: both;
\n line-height: 21.5px;
\n text-align: 2px;
\n height: 21.5px;
\n display: block;
\n padding-left: 8px;
\n padding-right: 10px;
\n font-size: 12px;
\n position: relative;
\n
}\n.favGroup_panel_mask .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup li .radio_input {
\n width: 12px;
\n height: 12px;
\n border-radius: 12px;
\n border: 1px solid #a9a7a5;
\n box-sizing: border-box;
\n display: inline-block;
\n top: 6px;
\n position: absolute;
\n cursor: pointer;
\n
}\n.favGroup_panel_mask .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup li .radio_input .radio_input_inner {
\n width: 4px;
\n height: 4px;
\n border-radius: 4px;
\n opacity: 0;
\n display: inline-block;
\n
}\n.favGroup_panel_mask .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup li .radio_input:after {
\n width: 4px;
\n height: 4px;
\n border-radius: 4px;
\n background-color: #FAFAFA;
\n content: \"\";
\n position: absolute;
\n top: 50%;
\n left: 50%;
\n transform: translate(-50%, -50%) scale(1);
\n transition: transform 0.15s cubic-bezier(0.71, -0.46, 0.88, 0.6);
\n
}\n.favGroup_panel_mask .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup li .radio_input_checked {
\n border-color: #499ef7;
\n background: #499ef7;
\n
}\n.favGroup_panel_mask .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup li .text {
\n position: absolute;
\n left: 23px;
\n border: none;
\n flex-basis: auto;
\n flex-shrink: 1;
\n white-space: nowrap;
\n text-overflow: ellipsis;
\n overflow: hidden;
\n outline: none;
\n width: 80%;
\n
}\n.favGroup_panel_mask .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup li .textInput {
\n display: none;
\n
}\n.favGroup_panel_mask .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup li:hover {
\n background: rgba(185, 200, 212, 0.2);
\n
}\n.favGroup_panel_mask .favGroup_panel .add_group {
\n padding-left: 8px;
\n padding-right: 6px;
\n padding-bottom: 6px;
\n position: relative;
\n
}\n.favGroup_panel_mask .favGroup_panel .add_group .add_group_img {
\n display: inline-block;
\n position: absolute;
\n width: 10px;
\n height: 10px;
\n cursor: pointer;
\n left: 110px;
\n top: 5px;
\n
}\n.favGroup_panel_mask .favGroup_panel .add_group .add_group_text {
\n border-radius: 2px;
\n border: 0.5px solid #d1d1d1;
\n max-width: 115px;
\n text-indent: 2px;
\n height: 18px;
\n
}\n.favGroup_panel_mask .favGroup_panel .add_group .add_group_text:focus {
\n border: 0.5px solid #4d9bd6;
\n
}\n.favGroup_panel_mask .favGroup_panel .add_group .redBorder {
\n border: 0.5px solid red;
\n
}\n.favGroup_panel_mask .favGroup_panel .add_group .redBorder:focus {
\n border: 0.5px solid red;
\n
}\n.favGroup_panel_mask .hoverPanel:before {
\n content: '';\n position: absolute;\n top: -5px;\n left: 13px;\n width: 0;\n height: 0;\n border-right: 5px solid transparent;\n border-bottom: 5px solid #4d9bd6;\n border-left: 5px solid transparent;\n
}\n.favGroup_panel_mask .hoverPanel:after {
\n content: '';\n position: absolute;\n top: -4.3px;\n left: 13px;\n width: 0;\n height: 0;\n border-bottom: 4px solid #f7f7f7;\n border-right: 4px solid transparent;\n border-left: 4px solid transparent;\n
}\n.favGroup_panel_mask.rightfavorite .hoverPanel:before {
\n left: 110px;\n
}\n.favGroup_panel_mask.rightfavorite .hoverPanel:after {
\n left: 110px;\n
}\n/*pupop implement*/\n.popupPanel {
\n background: rgba(0, 0, 0, 0.3);
\n
}\n.popupPanel .favGroup_panel {
\n border: 1px solid #AEAEAE;
\n width: 178px;
\n max-height: 240px;
\n
}\n.popupPanel .favGroup_panel .scroll_wrapper {
\n max-height: 172px;
\n min-height: 112px;
\n height: auto;
\n
}\n.popupPanel .favGroup_panel .scroll_wrapper .scrollbar-container {
\n max-height: 171px;
\n min-height: 111px;
\n
}\n.popupPanel .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup li {
\n height: 21.5px;
\n line-height: 21.5px;
\n padding-left: 10px;
\n
}\n.popupPanel .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup li .text {
\n left: 26px;
\n
}\n.popupPanel .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup li .radio_input {
\n top: 4px;
\n
}\n.popupPanel .favGroup_panel .add_group {
\n padding-left: 10px;
\n padding-top: 5px;
\n padding-bottom: 10px;
\n
}\n.popupPanel .favGroup_panel .add_group .add_group_text {
\n width: 97%;
\n max-width: 97%;
\n height: 18px;
\n
}\n.popupPanel .favGroup_panel .add_group .add_group_text:focus {
\n border: 0.5px solid #4d9bd6;
\n
}\n.popupPanel .favGroup_panel .add_group .add_group_img {
\n left: 150px;
\n top: 10px;
\n
}\n.popupPanel .favGroup_panel .add_group .redBorder {
\n border: 0.5px solid red;
\n
}\n.popupPanel .favGroup_panel .add_group .redBorder:focus {
\n border: 0.5px solid red;
\n
}\n.popupPanel .favGroup_panel .header {
\n overflow: hidden;
\n background-color: #fff;
\n border-top-right-radius: 2px;
\n border-top-left-radius: 2px;
\n border-bottom: 1px solid #d1d1d1;
\n font-size: 14px;
\n height: 28px;
\n line-height: 28px;
\n text-align: center;
\n position: relative;
\n
}\n.popupPanel .favGroup_panel .header label {
\n color: #333;
\n display: block;
\n font-weight: 400;
\n text-align: center;
\n padding: 0;
\n font-weight: normal;
\n display: inline-block;
\n
}\n.popupPanel .favGroup_panel .header .closeBtn {
\n float: right;
\n position: relative;
\n right: 8px;
\n top: -1px;
\n cursor: pointer;
\n
}\n.popupPanel .favGroup_panel .header .closeBtn img {
\n width: 10px;
\n height: 10px;
\n
}\n#favGroup_panel_collection {
\n background: rgba(0, 0, 0, 0.3);
\n
}\n#favGroup_panel_collection .favGroup_panel {
\n border: 1px solid #AEAEAE;
\n width: 178px;
\n max-height: 240px;
\n
}\n#favGroup_panel_collection .favGroup_panel .scroll_wrapper {
\n max-height: 172px;
\n min-height: 112px;
\n height: auto;
\n
}\n#favGroup_panel_collection .favGroup_panel .scroll_wrapper .scrollbar-container {
\n max-height: 171px;
\n min-height: 111px;
\n
}\n#favGroup_panel_collection .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup li {
\n height: 21.5px;
\n line-height: 21.5px;
\n padding-left: 10px;
\n
}\n#favGroup_panel_collection .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup li .text {
\n left: 26px;
\n
}\n#favGroup_panel_collection .favGroup_panel .scroll_wrapper .scrollbar-container .allGroup li .radio_input {
\n top: 4px;
\n
}\n#favGroup_panel_collection .favGroup_panel .add_group {
\n padding-left: 10px;
\n padding-top: 5px;
\n padding-bottom: 10px;
\n
}\n#favGroup_panel_collection .favGroup_panel .add_group .add_group_text {
\n width: 97%;
\n max-width: 97%;
\n height: 18px;
\n
}\n#favGroup_panel_collection .favGroup_panel .add_group .add_group_text:focus {
\n border: 0.5px solid #4d9bd6;
\n
}\n#favGroup_panel_collection .favGroup_panel .add_group .add_group_img {
\n left: 150px;
\n top: 10px;
\n
}\n#favGroup_panel_collection .favGroup_panel .add_group .redBorder {
\n border: 0.5px solid red;
\n
}\n#favGroup_panel_collection .favGroup_panel .add_group .redBorder:focus {
\n border: 0.5px solid red;
\n
}\n#favGroup_panel_collection .favGroup_panel .header {
\n overflow: hidden;
\n background-color: #fff;
\n border-top-right-radius: 2px;
\n border-top-left-radius: 2px;
\n border-bottom: 1px solid #d1d1d1;
\n font-size: 14px;
\n height: 28px;
\n line-height: 28px;
\n text-align: center;
\n position: relative;
\n
}\n#favGroup_panel_collection .favGroup_panel .header label {
\n color: #333;
\n display: block;
\n font-weight: 400;
\n text-align: center;
\n padding: 0;
\n font-weight: normal;
\n display: inline-block;
\n
}\n#favGroup_panel_collection .favGroup_panel .header .closeBtn {
\n float: right;
\n position: relative;
\n right: 8px;
\n top: -1px;
\n cursor: pointer;
\n
}\n#favGroup_panel_collection .favGroup_panel .header .closeBtn img {
\n width: 10px;
\n height: 10px;
\n
}\n", ""])
}
