/**
 * Module: module_223612
 * Original ID: 223612
 */

(e, t, n) => {

    (e.exports = n(986380)(!1)).push([e.id, ".font1 {
            \n font-size: 12px;
            \n color: #33353B;
            \n letter-spacing: -0.03px;
            \n
        }\n.font2 {
        \n font-size: 12px;
        \n color: #33353B;
        \n letter-spacing: -0.03px;
        \n
    }\n.font4 {
    \n font-size: 12px;
    \n color: #33353B;
    \n
}\n.selectedStyle {
\n color: #396EFE;
\n font-weight: normal;
\n
}\n.hoverStyle {
\n color: #396EFE;
\n border-radius: 2px;
\n
}\n.commonTextStyleForLongText {
\n overflow: hidden;
\n white-space: nowrap;
\n text-overflow: ellipsis;
\n
}\n#addressViewContainer {
\n display: block;
\n width: 900px;
\n height: 539px;
\n position: absolute;
\n top: 39px;
\n left: -140px;
\n
}\n#addressViewContainer.hide {
\n display: none;
\n
}\n#addressViewContainer.showUp {
\n z-index: 4444444;
\n
}\n#addressViewContainer.showUp #addressView {
\n width: 100%;
\n height: 100%;
\n position: absolute;
\n top: 2px;
\n z-index: 1;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask {
\n width: 100%;
\n height: 100%;
\n position: absolute;
\n background: rgba(255, 255, 255, 0.5);
\n z-index: 5;
\n border-radius: 10px;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer {
\n width: 280px;
\n max-height: 507px;
\n padding: 10px 0px 10px 16px;
\n border-radius: 10px;
\n z-index: 6;
\n text-align: left;
\n background: #FFFFFF;
\n box-shadow: 0px 2px 16px 0px rgba(144, 149, 163, 0.3);
\n position: absolute;
\n left: 140px;
\n overflow: hidden;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer.hide {
\n display: none;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .currentLocation {
\n display: none;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .currentLocation span {
\n font-size: 12px;
\n color: #33353B;
\n letter-spacing: -0.03px;
\n display: inline-block;
\n margin-right: 3px;
\n font-size: 14px;
\n font-weight: 600;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .currentLocation .label {
\n font-size: 12px;
\n color: #33353B;
\n letter-spacing: -0.03px;
\n cursor: pointer;
\n font-size: 14px;
\n padding: 0;
\n line-height: 30px;
\n font-weight: 600;
\n margin-left: 14px;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .currentLocation img {
\n width: 16px;
\n height: 16px;
\n position: relative;
\n top: 3px;
\n left: 11px;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .addressList {
\n height: 472px;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .addressList .regionBlock {
\n clear: both;
\n width: 100%;
\n margin-bottom: 12px;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .addressList .regionBlock .regionName {
\n font-size: 12px;
\n color: #33353B;
\n letter-spacing: -0.03px;
\n font-weight: 600;
\n height: 25px;
\n line-height: 25px;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .addressList .regionBlock .provinceBlock {
\n width: 100%;
\n height: 25px;
\n line-height: 25px;
\n text-align: center;
\n margin-bottom: 12px;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .addressList .regionBlock .provinceBlock .provinceName {
\n float: left;
\n height: 24px;
\n line-height: 24px;
\n font-size: 12px;
\n color: #33353B;
\n letter-spacing: -0.03px;
\n font-weight: 300;
\n margin-right: 6px;
\n padding: 0 6px;
\n border-radius: 4px;
\n overflow: hidden;
\n white-space: nowrap;
\n text-overflow: ellipsis;
\n position: relative;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .addressList .regionBlock .provinceBlock .provinceName:hover {
\n cursor: pointer;
\n background: #F5F5F5;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .addressList .regionBlock .provinceBlock .provinceName.selected {
\n color: #396EFE;
\n font-weight: normal;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .addressList .regionBlock .provinceBlock .provinceName #triangle-up {
\n width: 100%;
\n height: 0;
\n position: absolute;
\n bottom: 0;
\n border: 1px solid #396EFE;
\n background: #396EFE;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .addressList .regionBlock .provinceBlock .cityBlock {
\n width: 95%;
\n line-height: 25px;
\n float: left;
\n border-radius: 2px;
\n text-align: left;
\n margin-top: 4px;
\n margin-bottom: 12px;
\n background: #F5F5F5;
\n border-radius: 4px;
\n padding: 7px 12px;
\n box-sizing: border-box;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .addressList .regionBlock .provinceBlock .cityBlock.hide {
\n display: none;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .addressList .regionBlock .provinceBlock .cityBlock .cityNameBlock {
\n float: left;
\n height: 22px;
\n line-height: 22px;
\n margin-right: 18px;
\n text-align: center;
\n font-size: 12px;
\n font-weight: 300;
\n color: #33353B;
\n letter-spacing: 0;
\n overflow: hidden;
\n white-space: nowrap;
\n text-overflow: ellipsis;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .addressList .regionBlock .provinceBlock .cityBlock .cityNameBlock:hover {
\n color: #396EFE;
\n border-radius: 2px;
\n cursor: pointer;
\n
}\n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .addressList .regionBlock .provinceBlock .cityBlock .cityNameBlock.citySeleted, \n#addressViewContainer.showUp #addressView #addressViewMask #addressInfoContainer .addressList .regionBlock .provinceBlock .cityBlock .cityNameBlock.seleted {
\n color: #396EFE;
\n font-weight: normal;
\n
}\n", ""])
}
