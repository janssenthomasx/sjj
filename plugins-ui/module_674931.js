/**
 * Module: module_674931
 * Original ID: 674931
 */

(e, t, n) => {

    (e.exports = n(986380)(!1)).push([e.id, ".feedback-list-row .feedback-list-row-container {
            \n display: flex;
            \n padding: 22px 20px;
            \n
        }\n.feedback-list-row-item {
        \n font-size: 12px;
        \n color: #33353b;
        \n flex-grow: 1;
        \n flex-shrink: 1;
        \n overflow: hidden;
        \n white-space: nowrap;
        \n text-overflow: ellipsis;
        \n
    }\n.feedback-list-row-item + .feedback-list-row-item {
    \n margin-left: 5%;
    \n
}\n.feedback-list-row-item .feedback-list-row-show-reply {
\n cursor: pointer;
\n color: #396efe;
\n font-size: 12px;
\n position: relative;
\n
}\n.feedback-list-row-item .feedback-list-row-show-reply-dot {
\n display: inline-block;
\n position: absolute;
\n top: -2px;
\n right: -7px;
\n border-radius: 50%;
\n border: none;
\n background-color: #eb5d46;
\n width: 6px;
\n height: 6px;
\n
}\n.feedback-list-row .feedback-list-extended-row {
\n padding: 0 20px;
\n display: flex;
\n opacity: 0;
\n width: 100%;
\n max-height: 0;
\n transition: all 0.3s ease-out;
\n
}\n.feedback-list-row .feedback-list-extended-row-content {
\n position: relative;
\n background: rgba(242, 242, 242, 0.66);
\n width: 100%;
\n padding: 22px 0;
\n display: flex;
\n align-items: center;
\n border-radius: 8px;
\n
}\n.feedback-list-row .feedback-list-extended-row-content::before {
\n content: '';\n position: absolute;\n left: 40px;\n top: -16px;\n width: 16px;\n height: 16px;\n background: inherit;\n clip-path: polygon(8px 8px, 16px 16px, 0 16px);
\n
}\n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-reply-container, \n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-desc-container {
\n height: 100%;
\n width: 50%;
\n max-width: 50%;
\n flex: 1;
\n overflow: hidden;
\n position: relative;
\n
}\n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-desc-container {
\n padding: 0 40px;
\n
}\n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-reply-list {
\n display: flex;
\n transition: transform 0.3s;\n min-height: 10px;\n
}\n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-reply-list .feedback-list-row-reply-item {
\n flex: 1;\n
}\n.feedback-list-row .feedback-list-extended-row-content .ant-carousel {
\n padding: 0 40px;\n
}\n.feedback-list-row .feedback-list-extended-row-content .ant-carousel .slick-slider {
\n padding-bottom: 8px;\n
}\n.feedback-list-row .feedback-list-extended-row-content .ant-carousel .slick-dots.feedback-reply-list-dots {
\n display: none !important;\n bottom: 0;\n
}\n.feedback-list-row .feedback-list-extended-row-content .ant-carousel .slick-dots.feedback-reply-list-dots > li {
\n background: rgba(28, 28, 28, 0.2);
\n width: 6px;
\n height: 6px;
\n border-radius: 3px;
\n margin: 0 4px;
\n
}\n.feedback-list-row .feedback-list-extended-row-content .ant-carousel .slick-dots.feedback-reply-list-dots > li > button {
\n background: transparent;
\n
}\n.feedback-list-row .feedback-list-extended-row-content .ant-carousel .slick-dots.feedback-reply-list-dots > li.slick-active {
\n width: 12px;
\n background: #1c1c1c;
\n
}\n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-reply-btn {
\n position: absolute;
\n top: 50%;
\n width: 24px;
\n height: 24px;
\n border-radius: 50%;
\n display: table;
\n text-align: center;
\n background: rgba(0, 0, 0, 0.06);
\n opacity: 0;
\n transition: opacity 0.3s;
\n
}\n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-reply-btn .anticon {
\n display: table-cell;
\n vertical-align: middle;
\n font-size: 12px;
\n color: #1c1c1c;
\n
}\n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-reply-btn:hover {
\n cursor: pointer;
\n background: #1c1c1c;
\n
}\n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-reply-btn:hover .anticon {
\n color: #fff;
\n
}\n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-reply-btn--disabled {
\n background: rgba(0, 0, 0, 0.06) !important;
\n
}\n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-reply-btn--disabled .anticon {
\n cursor: not-allowed;
\n color: rgba(28, 28, 28, 0.4) !important;
\n
}\n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-reply-prev {
\n left: 20px;
\n transform: translate(-50%, -50%);
\n
}\n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-reply-next {
\n right: 20px;
\n transform: translate(50%, -50%);
\n
}\n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-reply-container:hover .feedback-list-row-reply-prev, \n.feedback-list-row .feedback-list-extended-row-content .feedback-list-row-reply-container:hover .feedback-list-row-reply-next {
\n opacity: 1;
\n
}\n.feedback-list-row.feedback-list-row-extended .feedback-list-extended-row {
\n height: auto;
\n opacity: 1;
\n max-height: 400px;
\n
}\n.feedback-list-row.feedback-black .feedback-list-row-item {
\n color: rgba(255, 255, 255, 0.86);
\n
}\n.feedback-list-row.feedback-black .feedback-list-extended-row-content {
\n background: rgba(255, 255, 255, 0.08);
\n
}\n.homestyler-ui-components.homestyler-modal-container .feedback-carousel-modal.homestyler-modal .carousel-wrap .carousel-imgs-slider .carousel-imgs-list {
\n height: 442px;
\n width: 100%;
\n
}\n.homestyler-ui-components.homestyler-modal-container .feedback-carousel-modal.homestyler-modal .carousel-wrap .carousel-imgs-slider {
\n align-items: center;
\n position: relative;
\n
}\n.homestyler-ui-components.homestyler-modal-container .feedback-carousel-modal.homestyler-modal .carousel-wrap .carousel-imgs-slider .carousel-prev {
\n position: absolute;
\n top: 50%;
\n transform: translateY(-50%);
\n left: 20px;
\n
}\n.homestyler-ui-components.homestyler-modal-container .feedback-carousel-modal.homestyler-modal .carousel-wrap .carousel-imgs-slider .carousel-next {
\n position: absolute;
\n top: 50%;
\n transform: translateY(-50%);
\n right: 20px;
\n
}\n.homestyler-ui-components.homestyler-modal-container .feedback-carousel-modal.homestyler-modal .homestyler-modal-content-wrapper .homestyler-modal-outer {
\n width: 900px;
\n padding: 0;
\n
}\n.homestyler-ui-components.homestyler-modal-container .feedback-carousel-modal.homestyler-modal .homestyler-modal-content-wrapper .homestyler-modal-outer .homestyler-modal-top-element-container {
\n padding: 0 40px;
\n
}\n.homestyler-ui-components.homestyler-modal-container .feedback-carousel-modal.homestyler-modal .homestyler-modal-content-wrapper .homestyler-modal-outer .homestyler-modal-content .feedback-carousel-wrapper {
\n padding: 0 20px;
\n
}\n.homestyler-ui-components.homestyler-modal-container .feedback-carousel-modal.homestyler-modal .homestyler-modal-content-wrapper .homestyler-modal-content-wrapper-content {
\n padding-bottom: 20px;
\n
}\n", ""])
}
