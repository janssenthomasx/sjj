/**
 * Module: module_632535
 * Original ID: 632535
 */

(e, t, n) => {

    var i = n(992716);
    (e.exports = n(986380)(!1)).push([e.id, "#underLayImageWindow {
            \n width: 780px;
            \n height: 550px;
            \n top: 50px;
            \n border-radius: 4px;
            \n
        }\n#underLayImageWindow li {
        \n list-style: none;
        \n color: #393939;
        \n
    }\n#underLayImageWindow .inputelem {
    \n position: relative;
    \n
}\n#underLayImageWindow .windowheader {
\n border-top-right-radius: 4px;
\n border-top-left-radius: 4px;
\n
}\n#underLayImageWindow input {
\n border: 1px solid #e3e3e3;
\n width: 93px;
\n height: 32px;
\n text-indent: 5px;
\n line-height: 32px;
\n color: #000;
\n font-size: 20px;
\n margin-left: 8px;
\n
}\n#underLayImageWindow input.focus {
\n border-color: #3c8bce;
\n
}\n#underLayImageWindow input.error {
\n border-color: #ff0000;
\n
}\n#underLayImageWindow .controllerbar {
\n position: absolute;
\n bottom: 0px;
\n height: 40px;
\n background-color: rgba(0, 0, 0, 0.5);
\n width: 164px;
\n left: 50%;
\n margin-left: -82px;
\n
}\n#underLayImageWindow p {
\n margin-top: 8px;
\n color: #393939;
\n
}\n#underLayImageWindow .displayunit {
\n cursor: pointer;
\n position: absolute;
\n right: 5px;
\n font-size: 20px;
\n color: #a19f9f;
\n border-left: 1px solid #ccc;
\n padding-left: 4px;
\n margin-top: 8px;
\n height: 20px;
\n line-height: 20px;
\n
}\n#underLayImageWindow .displayunit.hover {
\n color: #237ab9;
\n
}\n#underLayImageWindow .step2 {
\n display: none;
\n border-bottom-right-radius: 4px;
\n border-bottom-left-radius: 4px;
\n
}\n#underLayImageWindow .step2 button {
\n border: 1px solid #d9dbdf;
\n color: #808080;
\n border-radius: 2px;
\n
}\n#underLayImageWindow .step2 button:focus, \n#underLayImageWindow .step2 button:hover, \n#underLayImageWindow .step2 button:active {
\n border-color: #4d9bd6;
\n
}\n#underLayImageWindow .step2 button:hover, \n#underLayImageWindow .step2 button:active, \n#underLayImageWindow .step2 button:target, \n#underLayImageWindow .step2 button.active {
\n background-color: transparent;
\n color: #808080;
\n outline: 0 none;
\n box-shadow: none;
\n
}\n#underLayImageWindow .step2 button:disabled {
\n background-color: #dcdcdc;
\n border-color: #e6e6e6;
\n
}\n#underLayImageWindow .step2 button:disabled:hover, \n#underLayImageWindow .step2 button:disabled:active, \n#underLayImageWindow .step2 button:disabled:target, \n#underLayImageWindow .step2 button:disabled.active {
\n background-color: #dcdcdc;
\n border-color: #e6e6e6;
\n
}\n#underLayImageWindow .step2 button.btn-primary {
\n border: 1px solid #3085c4;
\n background-color: #4d9bd6;
\n color: #fff;
\n
}\n#underLayImageWindow .step2 button.btn-primary:hover, \n#underLayImageWindow .step2 button.btn-primary:active, \n#underLayImageWindow .step2 button.btn-primary:target, \n#underLayImageWindow .step2 button.btn-primary.active {
\n border-color: #3085c4;
\n background-color: #36a1f0;
\n color: #fff;
\n
}\n#underLayImageWindow .step2 button.btn-primary:disabled {
\n border: 1px solid #d9dbdf;
\n background-color: #ccc;
\n
}\n#underLayImageWindow .step2 .explainText {
\n width: 86%;
\n margin: 0 auto;
\n padding-top: 20px;
\n
}\n#underLayImageWindow .step2 .imgcontroller {
\n display: block;
\n position: relative;
\n top: 10px;
\n left: 32px;
\n
}\n#underLayImageWindow .step2 .imgcontroller li {
\n cursor: pointer;
\n
}\n#underLayImageWindow .step2 .imgcontroller li.zoomin, \n#underLayImageWindow .step2 .imgcontroller li.zoomout {
\n margin-right: 20px;
\n
}\n#underLayImageWindow .step2 .imgcontroller li.hover svg path {
\n fill: #fff;
\n
}\n#underLayImageWindow .step2 .imgcontroller li.disabled {
\n cursor: not-allowed;
\n
}\n#underLayImageWindow .step2 .imgcontroller li.disabled svg path {
\n fill: #ccc;
\n
}\n#underLayImageWindow .step2 .imgcontroller svg {
\n width: 20px;
\n height: 20px;
\n
}\n#underLayImageWindow .step2 .imgcontroller svg path {
\n fill: #fcfcfc;
\n
}\n#underLayImageWindow .contentsWrapper {
\n position: relative;
\n
}\n#underLayImageWindow .draggable {
\n width: 21px;
\n height: 21px;
\n z-index: 2;
\n cursor: pointer;
\n position: absolute;
\n
}\n#underLayImageWindow .draggable:hover svg #normal {
\n display: none;
\n
}\n#underLayImageWindow .draggable:hover svg #hover {
\n display: block;
\n
}\n#underLayImageWindow .draggable svg {
\n width: 21px;
\n height: 21px;
\n
}\n#underLayImageWindow .draggable svg #normal {
\n display: block;
\n
}\n#underLayImageWindow .draggable svg #hover {
\n display: none;
\n
}\n#underLayImageWindow #underlayImg, \n#underLayImageWindow #underlayCAD {
\n display: none;
\n
}\n#underLayImageWindow .windowcontent {
\n background-color: #fff;
\n height: auto;
\n padding: 0;
\n
}\n#underLayImageWindow .windowcontent .cropper-view-box {
\n outline: 2px solid #39f;
\n outline-color: rgba(51, 153, 255, 0.75);
\n
}\n#underLayImageWindow .windowcontent .cropper-bg-wrapper {
\n background: #808080;
\n border: 10px solid #808080;
\n width: 810px;
\n height: 424;
\n
}\n#underLayImageWindow .windowcontent .cropper-modal {
\n background-color: #808080;
\n
}\n#underLayImageWindow .windowcontent .cropper-crop {
\n cursor: default;
\n
}\n#underLayImageWindow .windowcontent .cropper-bg {
\n opacity: 1;
\n background: #808080;
\n
}\n#underLayImageWindow .windowcontent .point-e {
\n right: -7px;
\n margin-top: -3px;
\n
}\n#underLayImageWindow .windowcontent .point-n {
\n top: -7px;
\n margin-left: -3px;
\n
}\n#underLayImageWindow .windowcontent .point-w {
\n left: -7px;
\n margin-top: -3px;
\n
}\n#underLayImageWindow .windowcontent .point-s {
\n bottom: -6px;
\n margin-left: -3px;
\n
}\n#underLayImageWindow .windowcontent .point-ne {
\n top: -7px;
\n right: -7px;
\n
}\n#underLayImageWindow .windowcontent .point-nw {
\n top: -7px;
\n left: -7px;
\n
}\n#underLayImageWindow .windowcontent .point-sw {
\n bottom: -6px;
\n left: -7px;
\n
}\n#underLayImageWindow .windowcontent .point-se {
\n right: -7px;
\n bottom: -6px;
\n
}\n#underLayImageWindow .windowcontent .cropper-point {
\n border-radius: 50%;
\n width: 12px !important;
\n height: 12px !important;
\n opacity: 1 !important;
\n
}\n#underLayImageWindow .windowheader {
\n background-color: #fff;
\n
}\n#underLayImageWindow .selectedImage {
\n height: 430px;
\n background-color: #808080;
\n overflow: hidden;
\n position: relative;
\n
}\n#underLayImageWindow .uploadedFile {
\n position: relative;
\n height: 100%;
\n width: 100%;
\n cursor: move;
\n
}\n#underLayImageWindow .errormsg {
\n display: none;
\n color: #3c8bce;
\n
}\n#underLayImageWindow .windowfooter {
\n border-top: 1px solid #e3e3e3;
\n text-align: right;
\n clear: both;
\n padding-top: 15px;
\n padding-bottom: 15px;
\n padding-right: 22px;
\n
}\n#underLayImageWindow .windowfooter button {
\n width: 108px;
\n height: 34px;
\n font-size: 16px;
\n margin-right: 20px;
\n line-height: 34px;
\n
}\n#underLayImageWindow .rotationdiv {
\n float: left;
\n margin-top: -1px;
\n margin-left: 320px;
\n margin-right: 5px;
\n
}\n#underLayImageWindow .rotationdiv .RotateImage {
\n height: 24px;
\n width: 24px;
\n border-radius: 2px;
\n border: 1px solid #808080;
\n background-image: url(" + i(n(360174)) + ");
\n
}\n#underLayImageWindow .rotationdiv .RotateImage:hover {
\n background-image: url(" + i(n(845351)) + ");
\n background-color: #3085c4;
\n border: 1px solid #3085c4;
\n cursor: pointer;
\n
}\n#underLayImageWindow .imglabel {
\n float: left;
\n margin-top: 5px;
\n margin-right: 50px;
\n
}\n#underLayImageWindow .defaultBtn {
\n float: left;
\n margin-top: -5px;
\n
}\n#underLayImageWindow .importBtnWrapper {
\n display: inline;
\n
}\n#underLayImageWindow .ai_importBtnWrapper {
\n display: inline;
\n
}\n.step1Dialog .pleaseUpload {
\n width: 100%;
\n text-align: center;
\n
}\n.step1Dialog .pleaseUpload .option_imageupload {
\n margin-bottom: 17px;
\n
}\n.step1Dialog .pleaseUpload .only_cad.option_cadupload {
\n margin-top: 10px;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud {
\n box-sizing: border-box;
\n padding: 16px 12px;
\n border: 1px solid #33353B;
\n border-radius: 8px;
\n background-color: #F0F2F5;
\n display: flex;
\n flex-direction: column;
\n justify-content: flex-start;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud #uploadCADIcon {
\n background-image: url(" + i(n(647211)) + ");
\n
}\n.step1Dialog .pleaseUpload .uploadcloud #uploadPNGIcon {
\n background-image: url(" + i(n(270730)) + ");
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .uploadcloud-top {
\n display: flex;
\n width: 100%;
\n flex-wrap: nowrap;
\n overflow: hidden;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .uploadcloud-top .icon {
\n width: 80px;
\n height: 80px;
\n background-size: contain;
\n background-repeat: no-repeat;
\n border-radius: 2px;
\n flex-shrink: 0;
\n margin-right: 20px;
\n flex: none;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .uploadcloud-top .desc-cntr {
\n text-align: left;
\n flex: auto;
\n overflow: hidden;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .uploadcloud-top .desc-cntr .img-upload {
\n margin-top: 20px;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .uploadcloud-top .desc-cntr .img-upload .btn-text {
\n width: 100%;
\n display: block;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .btns-wrapper {
\n position: relative;
\n margin-top: 20px;
\n display: flex;
\n justify-content: flex-end;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .btns-wrapper .desc-cntr-btn {
\n background: #FFFFFF !important;
\n border: 0.5px solid #33353b;
\n height: 36px;
\n min-width: 150px;
\n font-size: 14px;
\n text-align: center;
\n align-self: center;
\n color: #33353B;
\n display: inline-block;
\n box-sizing: border-box;
\n flex-grow: 0;
\n flex-shrink: 1;
\n width: auto;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .btns-wrapper .desc-cntr-btn.img-upload {
\n float: right;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .btns-wrapper .desc-cntr-btn.singlelayer {
\n margin-right: 12px;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .btns-wrapper .desc-cntr-btn.primary:hover, \n.step1Dialog .pleaseUpload .uploadcloud .btns-wrapper .desc-cntr-btn.primary:active {
\n background: #396EFE !important;
\n border: 1px solid #396EFE;
\n color: #fff;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .btns-wrapper .desc-cntr-btn.disabled {
\n opacity: 0.5;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .btns-wrapper .desc-cntr-btn.disabled:hover {
\n background: #FFFFFF !important;
\n border: 0.5px solid #33353b;
\n color: #33353B;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .btns-wrapper .btn-text {
\n width: 100%;
\n display: block;
\n line-height: 34px;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .btns-wrapper .exclusive-cntr {
\n background-image: linear-gradient(to right, #0b51ff, #e318b4);
\n color: white;
\n border-radius: 9px 2px 9px 2px;
\n background-repeat: no-repeat;
\n background-position: center;
\n background-size: cover;
\n height: 18px;
\n line-height: 18px;
\n padding: 0 5px;
\n position: absolute;
\n right: 0;
\n top: -9px;
\n font-size: 12px;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .btns-wrapper .exclusive-cntr .crown-step1 {
\n display: inline-block;
\n width: 13px;
\n height: 13px;
\n margin-right: 3px;
\n margin-bottom: -1px;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .upload-file-type {
\n font-size: 16px;
\n color: #33353B;
\n font-weight: bold;
\n margin-top: 8px;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .upload-file-tips {
\n font-size: 12px;
\n color: #60646F;
\n margin-top: 7px;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .upload-file-desc {
\n font-size: 12px;
\n color: #60646F;
\n font-weight: 300;
\n margin-top: 10px;
\n line-height: 16px;
\n width: 140px;
\n
}\n.step1Dialog .pleaseUpload .uploadcloud .upload-file-desc-pic {
\n margin-top: 16px;
\n
}\n.step1Dialog .pleaseUpload .uploadbtntext {
\n margin-top: 30px;
\n
}\n.step1Dialog .popupwindows .windowContents {
\n padding-bottom: 20px;
\n height: auto;
\n margin-top: -10px;
\n height: auto !important;
\n
}\n.step1Dialog .contentsWrapper::after {
\n height: 0px;
\n
}\n.step1Dialog button.btn {
\n text-indent: 0px;
\n text-align: center;
\n border-radius: 2px;
\n margin: 0;
\n padding: 0;
\n width: 100%;
\n
}\n.importCADGuideWindow.popupWindowOuter .popupwindows {
\n box-sizing: border-box !important;
\n overflow: hidden !important;
\n
}\n.importCADGuideWindow.popupWindowOuter .popupwindows .windowContents {
\n border-radius: 8px;
\n padding: 0px 5px !important;
\n height: 100% !important;
\n margin-top: 1px !important;
\n
}\n.importCADGuideWindow.popupWindowOuter .popupwindows .windowHeader {
\n height: 60px !important;
\n line-height: 60px !important;
\n
}\n.importCADGuideWindow.popupWindowOuter .popupwindows .windowHeader .title {
\n margin-left: 20px;
\n
}\n.importCADGuideWindow.popupWindowOuter .popupwindows .windowHeader .popupwindow-close-btn {
\n right: 45px !important;
\n
}\n.importCADGuideWindow.popupWindowOuter .popupwindows .import-cad-content {
\n margin-top: 0px !important;
\n display: flex;
\n flex-direction: column;
\n
}\n.importCADGuideWindow.popupWindowOuter .popupwindows .import-cad-content .import-cad-carousel {
\n height: 423px !important;
\n
}\n.importCADGuideWindow.popupWindowOuter .popupwindows .import-cad-content > .import-cad-btn {
\n background-color: #396EFE !important;
\n height: 46px;
\n width: auto;
\n margin-top: 16px;
\n font-size: 18px;
\n text-align: center;
\n align-self: center;
\n
}\n.importCADGuideWindow.popupWindowOuter .popupwindows .import-cad-content > .import-cad-btn:active {
\n background-color: #305DD7 !important;
\n
}\n.selectLayer {
\n padding-left: 60px;
\n padding-right: 60px;
\n text-align: right;
\n overflow-y: visible;
\n
}\n.selectLayer::after {
\n height: 0px;
\n
}\n.selectLayer .selectLayerButton {
\n text-indent: 0px;
\n width: auto;
\n padding-left: 18px;
\n padding-right: 18px;
\n margin-top: 22px;
\n
}\n.selectLayer .description {
\n padding-bottom: 22px;
\n text-align: left;
\n padding-top: 15px;
\n color: #808080;
\n
}\n.selectLayer #layersDropdown {
\n width: 100%;
\n padding-right: 0;
\n
}\n.selectLayer #layersDropdown button {
\n width: 100%;
\n padding-right: 0;
\n
}\n.selectLayer #layersDropdown .caret {
\n float: right;
\n margin-top: 14.5px;
\n margin-right: 8px;
\n
}\n.selectLayer #layersDropdown .utext {
\n margin-left: 0px;
\n
}\n.selectLayer #layersDropdown ul {
\n box-sizing: border-box;
\n width: 282px;
\n height: 136px;
\n
}\n.selectLayer #layersDropdown ul li a {
\n color: #808080;
\n
}\n.selectLayerWindow .popupwindows .windowContents {
\n overflow: visible;
\n padding-bottom: 0px;
\n
}\n.selectLayerWindow .contentsWrapper::after {
\n height: 20px;
\n
}\n.errorDialog .contentsWrapper {
\n padding: 20px;
\n
}\n.errorDialog .contentsWrapper .failContent {
\n font-size: 15px;
\n text-align: left;
\n line-height: 18px;
\n padding-top: 15px;
\n padding-bottom: 22px;
\n padding-left: 30px;
\n padding-right: 30px;
\n
}\n.errorDialog .contentsWrapper .failContent p {
\n color: #000;
\n font-size: 15px;
\n font-weight: normal;
\n margin-top: 10px;
\n
}\n.errorDialog .contentsWrapper .failContent ul {
\n color: #808080;
\n margin-top: 20px;
\n list-style-type: disc;
\n list-style-position: inside;
\n
}\n.errorDialog .contentsWrapper::after {
\n height: 0px;
\n
}\n.errorDialog .contentsWrapper .popupwindows .windowContents {
\n padding-bottom: 15px;
\n
}\n.errorDialog .footerbuttons {
\n padding-left: 30px;
\n padding-right: 30px;
\n display: flex;
\n flex-direction: row;
\n justify-content: flex-end;
\n
}\n.errorDialog .footerbuttons button {
\n text-indent: 0px;
\n text-align: center;
\n margin-left: 5px;
\n width: 100px;
\n
}\n.choose_file_type_text {
\n margin-bottom: 10px;
\n color: #33353B;
\n font-weight: 300;
\n font-size: 14px;
\n display: flex;
\n justify-content: space-between;
\n align-items: center;
\n line-height: 18px;
\n
}\n.choose_file_type_text .upload_head {
\n display: inline-block;
\n
}\n.choose_file_type_text .question_mark {
\n color: #396EFE;
\n font-weight: normal;
\n cursor: pointer;
\n
}\n.choose_file_type_text .question_mark .question_text {
\n -webkit-user-select: none;
\n -moz-user-select: none;
\n user-select: none;
\n
}\n#contextmenuforunderlay {
\n background-color: #ffffff;\n border: 1px solid #e3e3e3;\n padding: 14px;\n position: absolute;\n width: 28px;\n cursor: pointer;\n display: none;\n
}\n#contextmenuforunderlay .icons {
\n cursor: pointer;\n display: block;\n height: 28px;\n width: 28px;\n
}\n.popupcontainer #improtDWGFailDialog {
\n position: absolute;\n height: 250px;\n width: 450px;\n top: 50%;\n left: 50%;\n margin-left: -250px;\n margin-top: -300px;\n padding: 0;\n border: 0;\n font-size: 100%;\n outline: 0;\n box-sizing: content-box;\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper {
\n position: relative;\n z-index: 3005;\n display: flex;\n align-items: center;\n justify-content: center;\n flex-direction: column;\n width: 450px;\n height: 250px;\n background-color: transparent;\n box-sizing: border-box !important;\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowHeader {
\n display: flex;\n align-items: center;\n justify-content: center;\n width: 450px;\n border-top-left-radius: 5px;\n border-top-right-radius: 5px;\n font-size: 22px;\n background-color: #ffffff;\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowHeader .closeBtn {
\n border-left: 0;\n width: 10px;\n height: 10px;\n color: #333;\n float: right;\n line-height: 30px;\n position: absolute;\n top: 13px;\n transform: translateY(-50%);
\n font-weight: normal;
\n right: 15px;
\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowHeader .closeBtn a {
\n color: #666;
\n font-size: 18px;
\n cursor: pointer;
\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowContent {
\n display: flex;
\n align-items: center;
\n justify-content: center;
\n flex-direction: column;
\n width: 450px;
\n background-color: #f7f7f7;
\n color: #a7a7a7;
\n font-size: 15px;
\n border-bottom-left-radius: 5px;
\n border-bottom-right-radius: 5px;
\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowContent .contentWrapper {
\n width: 450px;
\n height: calc(100% - 80px);
\n display: flex;
\n flex-direction: column;
\n align-items: flex-start;
\n padding: 20px 20px 0px 20px;
\n box-sizing: border-box;
\n font-weight: normal;
\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowContent .contentWrapper .tips {
\n display: flex;
\n align-items: center;
\n justify-content: flex-start;
\n font-size: 15px;
\n color: black;
\n text-align: left;
\n margin-bottom: 20px;
\n line-height: 22px;
\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowContent .contentWrapper .contact {
\n display: flex;
\n align-items: center;
\n justify-content: flex-start;
\n font-size: 10px;
\n color: black;
\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowContent .footerWrapper {
\n display: flex;
\n align-items: center;
\n justify-content: flex-end;
\n width: 450px;
\n height: 80px;
\n background-color: transparent;
\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowContent .footerWrapper .footerbuttons {
\n display: flex;
\n align-items: center;
\n justify-content: flex-end;
\n margin-right: 50px;
\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowContent .footerWrapper .footerbuttons .normalBtn {
\n width: -moz-fit-content;
\n width: fit-content;
\n padding: 0px 10px 0px 10px;
\n font-size: 16px;
\n box-shadow: none;
\n border-radius: 0px;
\n display: inline-block;
\n margin-bottom: 0px;
\n font-weight: normal;
\n vertical-align: middle;
\n text-align: center;
\n border-radius: 2px;
\n cursor: pointer;
\n margin-left: 40px;
\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowContent .footerWrapper .footerbuttons .normalBtn-primary {
\n background-color: #4d9bd6 !important;
\n color: #fff;
\n border: 1px solid #4d9bd6 !important;
\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowContent .footerWrapper .footerbuttons .normalBtn-primary:hover {
\n border: 1px solid #3085c4 !important;
\n background-color: #2e92de !important;
\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowContent .footerWrapper .footerbuttons .normalBtn-default {
\n background-color: #fff !important;
\n border: 1px solid #d9dbdf !important;
\n color: #333;
\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowContent .footerWrapper .footerbuttons .normalBtn-default:hover {
\n border: 1px solid #2e92de !important;
\n
}\n.popupcontainer #improtDWGFailDialog .windowWrapper .windowContent .footerWrapper .footerbuttons .normalBtn-hidden {
\n display: none;
\n
}\n.popupcontainer #improtDWGFailDialog .popupoverlay {
\n background-color: rgba(0, 0, 0, 0.3);
\n height: 100%;
\n left: 0;
\n position: fixed;
\n top: 0;
\n width: 100%;
\n z-index: 3004;
\n
}\n.calculatewholebrick .popupoverlay {
\n background-color: rgba(0, 0, 0, 0);
\n
}\n.calculatewholebrick .md-overlay {
\n background-color: rgba(0, 0, 0, 0);
\n
}\n.image-ruler {
\n display: block;
\n
}\n.image-ruler input {
\n border: 1px solid #fff;
\n
}\n.image-ruler .image-ruler-wrapper {
\n height: 30px;
\n left: 0px;
\n position: fixed;
\n top: 0px;
\n width: 180px;
\n z-index: 1002;
\n
}\n.image-ruler .image-ruler-wrapper .image-ruler-orth-line {
\n -ms-transform: translateX(-50%);
\n left: 50%;
\n position: absolute;
\n top: -6px;
\n transform: translateX(-50%);
\n width: 10000px;
\n border: 0.5px solid #0ae6e6;
\n pointer-events: none;
\n display: none;
\n
}\n.image-ruler .image-ruler-wrapper .line-segment-wrapper {
\n pointer-events: none;
\n
}\n.image-ruler .image-ruler-wrapper .line-segment-wrapper .line-segment {
\n background: #19191e;
\n box-sizing: border-box;
\n height: 1px;
\n left: 0;
\n position: absolute;
\n top: 64px;
\n width: 100%;
\n z-index: 1;
\n
}\n.image-ruler .image-ruler-wrapper .line-segment-wrapper .line-segment-head {
\n width: 5px;
\n height: 5px;
\n border: 1px solid #fff;
\n background-color: #19191e;
\n position: absolute;
\n top: 62px;
\n z-index: 2;
\n
}\n.image-ruler .image-ruler-wrapper .line-segment-wrapper .line-segment-head-start {
\n left: -3px;
\n width: 5px;
\n height: 5px;
\n border: 1px solid #fff;
\n background-color: #19191e;
\n position: absolute;
\n top: 62px;
\n z-index: 2;
\n
}\n.image-ruler .image-ruler-wrapper .line-segment-wrapper .line-segment-head-end {
\n right: -3px;
\n width: 5px;
\n height: 5px;
\n border: 1px solid #fff;
\n background-color: #19191e;
\n position: absolute;
\n top: 62px;
\n z-index: 2;
\n
}\n.image-ruler .image-ruler-wrapper .line-segment-wrapper .line-segment-head-line {
\n width: 1px;
\n height: 12px;
\n background: #19191e;
\n position: absolute;
\n bottom: 5px;
\n
}\n.image-ruler .image-ruler-wrapper .line-segment-wrapper .line-segment-head-start-line {
\n left: 2px;
\n width: 1px;
\n height: 12px;
\n background: #19191e;
\n position: absolute;
\n bottom: 5px;
\n
}\n.image-ruler .image-ruler-wrapper .line-segment-wrapper .line-segment-head-end-line {
\n right: 2px;
\n width: 1px;
\n height: 12px;
\n background: #19191e;
\n position: absolute;
\n bottom: 5px;
\n
}\n.image-ruler .image-ruler-wrapper .length-input-control {
\n box-sizing: border-box;
\n border-radius: 2px;
\n background: #fff;
\n height: 24px;
\n text-align: right;
\n left: 50%;
\n margin-left: -34px;
\n z-index: 3;
\n top: 52px;
\n
}\n.image-ruler .image-ruler-wrapper .length-input-control .input-wrapper {
\n width: 65px;
\n
}\n.image-ruler .image-ruler-wrapper .length-input-control .input-wrapper .input {
\n width: 45px;
\n
}\n.image-ruler .image-ruler-wrapper .length-input-control .input-wrapper .arrow-group {
\n background: #fff;
\n
}\n.image-ruler .image-ruler-wrapper .image-ruler {
\n background: url(" + i(n(214878)) + ") repeat-x;
\n box-sizing: border-box;
\n cursor: move;
\n height: 30px;
\n left: 0;
\n position: absolute;
\n top: 0px;
\n width: 100%;
\n border: 1px solid #327dff;
\n
}\n.image-ruler .image-ruler-wrapper .image-ruler:hover {
\n background: url(" + i(n(856805)) + ") repeat-x;
\n
}\n.image-ruler .image-ruler-wrapper .anchors-wrapper .anchor-line {
\n width: 1px;
\n height: 54px;
\n background: #327dff;
\n position: absolute;
\n bottom: -22px;
\n z-index: -1;
\n
}\n.image-ruler .image-ruler-wrapper .anchors-wrapper .anchor-start {
\n left: -6px;
\n
}\n.image-ruler .image-ruler-wrapper .anchors-wrapper .anchor-start .anchor-start-line {
\n left: 5px;
\n width: 1px;
\n height: 54px;
\n background: #327dff;
\n position: absolute;
\n bottom: -22px;
\n z-index: -1;
\n
}\n.image-ruler .image-ruler-wrapper .anchors-wrapper .anchor {
\n background: #fff;
\n border: 1px solid #19191e;
\n border-radius: 50%;
\n box-sizing: border-box;
\n cursor: move;
\n height: 12px;
\n position: absolute;
\n top: 9px;
\n width: 12px;
\n
}\n.image-ruler .image-ruler-wrapper .anchors-wrapper .anchor:hover {
\n border: 1px solid #6bc2fd !important;
\n
}\n.image-ruler .image-ruler-wrapper .anchors-wrapper .anchor-end {
\n right: -6px;
\n
}\n.image-ruler .image-ruler-wrapper .anchors-wrapper .anchor-end .anchor-end-line {
\n right: 5px;
\n width: 1px;
\n height: 54px;
\n background: #327dff;
\n position: absolute;
\n bottom: -22px;
\n z-index: -1;
\n
}\n.image-ruler .image-ruler-btns {
\n display: flex;
\n justify-content: center;
\n align-items: center;
\n position: fixed;
\n bottom: 74px;
\n height: 64px;
\n width: 100%;
\n
}\n.image-ruler .image-ruler-btns .building-area {
\n position: relative;
\n display: flex;
\n justify-content: left;
\n align-items: center;
\n padding: 0 16px;
\n height: 64px;
\n margin-left: 4px;
\n
}\n.image-ruler .image-ruler-btns .building-area .area-tip {
\n margin-right: 10px;
\n font-family: PingFangSC-Regular;
\n color: #78787D;
\n font-size: 12px;
\n
}\n.image-ruler .image-ruler-btns .building-area .homestyler-numberinput.homestyler-ui-components .homestyler-numberinput-wrap.light .homestyler-numberinput-input.building-area-input {
\n width: 64px;
\n
}\n.image-ruler .image-ruler-btns .building-area .homestyler-ui-components.homestyler-popover-item.underlay-img-tool-rip {
\n padding: 4px 0;
\n background: #396EFE;
\n border-radius: 8px;
\n width: 270px;
\n
}\n.image-ruler .image-ruler-btns .building-area .homestyler-ui-components.homestyler-popover-item.underlay-img-tool-rip .homestyler-popover-content .tool-tip-area {
\n display: flex;
\n color: #ffffff;
\n justify-content: space-around;
\n
}\n.image-ruler .image-ruler-btns .building-area .homestyler-ui-components.homestyler-popover-item.underlay-img-tool-rip .homestyler-popover-content .tool-tip-area .tool-tip-title {
\n margin-right: 12px;
\n
}\n.image-ruler .image-ruler-btns .building-area .homestyler-ui-components.homestyler-popover-item.underlay-img-tool-rip .homestyler-popover-content .tool-tip-area .hsc-iconfont-view {
\n height: 16px;
\n
}\n.image-ruler .image-ruler-btns .building-area .homestyler-ui-components.homestyler-popover-item.underlay-img-tool-rip .homestyler-popover-caret {
\n border-color: transparent transparent #396EFE;
\n right: 35px;
\n
}\n.image-ruler .image-ruler-btns button {
\n width: 160px;
\n height: 46px;
\n box-sizing: border-box;
\n font-size: 18px;
\n font-weight: bold;
\n margin: 0 9px;
\n
}\n.image-ruler .image-ruler-btns button:first-child {
\n margin: 0px 7px 0px 0px;
\n
}\n.image-ruler .image-ruler-btns button:last-child {
\n margin: 0px 0px 0px 7px;
\n
}\n.image-ruler .image-ruler-btn-container {
\n display: flex;
\n justify-content: center;
\n align-items: center;
\n height: 64px;
\n padding: 0px 16px;
\n border-radius: 10px;
\n background: #ffffff;
\n box-shadow: 0px -10px 50px 0px rgba(0, 0, 0, 0.3);
\n
}\n.image-ruler .image-ruler-btn-container .building-area-container {
\n display: inline-block;
\n
}\n.global-en.step1Dialog .pleaseUpload .uploadcloud .btns-wrapper .exclusive-cntr {
\n background-image: url(" + i(n(782784)) + ");
\n color: #1C1C1C;
\n
}\n", ""])
}
