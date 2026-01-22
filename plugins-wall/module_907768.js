/**
 * Module: module_907768
 * Original ID: 907768
 */

(e, t, n) => {

    (e.exports = n(986380)(!1)).push([e.id, ".cardvieweritem {
            \n z-index: 1001;
            \n position: absolute;
            \n border-radius: 4px 4px 4px 4px;
            \n box-shadow: 0px 1px 8px rgba(38, 40, 43, 0.4);
            \n background-color: #fbfbfb;
            \n color: #808080;
            \n border: 1px solid #dddee3;
            \n width: 230px;
            \n
        }\n.cardvieweritem.customearrow.right > .arrow, \n.cardvieweritem.customearrow.left > .arrow {
        \n top: 16px !important;
        \n
    }\n.cardvieweritem .headerwrap {
    \n font-size: 0.875em;
    \n text-indent: 15px;
    \n height: 33px;
    \n line-height: 33px;
    \n border-bottom: 1px solid rgba(221, 219, 219, 0.42);
    \n
}\n.cardvieweritem .viewerbody {
\n position: relative;
\n
}\n.cardvieweritem .viewerbody:after {
\n content: '';
\n width: 100%;
\n height: 100%;
\n position: absolute;
\n left: 0;
\n top: 0;
\n pointer-events: none;
\n background-image: linear-gradient(0deg, #ffffff 0%, rgba(255, 255, 255, 0) 21px);
\n
}\n.cardvieweritem .closecard {
\n position: absolute;
\n right: 10px;
\n top: 7px;
\n color: #808080;
\n cursor: pointer;
\n
}\n.cardvieweritem .actionbuttons {
\n display: block;
\n margin-bottom: 10px;
\n margin-top: 10px;
\n
}\n.cardvieweritem .actionbuttons button {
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
}\n.cardvieweritem .actionbuttons button:hover {
\n background-color: #55acee;
\n
}\n.cardvieweritem .actionbuttons button:active {
\n color: #fff;
\n
}\n.cardvieweritem .actionbuttons a {
\n font-size: 0.75em;
\n color: #909090;
\n cursor: pointer;
\n margin-left: 15px;
\n text-decoration: none;
\n display: inline-block;
\n height: 30px;
\n line-height: 30px;
\n
}\n.cardvieweritem .actionbuttons a:hover {
\n color: #4d9bd6;
\n
}\n.cardvieweritem .containerview {
\n line-height: 1.25em;
\n font-size: 1em;
\n position: relative;
\n overflow: hidden;
\n min-height: 50px;
\n max-height: 250px;
\n padding: 0px;
\n margin-bottom: 10px;
\n
}\n.cardvieweritem .containerview .pitem {
\n transition: all 0.5s ease-out;
\n width: 230px;
\n float: left;
\n display: inline-block;
\n position: relative;
\n left: 0;
\n
}\n.cardvieweritem .containerview .strctn {
\n margin: 10px 15px;
\n font-size: 0.75em;
\n
}\n.cardvieweritem .containerview .imgctn, \n.cardvieweritem .containerview .videoctn {
\n position: relative;
\n
}\n.cardvieweritem .containerview img, \n.cardvieweritem .containerview video {
\n width: 100%;
\n background-color: transparent !important;
\n
}\n.cardvieweritem .containerview .playbutton {
\n display: none;
\n
}\n.cardvieweritem .containerview a.videobtns {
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
}\n.cardvieweritem .containerview a.videobtns:hover {
\n background-color: rgba(77, 155, 214, 0.8);
\n
}\n.cardvieweritem .paginationview {
\n height: 20px;
\n margin: 5px auto;
\n
}\n.cardvieweritem .paginationview ul {
\n display: flex;
\n align-content: center;
\n align-items: center;
\n justify-content: center;
\n
}\n.cardvieweritem .paginationview ul .paginationitem {
\n padding: 0px 10px;
\n float: left;
\n overflow: hidden;
\n cursor: pointer;
\n margin: 0px 2px;
\n
}\n.cardvieweritem .paginationview ul .paginationitem .dotbutton {
\n width: 8px;
\n height: 8px;
\n background-color: #808080;
\n border-radius: 10px;
\n display: inline-block;
\n
}\n.cardvieweritem .paginationview ul .paginationitem.actived .dotbutton {
\n background-color: transparent;
\n border: 2px solid #3085c4;
\n
}\n.cardvieweritem .paginationview ul .paginationitem:hover .dotbutton {
\n background-color: #3085c4;
\n
}\n.cardvieweritem .paginationview ul .arrowbtn {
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
}\n.cardvieweritem .paginationview ul .arrowbtn.prev-page {
\n left: 0px;
\n
}\n.cardvieweritem .paginationview ul .arrowbtn.next-page {
\n right: 0px;
\n transform: rotate(180deg);
\n
}\n.cardvieweritem .paginationview ul .arrowbtn:hover {
\n background-color: rgba(77, 155, 214, 0.8);
\n
}\n.cardvieweritem .paginationview ul .arrowbtn svg {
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
