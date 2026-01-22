/**
 * Module: module_656941
 * Original ID: 656941
 */

(e, t, n) => {

    var i = n(992716);
    (e.exports = n(986380)(!1)).push([e.id, ".viewswitch {
            \n position: relative;
            \n margin-left: 10px;
            \n
        }\n.viewswitch .views {
        \n position: relative;
        \n background-color: #f8f8fa;
        \n border-bottom-left-radius: 3px;
        \n border-bottom-right-radius: 3px;
        \n box-shadow: 0px 0px 2px 0px rgba(52, 58, 64, 0.5);
        \n
    }\n.viewswitch .views .viewlevels-item-switch {
    \n align-items: center;
    \n
}\n.viewswitch .views .viewlevels-item-switch .view {
\n height: 30px;
\n display: flex !important;
\n align-items: center;
\n justify-content: center;
\n
}\n.viewswitch .views .view {
\n position: relative;
\n display: inline-block;
\n width: -moz-max-content;
\n width: max-content;
\n height: 51px;
\n font-size: 12px;
\n text-align: center;
\n vertical-align: top;
\n padding: 0 4px !important;
\n min-width: 54px;
\n
}\n.viewswitch .views .view:hover {
\n color: #686868;
\n
}\n.viewswitch .views .view:hover .iconplane, \n.viewswitch .views .view:hover .iconsvg {
\n background-image: url(" + i(n(956018)) + ");
\n
}\n.viewswitch .views .view:hover .iconrcp {
\n background-image: url(" + i(n(240915)) + ");
\n
}\n.viewswitch .views .view:hover .iconfirstperson {
\n background-image: url(" + i(n(305941)) + ");
\n
}\n.viewswitch .views .view:hover .iconorbitview {
\n background-image: url(" + i(n(714871)) + ");
\n
}\n.viewswitch .views .view:hover .icon3DCamera {
\n background-image: url(" + i(n(818948)) + ");
\n
}\n.viewswitch .views .view:hover .iconOrthoCamera {
\n background-image: url(" + i(n(302687)) + ");
\n
}\n.viewswitch .views .view:hover .icon2DView {
\n background-image: url(" + i(n(302687)) + ");
\n
}\n.viewswitch .views .view .img {
\n width: 20px;
\n height: 20px;
\n margin: 10px auto 5px;
\n
}\n.viewswitch .views .view .iconplane, \n.viewswitch .views .view .iconsvg {
\n background-image: url(" + i(n(995195)) + ");
\n
}\n.viewswitch .views .view .iconrcp {
\n background-image: url(" + i(n(816758)) + ");
\n
}\n.viewswitch .views .view .iconfirstperson {
\n background-image: url(" + i(n(864256)) + ");
\n
}\n.viewswitch .views .view .iconorbitview {
\n background-image: url(" + i(n(518626)) + ");
\n
}\n.viewswitch .views .view .icon3DCamera {
\n background-image: url(" + i(n(558303)) + ");
\n
}\n.viewswitch .views .view .iconOrthoCamera {
\n background-image: url(" + i(n(452694)) + ");
\n
}\n.viewswitch .views .view .icon2DView {
\n background-image: url(" + i(n(452694)) + ");
\n
}\n.viewswitch .views .disable, \n.viewswitch .views .disable:hover {
\n font-weight: normal;
\n color: #808080;
\n cursor: default;
\n opacity: 0.4;
\n
}\n.viewswitch .views .disable .icon2DView, \n.viewswitch .views .disable:hover .icon2DView {
\n background-image: url(" + i(n(452694)) + ");
\n
}\n.viewswitch .views .viewactive, \n.viewswitch .views .viewactive:hover {
\n color: #4d9bd6;
\n font-weight: normal;
\n
}\n.viewswitch .views .viewactive .iconplane, \n.viewswitch .views .viewactive:hover .iconplane, \n.viewswitch .views .viewactive .iconsvg, \n.viewswitch .views .viewactive:hover .iconsvg {
\n background-image: url(" + i(n(596689)) + ");
\n
}\n.viewswitch .views .viewactive .iconrcp, \n.viewswitch .views .viewactive:hover .iconrcp {
\n background-image: url(" + i(n(29608)) + ");
\n
}\n.viewswitch .views .viewactive .iconfirstperson, \n.viewswitch .views .viewactive:hover .iconfirstperson {
\n background-image: url(" + i(n(134302)) + ");
\n
}\n.viewswitch .views .viewactive .iconorbitview, \n.viewswitch .views .viewactive:hover .iconorbitview {
\n background-image: url(" + i(n(724536)) + ");
\n
}\n.viewswitch .views .viewactive .icon3DCamera, \n.viewswitch .views .viewactive:hover .icon3DCamera {
\n background-image: url(" + i(n(477025)) + ");
\n
}\n.viewswitch .views .viewactive .iconOrthoCamera, \n.viewswitch .views .viewactive:hover .iconOrthoCamera {
\n background-image: url(" + i(n(740668)) + ");
\n
}\n.viewswitch .views .viewactive .icon2DView, \n.viewswitch .views .viewactive:hover .icon2DView {
\n background-image: url(" + i(n(740668)) + ");
\n
}\n.viewswitch .views .viewactive .hot-key-view, \n.viewswitch .views .viewactive:hover .hot-key-view {
\n color: #396EFE;
\n
}\n.viewswitch .views .viewlevels {
\n display: inline-flex;
\n align-items: flex-end;
\n margin-bottom: 1px;
\n margin-right: 4px;
\n
}\n.viewswitch .views .viewlevels .arrow-icon {
\n position: absolute;
\n top: 15px;
\n right: 0px;
\n display: block;
\n
}\n.viewswitch .views .viewlevels .viewsul {
\n flex-direction: column-reverse;
\n position: absolute;
\n bottom: 100%;
\n display: flex;
\n margin-bottom: 4px;
\n background: #fff;
\n border-radius: 8px;
\n padding: 4px;
\n
}\n.viewswitch .views .viewlevels .viewsul {
\n display: none;
\n
}\n.viewswitch .views .viewlevels:hover .viewsul {
\n display: flex;
\n
}\n.viewswitch .views .viewlevels:hover .viewhover {
\n display: inline-block;
\n
}\n.viewswitch .views .viewlevels:hover .arrow-icon .hs-iconfont-view .hover-icon-bg .anticon {
\n color: #396EFE !important;
\n
}\n.viewswitch .views-v2 .view {
\n font-size: 12px;
\n font-family: PingFangSC-Light;
\n color: #19191e;
\n line-height: 12px;
\n padding: 0px 3px;
\n margin: 0px;
\n
}\n.viewswitch .views-v2 .view .img {
\n width: 26px;
\n height: 26px;
\n margin: 2px 7px;
\n margin-top: 3px;
\n
}\n.viewswitch .views-v2 .view .text {
\n position: relative;
\n top: 2px;
\n
}\n.viewswitch .views-v2 .view .text .hot-key-view {
\n padding: 4px;
\n display: inline-block;
\n line-height: 12px;
\n color: #a4a6ad;
\n
}\n.viewswitch .views-v2 .view .text .hot-key-view-active {
\n color: #396EFE;
\n
}\n.viewswitch .views-v2 .view:hover {
\n color: #396EFE;
\n
}\n.viewswitch .views-v2 .view:hover .hot-key-view {
\n color: #396EFE;
\n
}\n.viewswitch .views-v2 .viewactive, \n.viewswitch .views-v2 .viewactive:hover {
\n color: #396EFE;
\n
}\n.viewswitch .views-v2 .viewactive .hot-key-view, \n.viewswitch .views-v2 .viewactive:hover .hot-key-view {
\n color: #396EFE;
\n
}\n.viewswitch .viewswitchtip .tooltipContainer {
\n left: -25px;
\n
}\n.viewswitch .viewSwitchTip {
\n position: absolute;
\n top: 3px;
\n left: 127px;
\n z-index: 3000;
\n width: 174px;
\n height: 67px;
\n font-size: 12px;
\n background: #fff;
\n border: solid 1px #d9dbdf;
\n filter: drop-shadow(0px 0px 1px rgba(190, 190, 200, 0.5));
\n
}\n.viewswitch .viewSwitchTip .left {
\n float: left;
\n width: 5px;
\n height: 67px;
\n background: #c1dff6;
\n
}\n.viewswitch .viewSwitchTip .right {
\n float: right;
\n width: 157px;
\n height: 52px;
\n padding: 3px 6px;
\n
}\n.viewswitch .viewSwitchTip .right .colorTipIcon {
\n display: block;
\n float: left;
\n width: 10px;
\n height: 10px;
\n margin: 2px 1px 0 0;
\n background: url(" + i(n(71493)) + ") center center no-repeat;
\n
}\n.viewswitch .viewSwitchTip .right p {
\n float: left;
\n width: 146px;
\n color: #808080;
\n line-height: 1.4;
\n
}\n.viewswitch .viewSwitchTip .right .knowed {
\n cursor: pointer;
\n float: right;
\n color: #4d9bd6;
\n position: absolute;
\n bottom: 3px;
\n right: 5px;
\n
}\n.viewswitch .viewSwitchTip .right .iconArrow {
\n width: 0;
\n height: 0;
\n border-width: 4px;
\n border-style: solid;
\n border-color: transparent #c1dff6 transparent transparent;
\n position: absolute;
\n top: 20px;
\n left: -8px;
\n
}\n", ""])
}
