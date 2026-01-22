/**
 * Module: module_28500
 * Original ID: 28500
 */

(e, t, n) => {

    (e.exports = n(986380)(!1)).push([e.id, "#welcomediv {
            \n position: absolute;
            \n top: 0;
            \n left: 0;
            \n width: 100%;
            \n height: 100%;
            \n overflow: hidden;
            \n z-index: 4000;
            \n
        }\n#welcomediv.show-walkthrough #welcome-frame-container #welcomeframe, \n#welcomediv.show-walkthrough #welcome-frame-container .close-welcome-area {
        \n transition: none;
        \n transform: translateY(100vh);
        \n
    }\n#welcomediv .close-welcome-area {
    \n position: absolute;
    \n top: 0;
    \n right: 0;
    \n height: 80px;
    \n width: 80px;
    \n z-index: 2;
    \n cursor: pointer;
    \n transition: all 0.5s;
    \n
}\n#welcomediv .close-welcome-area .close-welcome {
\n position: absolute;
\n top: 40px;
\n right: 40px;
\n width: 36px;
\n height: 36px;
\n border-radius: 50%;
\n padding: 4px;
\n color: #33353B;
\n font-size: 30px;
\n background-color: transparent;
\n display: flex;
\n justify-content: center;
\n align-items: center;
\n
}\n#welcomediv .close-welcome-area:hover .close-welcome {
\n background-color: rgba(0, 0, 0, 0.04);
\n
}\n#welcomediv .close-welcome-area:active .close-welcome {
\n color: #327DFF;
\n background-color: rgba(0, 0, 0, 0.04);
\n
}\n#welcomediv .walkthrough-container .walkthrough-popup {
\n backdrop-filter: unset;
\n background: transparent;
\n
}\n#welcome-frame-container {
\n text-align: center;
\n width: 100%;
\n height: 100%;
\n position: relative;
\n top: 0;
\n left: 0px;
\n transition: all 0.5s;
\n
}\n#welcome-frame-container #crossSVG {
\n color: #fff;
\n
}\n#welcome-frame-container #welcomeframemask {
\n background: linear-gradient(to bottom, rgba(255, 255, 255, 0.7), #ffffff);
\n backdrop-filter: blur(6px);
\n left: 0;
\n position: absolute;
\n width: 100%;
\n height: 100%;
\n z-index: 1;
\n display: block;
\n
}\n#welcome-frame-container #welcomeframe {
\n position: absolute;
\n z-index: 2;
\n width: 1145px;
\n height: 680px;
\n font-size: 14px;
\n color: #5f5f5f;
\n margin: auto;
\n top: 0px;
\n bottom: 0;
\n left: 0;
\n right: 0;
\n display: flex;
\n justify-content: center;
\n border-radius: 6px;
\n transition: all 0.5s;
\n -webkit-touch-callout: none;
\n -webkit-user-select: none;
\n -moz-user-select: none;
\n user-select: none;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel {
\n width: 170px;
\n height: 100%;
\n border-radius: 6px 0px 0px 6px;
\n color: #33353B;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents {
\n z-index: 1;
\n margin-top: 72px;
\n height: 470px;
\n display: flex;
\n flex-direction: column;
\n justify-content: space-between;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page {
\n display: block;
\n text-align: left;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page .header {
\n display: flex;
\n align-items: center;
\n height: 30px;
\n line-height: 30px;
\n position: relative;
\n align-items: baseline;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page .header img {
\n height: 22px;
\n width: 22px;
\n margin-right: 6px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page .header span {
\n font-size: 18px;
\n position: relative;
\n font-weight: bold;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page .header .notice-subtitle {
\n font-size: 12px;
\n font-weight: 200;
\n margin-left: 7px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page.notice .content {
\n margin-top: 15px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page.notice .content .txt {
\n width: 100%;
\n padding: 6px 0px;
\n font-size: 14px;
\n font-weight: 300;
\n overflow: hidden;
\n text-overflow: ellipsis;
\n white-space: nowrap;
\n display: block;
\n cursor: default;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page.notice .content .txt::-webkit-scrollbar {
\n width: 6px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page.notice .content .txt::-webkit-scrollbar-track {
\n -webkit-box-shadow: inset 0 0 4px rgba(0, 0, 0, 0.1);
\n border-radius: 10px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page.notice .content .txt::-webkit-scrollbar-thumb {
\n border-radius: 10px;
\n -webkit-box-shadow: inset 0 0 4px rgba(0, 0, 0, 0.2);
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page.course .content {
\n margin-top: 10px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page.course .content .card {
\n cursor: pointer;
\n width: 100%;
\n font-size: 14px;
\n font-weight: 300;
\n padding: 6px 0px;
\n overflow-y: hidden;
\n display: block;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page.course .content .card:hover {
\n color: #396EFE;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page .footer {
\n display: flex;
\n height: 30px;
\n line-height: 24px;
\n margin-top: 10px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page .footer a {
\n font-size: 14px;
\n text-decoration: none;
\n color: #33353B;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page .footer .arrow {
\n font-size: 10px;
\n margin-left: 4px;
\n position: relative;
\n bottom: 1px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page .footer:hover a {
\n color: #396EFE;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page .footer:hover .arrow {
\n color: #396EFE;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .bottom-wrapper {
\n z-index: 1;
\n margin: 0px 23px 0px 0px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .bottom-wrapper .bottom-actions .action {
\n display: flex;
\n align-items: center;
\n cursor: pointer;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .bottom-wrapper .bottom-actions .action .text {
\n text-align: left;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .bottom-wrapper .bottom-actions .action .svgWrapper {
\n width: 16px;
\n height: 16px;
\n margin: 3px 0;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .bottom-wrapper .bottom-actions .action .arrow {
\n font-size: 10px;
\n margin-left: 4px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .bottom-wrapper .bottom-actions .action:hover {
\n color: #396EFE;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .bottom-wrapper .bottom-actions .action:hover .arrow {
\n color: #396EFE;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .bottom-wrapper .bottom-actions .action span {
\n margin-right: 3px;
\n font-size: 18px;
\n line-height: 24px;
\n font-weight: bold;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .enter-tool-btn {
\n position: absolute;
\n display: inline-flex;
\n align-items: center;
\n justify-content: center;
\n min-width: 168px ;
\n height: 48px;
\n border-radius: 24px;
\n left: 0;
\n bottom: 70px;
\n background-color: #33353B;
\n cursor: pointer;
\n padding: 0 8px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .enter-tool-btn .enter-tool-text {
\n font-family: AlibabaPuHuiTi-Bold !important;
\n font-size: 18px;
\n color: #FFFFFF;
\n max-width: 234px;
\n overflow: hidden;
\n white-space: nowrap;
\n text-overflow: ellipsis;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .enter-tool-btn:hover {
\n background-color: #484A4F;
\n
}\n#welcome-frame-container #welcomeframe .welcome-leftpanel .enter-tool-btn:active {
\n background-color: #484A4F;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel {
\n width: 1125px;
\n height: 100%;
\n border-radius: 0px 6px 6px 0px;
\n overflow: hidden;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-right-top {
\n position: relative;
\n margin-top: 72px;
\n margin-left: 30px;
\n transition: all 0.5s;
\n color: #33353B;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-right-top .header-tip {
\n display: flex;
\n justify-content: space-between;
\n font-size: 26px;
\n text-align: left;
\n font-family: AlibabaPuHuiTi-Bold !important;
\n color: #1C1C1C;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-right-top .header-tip .header-tip-link {
\n display: flex;
\n align-items: center;
\n font-size: 16px;
\n color: #33353B;
\n line-height: 20px;
\n cursor: pointer;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-right-top .header-tip .header-tip-link .hs-iconfont-view {
\n transform: rotate(90deg);
\n height: 14px;
\n width: 14px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-right-top .bottom-wrapper {
\n position: absolute;
\n bottom: 15px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-right-top .bottom-tip {
\n font-size: 26px;
\n color: #1C1C1C;
\n font-family: AlibabaPuHuiTi-Bold !important;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-right-top.animate-hide {
\n top: -187px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-right-top .welcome-user-name {
\n width: 100%;
\n font-size: 72px;
\n font-weight: 200;
\n font-family: PingFangSC-Light !important;
\n text-align: left;
\n padding-bottom: 10px;
\n overflow: hidden;
\n white-space: nowrap;
\n text-overflow: ellipsis;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-right-bottom {
\n position: relative;
\n top: 0px;
\n width: 100%;
\n overflow: hidden;
\n border-bottom-right-radius: 6px;
\n transition: all 0.5s;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-right-bottom.template {
\n display: block;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-right-bottom.animate-extend {
\n height: 100%;
\n top: -187px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-right-bottom.animate-extend.template {
\n top: -222px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries {
\n display: flex;
\n width: 100%;
\n margin-top: 22px;
\n margin-bottom: 40px;
\n background-color: transparent;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .underlay-tips {
\n display: none;
\n max-width: 150px;
\n width: 150px;
\n position: absolute;
\n border-radius: 6px;
\n top: 64px;
\n background: rgba(0, 0, 0, 0.8);
\n padding: 7px;
\n left: 50%;
\n transform: translateX(-50%);
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .underlay-tips p {
\n font-size: 12px;
\n color: #ffffff;
\n line-height: 14px;
\n text-align: center;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .underlay-tips::after {
\n content: '';
\n position: absolute;
\n top: -4px;
\n left: 50%;
\n transform: translate(-50%, 0) rotate(45deg);
\n height: 0;
\n width: 0;
\n border-left: 4px solid rgba(0, 0, 0, 0.8);
\n border-top: 4px solid rgba(0, 0, 0, 0.8);
\n border-right: 4px solid transparent;
\n border-bottom: 4px solid transparent;
\n opacity: 0.8px;
\n pointer-events: none;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry-underlay-cad .underlay-tips {
\n width: 167px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry-underlay-img:hover .underlay-tips, \n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry-underlay-cad:hover .underlay-tips {
\n display: block;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry {
\n position: relative;
\n width: 254px;
\n height: 62px;
\n border-radius: 5px;
\n cursor: pointer;
\n display: flex;
\n align-items: center;
\n background: rgba(148, 201, 255, 0.2);
\n border: 1px solid rgba(101, 137, 255, 0.12);
\n margin-right: 24px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry:last-child {
\n margin-right: 0px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry .picContainer {
\n width: 50px;
\n height: 50px;
\n margin-left: 18px;
\n margin-right: 10px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry .picContainer.new {
\n position: relative;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry .picContainer.new::after {
\n position: absolute;
\n top: 0;
\n right: 0;
\n content: \"NEW\";
\n display: inline-block;
\n padding: 3px 9px;
\n background: #EB5D46;
\n border-radius: 9px 9px 9px 3px;
\n font-family: AlibabaPuHuiTi-Bold !important;
\n font-size: 12px;
\n color: #fff;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry .tag {
\n position: absolute;
\n height: 18px;
\n line-height: 18px;
\n top: 0px;
\n right: 0px;
\n padding: 0px 7px;
\n border-radius: 0px 7px 0px 7px;
\n background: #3DFFC5;
\n color: #000000;
\n font-weight: 600;
\n font-size: 12px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry .picContainer-5 img {
\n width: 60px;
\n height: 60px;
\n margin-top: 34px;
\n margin-left: 8px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry img {
\n position: relative;
\n width: inherit;
\n height: inherit;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry span {
\n color: #000;
\n font-size: 16px;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry:hover .picContainer {
\n transform: scale(1.2);
\n transition: 0.2s ease-in-out;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry:hover img {
\n filter: drop-shadow(0px 5px 5px rgba(86, 95, 121, 0.24));
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry:active .picContainer, \n#welcome-frame-container #welcomeframe .welcome-rightpanel .btn-entries .btn-entry:active span {
\n transform: scale(1);
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-extend-btn {
\n position: absolute;
\n z-index: 3004;
\n width: 40px;
\n height: 40px;
\n bottom: 40px;
\n right: 0px;
\n border-radius: 50%;
\n background-color: black;
\n cursor: pointer;
\n color: white;
\n font-size: 18px;
\n display: flex;
\n justify-content: center;
\n align-items: center;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-extend-btn:hover {
\n background-color: #484A4F;
\n
}\n#welcome-frame-container #welcomeframe .welcome-rightpanel .welcome-extend-btn.extend {
\n transform: rotate(180deg);
\n
}\n.ant-dropdown .welcome-dropdown {
\n z-index: 3004;
\n
}\n.ant-dropdown .welcome-dropdown.ant-dropdown-menu {
\n padding: 4px 0;
\n border-radius: 10px;
\n background-color: white;
\n box-shadow: 0px 5px 50px 0px rgba(0, 0, 0, 0.1);
\n width: 156px;
\n overflow: hidden;
\n
}\n.ant-dropdown .welcome-dropdown.ant-dropdown-menu .ant-dropdown-menu-item {
\n font-size: 12px;
\n color: #33353B;
\n text-align: left;
\n height: 36px;
\n line-height: 26px;
\n border-radius: 0;
\n
}\n.ant-dropdown .welcome-dropdown .status-item {
\n display: flex;
\n
}\n.ant-dropdown .welcome-dropdown .status-item .img-btn {
\n width: 14px;
\n margin-right: 3px;
\n display: flex;
\n justify-content: center;
\n align-items: center;
\n color: #8E8E8E;
\n font-size: 16px;
\n
}\n.global-en #welcomediv #welcome-frame-container #welcomeframe {
\n width: 1225px;
\n
}\n.global-en #welcomediv #welcome-frame-container #welcomeframe .welcome-leftpanel {
\n width: 250px;
\n
}\n.global-en #welcomediv #welcome-frame-container #welcomeframe .welcome-leftpanel .leftcontents .page {
\n margin-bottom: 20px;
\n
}\n.global-en #welcomediv #welcome-frame-container #welcomeframe .welcome-leftpanel .bottom-wrapper {
\n margin: 0;
\n
}\n", ""])
}
