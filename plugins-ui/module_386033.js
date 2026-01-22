/**
 * Module: module_386033
 * Original ID: 386033
 */

(e, t, n) => {

    (e.exports = n(986380)(!1)).push([e.id, ".md-effect-1 {
            \n /* Effect 1: Fade in and scale up */\n transform: scale(0.3);
            \n opacity: 0;
            \n transition: all 0.3s;
            \n
        }\n.md-show-md-effect-1 {
        \n transform: scale(1);
        \n opacity: 1;
        \n
    }\n.commonButtonStyle {
    \n border: 1px solid #3085c4;
    \n border-radius: 2px;
    \n background: #4d9bd6;
    \n color: #fff;
    \n line-height: 44px;
    \n cursor: pointer;
    \n
}\n.commonButtonStyle:hover {
\n border-color: #3085c4;
\n background-color: #36a1f0 !important;
\n color: #fff;
\n
}\n.commonTextStyleForLongText {
\n overflow: hidden;
\n white-space: nowrap;
\n text-overflow: ellipsis;
\n
}\n#fpcollectiondoms #fpcollectiondomsMask {
\n width: 100%;
\n height: 100%;
\n position: absolute;
\n z-index: 3003;
\n background: rgba(0, 0, 0, 0.3);
\n top: 0;
\n left: 0;
\n text-align: center;
\n
}\n#fpcollectiondoms .header {
\n height: 60px;
\n overflow: hidden;
\n line-height: 60px;
\n margin-top: 10px;
\n text-align: left;
\n background-color: #fff;
\n
}\n#fpcollectiondoms .header .label {
\n font-size: 22px;
\n color: #33353B;
\n font-weight: bold;
\n margin-left: 40px;
\n line-height: 60px;
\n padding: 0;
\n display: inline-block;
\n
}\n#fpcollectiondoms .header .closeBtn {
\n float: right;
\n width: 25px;
\n height: 25px;
\n margin-top: 20px;
\n margin-right: 40px;
\n
}\n#fpcollectiondoms #collectionFrame {
\n width: 900px;
\n height: 600px;
\n margin: -300px auto 0 -450px;
\n background: #FFFFFF;
\n box-shadow: 0px 5px 50px 0px rgba(0, 0, 0, 0.1);
\n border-radius: 10px;
\n position: absolute;
\n top: 50%;
\n left: 50%;
\n font-size: 12px;
\n color: #33353B;
\n
}\n#fpcollectiondoms #collectionFrame.fpcollectionAnimation-appear {
\n /* Effect 1: Fade in and scale up */\n transform: scale(0.3);
\n opacity: 0;
\n transition: all 0.3s;
\n
}\n#fpcollectiondoms #collectionFrame.fpcollectionAnimation-appear.fpcollectionAnimation-appear-active {
\n transform: scale(1);
\n opacity: 1;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar {
\n position: absolute;
\n top: 22px;
\n left: 140px;
\n width: 300px;
\n height: 36px;
\n line-height: 36px;
\n border: 0.5px solid #EAECF1;
\n border-radius: 18px;
\n background-color: #ffffff;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar .clearUp {
\n position: absolute;
\n right: 36px;
\n top: 9px;
\n z-index: 999999;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar .clearUp:hover {
\n cursor: pointer;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar .cityZone {
\n height: 36px;
\n float: left;
\n overflow: hidden;
\n white-space: nowrap;
\n text-overflow: ellipsis;
\n cursor: pointer;
\n position: relative;
\n display: flex;
\n align-items: center;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar .cityZone #triangle-down {
\n margin: 0 4px;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar .cityZone .label {
\n flex: 1;
\n display: inline-block;
\n color: #33353B;
\n font-size: 12px;
\n max-width: 54px;
\n margin-left: 14px;
\n line-height: 36px;
\n padding: 0;
\n font-weight: normal;
\n cursor: pointer;
\n overflow: hidden;
\n white-space: nowrap;
\n text-overflow: ellipsis;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar .cityZone img {
\n position: absolute;
\n top: 13px;
\n left: 15px;
\n height: 22px;
\n width: 22px;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar .selected .label {
\n color: #396EFE;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar .popover {
\n background-color: #4d9bd6 !important;
\n top: 97px!important;
\n left: 2.5px !important;
\n border: 0px;
\n box-shadow: 0 5px 10px rgba(0, 0, 0, 0);
\n
}\n#fpcollectiondoms #collectionFrame .searchBar .popover.bottom > .arrow:after {
\n border-bottom-color: #4d9bd6 !important;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar .popover .popover-content {
\n width: 177px;
\n background-color: #4d9bd6 !important;
\n color: #ffffff !important;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar input {
\n display: inline-block;
\n width: 170px;
\n height: 33px;
\n border: unset;
\n outline: 0px;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar input.searchKey {
\n border-right: none;
\n border-left: none;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar input.searchKey::-moz-placeholder {
\n color: #CDCFD5;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar input.searchKey::placeholder {
\n color: #CDCFD5;
\n
}\n#fpcollectiondoms #collectionFrame .searchBar .searchButton {
\n position: absolute;
\n top: 6px;
\n right: 6px;
\n width: 25px;
\n height: 36px;
\n line-height: 44px;
\n cursor: pointer;
\n
}\n#fpcollectiondoms #collectionFrame .focus-input {
\n background: #ECF1FF;
\n border: 0.5px solid #396efe;
\n
}\n#fpcollectiondoms #collectionFrame .focus-input .searchKey {
\n background: #ECF1FF;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer {
\n width: 849px;
\n height: 395px;
\n padding: 14px 0px 0px 42px;
\n position: relative;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fullcover {
\n position: inherit ;
\n width: 100%;
\n height: 103%;
\n background: #FFFFFF;
\n z-index: 10;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer #emptyView.show {
\n position: inherit ;
\n width: 100%;
\n height: 100%;
\n background-color: inherit;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer #emptyView.show .hintView {
\n font-size: 14px;
\n color: #9B9FAB;
\n padding: 0px 12% 0 10%;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer #emptyView.show .hintView img {
\n margin-bottom: 20px;
\n width: 100px;
\n height: 100px;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer #emptyView.show .hintView a {
\n color: #396EFE;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer #fpcollectionlistview {
\n width: 100%;
\n height: 100%;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer #fpcollectionlistview .listItem {
\n float: left;
\n width: 187px;
\n height: 187px;
\n background: #FFFFFF;
\n box-shadow: 0px 2px 50px 0px rgba(0, 0, 0, 0.03);
\n border-radius: 10px;
\n margin: 0px 24px 24px 0px;
\n font-size: 12px;
\n cursor: pointer;
\n position: relative;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer #fpcollectionlistview .listItem .masker {
\n display: none;
\n position: absolute;
\n top: 0px;
\n left: 0px;
\n width: 187px;
\n height: 160px;
\n background-color: rgba(255, 255, 255, 0.38);
\n cursor: pointer;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer #fpcollectionlistview .listItem:hover .masker {
\n display: block;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer #fpcollectionlistview .listItem img {
\n width: 170px;
\n height: 160px;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer #fpcollectionlistview .listItem .detailInfo {
\n display: flex;
\n justify-content: space-between;
\n font-size: 12px;
\n height: 15px;
\n padding: 2px 12px 8px 12px;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer #fpcollectionlistview .listItem .detailInfo .room-detail {
\n font-size: 12px;
\n color: #33353B;
\n font-weight: bold;
\n letter-spacing: -0.03px;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer #fpcollectionlistview .listItem .detailInfo .neighbor-name {
\n max-width: 50%;
\n overflow: hidden;
\n white-space: nowrap;
\n text-overflow: ellipsis;
\n font-size: 12px;
\n color: #33353B;
\n letter-spacing: -0.03px;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination {
\n position: absolute;
\n bottom: -34px;
\n font-size: 12px;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-simple-pager, \n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-prev, \n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-next {
\n height: 14px;
\n line-height: 20px;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-simple-pager .hs-iconfont-view, \n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-prev .hs-iconfont-view, \n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-next .hs-iconfont-view {
\n margin-top: 3px;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-simple-pager .ant-pagination-item-link, \n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-prev .ant-pagination-item-link, \n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-next .ant-pagination-item-link {
\n height: 18px;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-prev, \n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-next {
\n min-width: auto;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-simple-pager {
\n color: #33353B;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-simple-pager .ant-pagination-slash {
\n margin: 0;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-simple-pager input {
\n padding: 0;
\n
}\n#fpcollectiondoms #collectionFrame #fpcollectionlistview-scrollContainer .fpcollectionlistview-pagination.ant-pagination-simple .ant-pagination-simple-pager input:hover {
\n border-color: #396EFE;
\n
}\n#fpcollectiondoms #collectionFrame #list-item-detail-view-container {
\n top: -545px;
\n width: 900px;
\n height: 600px;
\n z-index: 444444;
\n position: relative;
\n border-radius: 10px;
\n background-color: #ffffff;
\n
}\n#fpcollectiondoms #collectionFrame #list-item-detail-view-container .closeBtn {
\n width: 25px;
\n height: 25px;
\n float: right;
\n margin-top: 30px;
\n margin-right: 40px;
\n
}\n#fpcollectiondoms #collectionFrame #list-item-detail-view-container .detail-info {
\n position: absolute;
\n right: 0;
\n bottom: 62px;
\n width: 290px;
\n height: 300px;
\n z-index: 999;
\n
}\n#fpcollectiondoms #collectionFrame #list-item-detail-view-container .detail-info .area-detail, \n#fpcollectiondoms #collectionFrame #list-item-detail-view-container .detail-info .style-detail {
\n height: 24px;
\n line-height: 24px;
\n margin-bottom: 10px;
\n
}\n#fpcollectiondoms #collectionFrame #list-item-detail-view-container .detail-info .room-detail {
\n color: #33353B;
\n line-height: 24px;
\n margin-bottom: 10px;
\n text-align: left;
\n font-size: 14px;
\n
}\n#fpcollectiondoms #collectionFrame #list-item-detail-view-container .detail-info .room-detail .room-detail-name {
\n align-items: center;
\n color: #33353B;
\n overflow: hidden;
\n white-space: nowrap;
\n text-overflow: ellipsis;
\n vertical-align: bottom;
\n font-weight: 600;
\n font-size: 16px;
\n line-height: 14px;
\n margin-bottom: 40px;
\n
}\n#fpcollectiondoms #collectionFrame #list-item-detail-view-container .detail-info .room-detail .room-detail-name .region-info {
\n overflow: hidden;
\n white-space: nowrap;
\n text-overflow: ellipsis;
\n
}\n#fpcollectiondoms #collectionFrame #list-item-detail-view-container .detail-info .room-detail .room-detail-name .region-info img {
\n width: 16px;
\n height: 16px;
\n vertical-align: middle;
\n
}\n#fpcollectiondoms #collectionFrame #list-item-detail-view-container .detail-info .room-detail .room-detail-name .region-info .region-info-text {
\n display: inline-block;
\n overflow: hidden;
\n white-space: nowrap;
\n text-overflow: ellipsis;
\n height: 16px;
\n line-height: 16px;
\n width: 100%;
\n
}\n#fpcollectiondoms #collectionFrame #list-item-detail-view-container .detail-info .start-design {
\n width: 160px;
\n height: 46px;
\n font-size: 18px;
\n margin-top: 42px;
\n margin-left: 5px;
\n box-sizing: border-box;
\n display: block;
\n
}\n#fpcollectiondoms #collectionFrame #list-item-detail-view-container .list-item-detail-view {
\n width: 600px;
\n height: 100%;
\n border-radius: 4px;
\n padding-top: 40px;
\n
}\n#fpcollectiondoms #collectionFrame #list-item-detail-view-container .list-item-detail-view.fpDetailViewAnimation-appear {
\n /* Effect 1: Fade in and scale up */\n transform: scale(0.3);
\n opacity: 0;
\n transition: all 0.3s;
\n
}\n#fpcollectiondoms #collectionFrame #list-item-detail-view-container .list-item-detail-view.fpDetailViewAnimation-appear.fpDetailViewAnimation-appear-active {
\n transform: scale(1);
\n opacity: 1;
\n
}\n#fpcollectiondoms #collectionFrame #list-item-detail-view-container .list-item-detail-view img {
\n width: 520px;
\n height: 520px;
\n border-radius: 15px;
\n border: 1px solid #d4d7e1;
\n
}\n#fpcollectiondoms .total {
\n display: block;
\n height: 26px;
\n font-size: 12px;
\n color: #33353B;
\n letter-spacing: 0;
\n position: absolute;
\n bottom: -42px;
\n right: 31px;
\n z-index: 9;
\n
}\n#fpcollectiondoms .total-number {
\n font-size: 12px;
\n color: #396EFE;
\n letter-spacing: 0;
\n line-height: 17px;
\n margin: 0 2px;
\n
}\n#fpcollectiondoms .fpcollection-welcome {
\n width: 300px;
\n height: 300px;
\n margin: 94px auto 0;
\n
}\n#fpcollectiondoms .fpcollection-welcome .pic {
\n width: 102px;
\n height: 111px;
\n margin: 0 auto 12px;
\n
}\n#fpcollectiondoms .fpcollection-welcome .pic img {
\n width: 100%;
\n height: 100%;
\n
}\n#fpcollectiondoms .fpcollection-welcome .text {
\n font-size: 14px;
\n color: #9B9FAB;
\n height: 24px;
\n line-height: 24px;
\n
}\n#fpcollectiondoms .fpcollection-welcome.init {
\n display: block;
\n
}\n#fpcollectiondoms .fpcollection-welcome.result {
\n display: none;
\n
}\n", ""])
}
