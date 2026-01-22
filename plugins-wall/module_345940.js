/**
 * Module: module_345940
 * Original ID: 345940
 */

(e, t, n) => {

    (e.exports = n(986380)(!1)).push([e.id, ".cardviewer {
            \n z-index: 1001;
            \n position: absolute;
            \n border-radius: 8px 8px 8px 8px;
            \n box-shadow: 0px 2px 4px 0px rgba(25, 25, 30, 0.15);
            \n background-color: #FFFFFF;
            \n color: #484848;
            \n width: 240px;
            \n
        }\n.cardviewer.customearrow.right > .arrow, \n.cardviewer.customearrow.left > .arrow {
        \n top: 16px !important;
        \n
    }\n.cardviewer .viewerheader .headerwrap {
    \n height: 20px;
    \n padding: 10px;
    \n display: flex;
    \n justify-content: space-between;
    \n
}\n.cardviewer .viewerheader .headerwrap .titlewrap {
\n font-size: 14px;
\n line-height: 20px;
\n color: #484848;
\n font-family: 'PingFangSC-Medium';
\n
}\n.cardviewer .viewerheader .headerwrap .closecard {
\n color: #808080;
\n cursor: pointer;
\n padding-top: 3px;
\n
}\n.cardviewer .viewerheader .headerwrap .closecard img {
\n width: 16px;
\n height: 16px;
\n
}\n.cardviewer .viewerheader .headerwrap .closecard .hover-img {
\n display: none;
\n
}\n.cardviewer .viewerbody {
\n position: relative;
\n
}\n.cardviewer .actionbuttons {
\n display: block;
\n margin-bottom: 10px;
\n margin-top: 10px;
\n
}\n.cardviewer .actionbuttons button {
\n height: 28px;
\n font-size: 0.75em;
\n color: #fff;
\n overflow: hidden;
\n text-overflow: ellipsis;
\n white-space: nowrap;
\n width: 78px;
\n border-radius: 2px 2px 2px 2px;
\n background-color: #4d9bd6;
\n border: 1px solid #3085c4;
\n float: right;
\n margin-right: 15px;
\n margin-bottom: 10px;
\n
}\n.cardviewer .actionbuttons button:hover {
\n background-color: #55acee;
\n
}\n.cardviewer .actionbuttons button:active {
\n color: #fff;
\n
}\n.cardviewer .actionbuttons a {
\n font-size: 0.75em;
\n color: #909090;
\n cursor: pointer;
\n margin-left: 15px;
\n text-decoration: none;
\n display: inline-block;
\n height: 30px;
\n line-height: 30px;
\n
}\n.cardviewer .actionbuttons a:hover {
\n color: #4d9bd6;
\n
}\n.cardviewer .containerview {
\n line-height: 1.25em;
\n font-size: 1em;
\n position: relative;
\n overflow: hidden;
\n min-height: 50px;
\n max-height: 250px;
\n padding: 0px;
\n
}\n.cardviewer .containerview .pitem {
\n transition: all 0.5s ease-out;
\n width: 240px;
\n float: left;
\n display: inline-block;
\n position: relative;
\n left: 0;
\n
}\n.cardviewer .containerview .strctn {
\n margin: 8px 10px;
\n font-size: 12px;
\n font-family: 'PingFang-SC-Regular';
\n
}\n.cardviewer .containerview .imgctn, \n.cardviewer .containerview .videoctn {
\n position: relative;
\n padding: 0px 10px;
\n
}\n.cardviewer .containerview img, \n.cardviewer .containerview video {
\n width: 100%;
\n height: 130px;
\n background-color: transparent !important;
\n
}\n.cardviewer .containerview .playbutton {
\n display: none;
\n
}\n.cardviewer .containerview a.videobtns {
\n position: absolute;
\n top: 50%;
\n width: 40px;
\n height: 40px;
\n left: 50%;
\n margin-left: -20px;
\n margin-top: -20px;
\n background-color: rgba(52, 58, 64, 0.6);
\n border: 1px solid rgba(255, 255, 255, 0.6);
\n border-radius: 100% 100% 100% 100%;
\n cursor: pointer;
\n
}\n.cardviewer .containerview a.videobtns:hover {
\n background-color: rgba(77, 155, 214, 0.8);
\n
}\n.cardviewer .paginationview {
\n height: 20px;
\n margin: 5px auto;
\n
}\n.cardviewer .paginationview ul {
\n display: flex;
\n align-content: center;
\n align-items: center;
\n justify-content: center;
\n
}\n.cardviewer .paginationview ul .paginationitem {
\n padding: 0px 10px;
\n float: left;
\n overflow: hidden;
\n cursor: pointer;
\n margin: 0px 2px;
\n
}\n.cardviewer .paginationview ul .paginationitem .dotbutton {
\n width: 8px;
\n height: 8px;
\n background-color: #808080;
\n border-radius: 10px;
\n display: inline-block;
\n
}\n.cardviewer .paginationview ul .paginationitem.actived .dotbutton {
\n background-color: transparent;
\n border: 2px solid #3085c4;
\n
}\n.cardviewer .paginationview ul .paginationitem:hover .dotbutton {
\n background-color: #3085c4;
\n
}\n.cardviewer .paginationview ul .arrowbtn {
\n cursor: pointer;
\n position: absolute;
\n top: 45%;
\n width: 15px;
\n height: 20px;
\n background-color: rgba(114, 114, 114, 0.8);
\n color: #fff;
\n line-height: 20px;
\n text-align: center;
\n margin-top: -7px;
\n
}\n.cardviewer .paginationview ul .arrowbtn.prev-page {
\n left: 0px;
\n
}\n.cardviewer .paginationview ul .arrowbtn.next-page {
\n right: 0px;
\n transform: rotate(180deg);
\n
}\n.cardviewer .paginationview ul .arrowbtn:hover {
\n background-color: rgba(77, 155, 214, 0.8);
\n
}\n.cardviewer .paginationview ul .arrowbtn svg {
\n position: relative;
\n top: 50%;
\n transform: translateY(-50%);
\n
}\n.fixedheight .containerview {
\n max-height: 260px;
\n height: 260px;
\n
}\n.highlighticon svg path {
\n fill: #4d9bd6 !important;
\n
}\n.highlightcontainer {
\n box-sizing: border-box;
\n -moz-box-sizing: border-box;
\n -webkit-box-sizing: border-box;
\n background-color: rgba(85, 172, 238, 0.149) !important;
\n border: 1px solid #03a9f4 !important;
\n border-radius: 2px 2px 2px 2px;
\n
}\n", ""])
}
