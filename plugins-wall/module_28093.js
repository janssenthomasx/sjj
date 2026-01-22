/**
 * Module: module_28093
 * Original ID: 28093
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(796219)),
    o = i(n(420799)),
    r = i(n(751224)),
    l = i(n(684190)),
    s = i(n(999944)),
    c = i(n(126007)),
    u = i(n(474653)),
    d = i(n(690294)),
    p = i(n(797560)),
    g = n(898170),
    h = n(572940),
    f = n(702598),
    m = n(606555),
    v = n(559250),
    y = n(500992);
    n(121266);
    var A,
    C = n(220642),
    S = n(596295),
    w = i(n(81197)),
    _ = i(n(655177)),
    M = i(n(893991)),
    b = n(758154),
    P = n(518193),
    x = n(635589);

    function E(e, t) {

        var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
        if (!n) {

            if (Array.isArray(e)  ||  (n = function(e, t) {

                if (e) {

                    if ("string"  ==  typeof e) return k(e, t);
                    var n = {
                    }.toString.call(e).slice(8, -1);
                return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? k(e, t) : void 0
            }
    }(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

    n  &&  (e = n);
    var i = 0,
    a = function() {
    };
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function k(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function H(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function T(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? H(Object(n), !0).forEach((function(t) {

        (0, p.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : H(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function I(e, t, n) {

    return t = (0, u.default)(t),
    (0, c.default)(e, R() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function R() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (R = function() {

    return !!e
})()
}
var F = {

    en_US: ["import_guide_step_1",
        "import_guide_step_2",
        "import_guide_step_3",
        "import_guide_step_4",
        "import_guide_step_5"],
    ru_RU: ["import_guide_step_1",
        "import_guide_step_2",
        "import_guide_step_3",
        "import_guide_step_4",
        "import_guide_step_5"],
    zh_CN: ["import_guide_step_1",
        "import_guide_step_2",
        "import_guide_step_3",
        "import_guide_step_4"]
},
L = n(518022),
D = P.HSApp.Util.Core.define("hsw.plugin.underlayimg"),
B = "importcad-userguidereaded",
W = {

    eSpaceTooSmall: "eSpaceTooSmall",
    emptyModelSpace: "emptyModelSpace",
    eFloorplanIsBlock: "eFloorplanIsBlock",
    exceedSizeLimit: "exceedSizeLimit",
    eNotImplementedYet: "eNotImplementedYet",
    eBadDwgHeader: "eBadDwgHeader",
    eDwgNeedsRecovery: "eDwgNeedsRecovery",
    eFloorplanTooSmallOrIsBlock: "eFloorplanTooSmallOrIsBlock",
    eExecuteTimeout: "eExecuteTimeout",
    noLayerFound: "noLayerFound",
    eLinesNotSupported: "eLinesNotSupported",
    unknown: "unknown",
    eUnitAutoConverted: "eUnitAutoConverted",
    eDwgOpenFailed: "eDwgOpenFailed",
    eDwgExecutionFailed: "eDwgExecutionFailed",
    eAIRecognitionFailed: "eAIRecognitionFailed",
    eSpaceTooLarge: "eSpaceTooLarge",
    eJobCreationFailed: "eJobCreationFailed",
    eHttpRequestFailed: "eHttpRequestFailed",
    ePollingTimeOut: "ePollingTimeOut"
},
U = (A = {
}, (0, p.default)((0, p.default)((0, p.default)((0, p.default)((0, p.default)((0, p.default)((0, p.default)((0, p.default)((0, p.default)((0, p.default)(A, W.eSpaceTooSmall, "plugin_cadunderlay_errordialog_reason0"), W.emptyModelSpace, "plugin_cadunderlay_errordialog_reason0"), W.eFloorplanIsBlock, "plugin_cadunderlay_errordialog_reason0"), W.exceedSizeLimit, "plugin_cadunderlay_errordialog_reason1"), W.eNotImplementedYet, "plugin_cadunderlay_errordialog_reason2"), W.eBadDwgHeader, "plugin_cadunderlay_errordialog_reason5"), W.eDwgNeedsRecovery, "plugin_cadunderlay_errordialog_reason5"), W.eFloorplanTooSmallOrIsBlock, "plugin_cadunderlay_errordialog_reason6"), W.eExecuteTimeout, "plugin_cadunderlay_errordialog_reason7"), W.noLayerFound, "plugin_cadunderlay_errordialog_reason7"), (0, p.default)((0, p.default)((0, p.default)((0, p.default)((0, p.default)((0, p.default)((0, p.default)((0, p.default)((0, p.default)((0, p.default)(A, W.eLinesNotSupported, "plugin_cadunderlay_errordialog_reason7"), W.unknown, "plugin_cadunderlay_errordialog_reason7"), W.eUnitAutoConverted, "plugin_cadunderlay_errordialog_reason14"), W.eDwgOpenFailed, "plugin_cadunderlay_errordialog_reason15"), W.eDwgExecutionFailed, "plugin_cadunderlay_errordialog_reason16"), W.eAIRecognitionFailed, "plugin_cadunderlay_errordialog_reason17"), W.eSpaceTooLarge, "plugin_cadunderlay_errordialog_reason18"), W.eJobCreationFailed, "plugin_cadunderlay_errordialog_reason19"), W.eHttpRequestFailed, "plugin_cadunderlay_errordialog_reason20"), W.ePollingTimeOut, "plugin_cadunderlay_errordialog_reason21")),
O = [W.eSpaceTooSmall,
    W.emptyModelSpace,
    W.eFloorplanIsBlock,
    W.exceedSizeLimit,
    W.eNotImplementedYet,
    W.eBadDwgHeader,
    W.eDwgNeedsRecovery,
    W.eFloorplanTooSmallOrIsBlock,
    W.eUnitAutoConverted,
    W.eDwgOpenFailed,
    W.eSpaceTooLarge];

function N(e) {

    if (O.indexOf(e), e) return -1  ! ==   O.indexOf(e) ? "product_error" : "sys_error"
}
var z,
V,
G = function() {

    return P.HSApp.App.getApp().pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin").checkEnterRights("multistory").then((function(e) {

        return e ? e.amount : 0
    }))
},
j = function(e) {

    function t() {

        var e;
        return (0, l.default)(this, t),
        (e = I(this, t, [{

                name: "Upload UnderLay Image plugin",
                description: "Upload UnderLay Image plugin.",
                dependencies: [HSFPConstants.PluginType.Welcome]
            }])).selected = void 0,
    e.signalStatusChanged = void 0,
    e.signalImportSucceeded = void 0,
    e._signalHook = void 0,
    e.welcomePlugin = void 0,
    e.selected = !1,
    e.signalImportSucceeded = new x.HSCore.Util.Signal(e),
    e.signalStatusChanged = new x.HSCore.Util.Signal(e),
    e._signalHook = new x.HSCore.Util.SignalHook(e),
    e
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            var n = this;
            D.UI.init({

                context: e,
                signalImportSucceeded: this.signalImportSucceeded
            }), D.UI.selectionMgr = e.app.floorplan.selectionManager, this.welcomePlugin = t[HSFPConstants.PluginType.Welcome], P.HSApp.Util.Url.getQueryStrings().assetId ? this._signalHook.listen(e.app.signalDocumentOpened, (function() {

            e.app.designMetadata.get("designId")  &&  n.autoImportImageToFP()
        })) : this.autoImportImageToFP()
}
}, {

key: "signalHook",
get: function() {

    return this._signalHook
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "LoadWebImage",
value: function(e) {

    D.UI.imgurl = e, D.UI.rotate = 0, D.UI.showStep2()
}
}, {

key: "autoImportImageToFP",
value: function(e, t, n) {

    var i = P.HSApp.Util.Url.getQueryStrings(),
    a = e  ||  i.actionType  ||  "",
    o = t  ||  i.importUrl  ||  "",
    r = n  ||  i.importArea  ||  "";
    "importImg"   == =  a  &&  (this.welcomePlugin.setShowWelcome(!1), o ? (D.UI.imgurl = o, D.UI.rotate = 0, D.UI.isAiDraw = !0, D.UI.onAutoDrawFloorPlan(parseFloat(r)  ||  0)) : hsw.plugin.underlayimg.UI.start())
}
}, {

key: "importCADUnderlay",
value: function(e, t) {

    D.UI.importCADUnderlay([e], t)
}
}, {

key: "importCADUnderlayFromUrl",
value: function(e) {

    return D.UI.importCADUnderlayFromUrl(e)
}
}, {

key: "isSettingUnderlay",
value: function() {

    return D.UI.isSettingUnderlay
}
}, {

key: "updateStatus",
value: function(e) {

    this.signalStatusChanged.dispatch({

        status: e
    })
}
}, {

key: "setImageAutoRecognitionOnce",
value: function(e) {

    D.UI.setImageAutoRecognitionOnce(e)
}
}])
}(P.HSApp.Plugin.IPlugin);
P.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.UnderlayImg, j),
D.UI = {

    app: void 0,
    lockunderlay: 1,
    cmdMgr: void 0,
    imgurl: void 0,
    image: void 0,
    data: void 0,
    errorDialog: void 0,
    selectedLayer: void 0,
    dropdown: void 0,
    selectedPng: void 0,
    hasMultipleImages: !1,
    subGroup: void 0,
    imgNormalURL: void 0,
    imgMiniArr: void 0,
    dwgJsonUrl: void 0,
    isAiDraw: !1,
    rulerControl: void 0,
    img2meterRatio: void 0,
    cropperWidth: 1e3,
    cropperHeight: 1e3,
    isSettingUnderlay: !1,
    idImg2fpScale: !1,
    isMembership: !1,
    bImageAutoRecognitionOnce: !1,
    designDatas: void 0,
    addContinueType: !1,
    init: function(e) {

        var t = e.context,
        n = e.signalImportSucceeded;
        this.app = P.HSApp.App.getApp(),
        this.cmdMgr = this.app.cmdManager,
        this.context = t,
        this.signalImportSucceeded = n,
        this.startSignal = new x.HSCore.Util.Signal;
        var i = this;
        getXMLResource(L, (function(e) {

            i.initAfterLoadXml(e)
        }), ".underlayWd")
},
initRuler: function() {

    ReactDOM.render(React.createElement(g.Ruler, {

        data: {

            callback: this.onCloseRuler.bind(this)
        },
    ref: function(e) {

        D.UI.rulerControl = e
    }
}), document.querySelector("#ImageScaleRuler")),
D.UI.rulerControl.hide()
},
initAfterLoadXml: function(e) {

    var t = this;
    t.uiXml = e;
    var n = t.uiXml.find("#underLayImageWindow"),
    i = t.uiXml.find("#underlaylayer"),
    a = t.uiXml.find("#ImageScaleRuler");
    $("body").append(i),
    $("body").append(n),
    $("body").append(a),
    t.initRuler(),
    D.UI.fillStringInHtml(),
    D.UI.initEvents()
},
fillStringInHtml: function() {

    var e = $("#underLayImageWindow");
    e.find(".windowheader .title").html(ResourceManager.getString("plugin_imageunderlay_title")),
    e.find(".inWindowlist .pblock1").html(ResourceManager.getString("plugin_imageunderlay_step1_text")),
    e.find(".inWindowlist .pblock2 span.text").html(ResourceManager.getString("plugin_imageunderlay_step2_text")),
    e.find(".inWindowlist .pblock2 .errormsg").html(ResourceManager.getString("plugin_imageunderlay_enter_errormsg")),
    e.find(".imgcontroller li.zoomin").attr("title", ResourceManager.getString("plugin_underlay_tooltip_zin")),
    e.find(".imgcontroller li.zoomout").attr("title", ResourceManager.getString("plugin_underlay_tooltip_zout")),
    e.find(".imgcontroller li.fitimg").attr("title", ResourceManager.getString("plugin_underlay_tooltip_fit")),
    ResourceManager.injectSVGImage("#underLayImageWindow .svgpoint")
},
updatePosition: function() {

    var e = $(window).width(),
    t = $("#underLayImageWindow"),
    n = $("#underLayImageWindow .selectedImage"),
    i = $("#underLayImageWindow .windowheader"),
    a = $("#underLayImageWindow .windowfooter"),
    o = t.width(),
    r = $(window).height(),
    l = t.height();
    if (r < 770) {

        var s = r - 312;
        i.height(),
        a.height();
        n.height(s)
    }
t.height(l).css({

    left: (e - o) / 2,
    top: (r - l) / 2
})
},
setImageAutoRecognitionOnce: function(e) {

    this.bImageAutoRecognitionOnce = e
},
start: function(e, t) {

    var n = this,
    i = P.HSApp.App.getApp(),
    a = i.floorplan;
    if (e) {

        var o = P.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin");
        o.execteActionWithCheckSavingStatus((function() {

            var e = document.getElementById("totalOverlay");
            e  &&  (e.style.display = "none"), i.clearAutoSave(), onNewDocument(), o.OpenDesignHandler.emptyUrlPath(), n.openUnderlayWindow(t)
        }))
} else {

var r = n.hasContentInFloorplan(a),
l = Object.values(i.floorplan.scene.layers).length > 3;
if (i.cmdManager.cancel(), r  ||  l) MessageBox.create(ResourceManager.getString("plugin_imageunderlay_confirmmsg"), [ResourceManager.getString("cancel"), ResourceManager.getString("plugin_imageunderlay_confirmok")], 1, {

    title: ResourceManager.getString("plugin_imageunderlay_confirmtitle")
}).show((function(e) {

0   == =  e ? (D.UI.replaceFloorplanCallback(), D.UI.openUnderlayWindow(t)) : window.DEBUG  &&  1   == =  e  &&  D.UI.openUnderlayWindow(t)
}));
else n.openUnderlayWindow(t);
this.startSignal.dispatch()
}
},
hasContentInFloorplan: function(e) {

    return e instanceof x.HSCore.Model.Floorplan ? !!e.scene.activeLayer.underlay  ||  Object.keys(e.scene.activeLayer.children).length > 0 : !!e.scene.activeLayer.underlay  ||  Object.keys(e.children).length  >=  1
},
initEvents: function() {

    var e,
    t = this,
    n = function() {

        clearTimeout(e),
        $("#underLayImageWindow .controllerbar").addClass("hidden")
    };
$("#underLayImageWindow .selectedImage").on("mouseleave", n),
$("#underLayImageWindow .controllerbar").on("mouseenter", (function() {

    $(this).removeClass("hidden")
})),
$("#underLayImageWindow .uploadedFile").on("mouseenter", (function() {

    var t = $("#underLayImageWindow .controllerbar");
    t.hasClass("hidden")  &&  (e = setTimeout((function() {

        t.removeClass("hidden")
    }), 200))
})).on("mouseleave", n),
$(".imgcontroller li").hover((function() {

    $(this).addClass("hover")
}), (function() {

$(this).removeClass("hover")
}));
var i = function() {

    var e = (0, r.default)(a.default.mark((function e(n) {

        var i;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (n.preventDefault(), t.step1Dialog  &&  t.step1Dialog.close(), t.importCADWindow  &&  t.importCADWindow.close(), !((i = Object.values(n.target.files)).length > 0  &&  i.length  <=  10)) {

                    e.next = 2;
                    break
                }
            return e.next = 1, t.importCADUnderlay(i, t.isMembership);
            case 1:
            n.target.value = "", t.app.userTrackLogger.push("import.Floorplan", {

                type: "cad",
                description: "开始用".concat(i.reduce((function(e, t) {

                    return e  +=  t.name, e  +=  "/"
                }), ""), "cad文件导入户型图!"),
            group: HSFPConstants.LogGroupTypes.ImportOperation
        }, {

        triggerType: "start"
    }), e.next = 3;
break;
case 2:
i.length > 10  &&  LiveHint.show(ResourceManager.getString("plugin_cad_layer_exceedfilenumber"), void 0, (function() {

    LiveHint.hide()
}), {

canclose: !0
});
case 3:
case "end":
return e.stop()
}
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}();
$("#underlayImg").on("change", (function(e) {

    e.preventDefault(), t.step1Dialog  &&  t.step1Dialog.close();
    var n = e.target.files[0];
    n  &&  (t.currentPNGFile = n, t.importImgUnderlay(n), e.target.value = "", t.app.userTrackLogger.push("import.Floorplan", {

        type: "img",
        description: "开始导入一张格式为".concat(n.type, "图片"),
        group: HSFPConstants.LogGroupTypes.ImportOperation
    }, {

    triggerType: "start"
}))
})),
$("#underlayImg").on("cancel", this._onUploadImageFileCancel.bind(this)),
$("#underlayCAD").on("change", i),
$(".underlayimage .delete").unbind("click").bind("click", (function(e) {

    if (D.UI.lockunderlay) {

        var t = D.UI.cmdMgr,
        n = t.createCommand(HSFPConstants.CommandType.UpdateUnderlay);
        t.execute(n), t.receive("removeunderlay", {
        }), t.complete()
}
})),
$(".underlayimage .lock").unbind("click").bind("click", (function(e) {

    D.UI.undateLockStatus($(this))
})),
$("#underLayImageWindow .displayunit").hover((function() {

    $(this).addClass("hover")
}), (function() {

$(this).removeClass("hover")
})),
$("#underLayImageWindow .displayunit").html(D.Util.getDisplayUnit())
},
_onUploadImageFileCancel: function() {

    this._updatePluginStatus("uploadImgFileCancel")
},
showStep2: function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    n = arguments.length > 1 ? arguments[1] : void 0,
    i = "underLayImageWindow ui-upgrade-popwindow ".concat(t ? "underLayImageWindow-hidden" : ""),
    a = {

        contents: React.createElement(v.AreaCropper, {

            NS: D,
            onApplyUnderlay: this.onApplyUnderlay.bind(this)
        }),
    headerName: ResourceManager.getString("plugin_imageunderlay_title"),
    className: i,
    winwidth: 900,
    winheight: 590,
    cancelcall: function() {

        e.closeUnderlayWindow(),
        e.app.userTrackLogger.push("import.Floorplan", {

            type: "img",
            validOperation: !1,
            description: "用户主动取消户型绘制操作!",
            group: HSFPConstants.LogGroupTypes.ImportOperation
        }, {

        triggerType: "end"
    })
}
};
this.underLayImageWindow = P.HSApp.UI.PopupWindowBuilder.showWindow(a),
t  &&  (this.app.userTrackLogger.push("auto.import.Floorplan", {

    description: "自动识别功能：不需要交互，自动执行下一步!"
}), setTimeout((function() {

n  &&  n()
}), 5e3))
},
hideStep2: function() {

    this.underLayImageWindow  &&  this.underLayImageWindow.close()
},
showCADFileSelector: function() {

    $("#underLayImageWindow #underlayCAD").click()
},
onUploadCADFileClicked: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
    if (P.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).hideHint(), e  &&  !this.isMembership) {

        var t = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
        return t  &&  t.showMarketModal("render", "multilayer_import_multilayer_upload"),
        P.HSApp.Util.EventTrack.instance().track(P.HSApp.Util.EventGroupEnum.MultiLayer, "3d_multilayer_import_multilayer_upload_click"),
        void this.step1Dialog.close()
    }
P.HSApp.Util.EventTrack.instance().track(P.HSApp.Util.EventGroupEnum.Toolbar, "toolbar_upload_cad_event"),
D.UI.guideReaded() ? D.UI.showCADFileSelector() : D.UI.showImportCADNewUserGuide()
},
onUploadPNGFileClicked: function() {

    P.HSApp.Util.EventTrack.instance().track(P.HSApp.Util.EventGroupEnum.Toolbar, "toolbar_upload_room_picture_event"),
    $("#underLayImageWindow #underlayImg").click(),
    P.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).hideHint()
},
onLayerSelected: function() {

    this.drawCADUnderlay(this.subGroup, this.image, this.selectedLayer)
},
getWindowHeight: function() {

    var e = 0;
    return window.innerHeight ? e = window.innerHeight : document.body  &&  document.body.clientHeight  &&  (e = document.body.clientHeight),
    document.documentElement  &&  document.documentElement.clientHeight  &&  (e = document.documentElement.clientHeight),
    e
},
selectPngClick: function(e) {

    (e.target.alt  ||  e.target.hasChildNodes())  &&  (this.selectedPng  &&  $(".pngSelectInner" + this.selectedPng).css("border", "1px solid transparent"), e.target.hasChildNodes() ? this.selectedPng = parseInt(e.target.firstChild.alt) : this.selectedPng = parseInt(e.target.alt), $(".pngSelectInner" + this.selectedPng).css("border", "2px solid #4D9BD6"))
},
getSelectedPngSpace: function(e) {

    return this.data.group["group" + (e + 1)].png_space
},
generateLayout: function(e) {

    var t = this;
    setTimeout((function() {

        try {

            t.autoBuildLayers(e)
        } catch (e) {

        LiveHint.hide(), e.errorType  ||  (e.errorType = {

            customErrorType: "build_wall_error"
        }), t.showCADUploadErrorDialog(e  &&  e.errorType ? e.errorType : {

        unknown: !0
    }), D.Util.logger.error("[importDWG] importCADUnderlay falied to generate wall");
var n = "[importDWG] importCADUnderlay falied to generate wall";
P.HSApp.App.getApp().errorLogger.push(n, {

    errorStack: new Error(n),
    description: n,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/underlayimg/underlayimg.tsx",
            functionName: "generateLayout()"
        }
}
})
}
P.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).refresh(void 0, {

    refreshStatusBar: !0
})
}), 1)
},
showSelectPngDialog: function() {

    var e = this,
    t = document.querySelector("#plugin-container"),
    n = document.getElementById("match-layer-dialog");
    if (t) {

        n  &&  t.removeChild(n);
        var i = document.createElement("div");
        i.id = "match-layer-dialog",
        n = t.appendChild(i);
        var a = this.selectPngResult;
        if (!a) {

            var o = this.getFileFloorPlanNameMap();
            a = this.recognizeResult.map((function(e, t) {

                var n = o.get(e.fileName),
                i = null  !=  n  &&  n.length ? n.shift() : void 0;
                return T(T({
                }, e), {
            }, {

            id: t,
            floorPlanName: i ? "户型".concat(i) : void 0,
            floorLayer: 1
        })
}))
}
ReactDOM.render(React.createElement(M.default, {

    lowestFloor: this.lowestFloor,
    highestFloor: this.highestFloor,
    fileList: a,
    onCommit: function(t) {

        var n = t.result,
        i = t.lowestFloor,
        a = t.highestFloor;
        e.lowestFloor = i, e.highestFloor = a, e.selectPngResult = n;
        var o = n.filter((function(e) {

            return e.selected
        }));
    D.UI.showLayerSettingDialog(o)
},
onCancel: function() {

    e.lowestFloor = 1, e.highestFloor = 1, e.selectPngResult = void 0, e._updatePluginStatus("cancelBuildFloorplan")
}
}), n)
}
},
getFileFloorPlanNameMap: function() {

    var e = new Map;
    return this.recognizeResult.forEach((function(t) {

        var n = t.fileName;
        if (n) {

            var i = e.get(n);
            if (i)
            if (i.length > 0) {

                var a = i[i.length - 1];
                i.push(a + 1)
            } else i.push(1), i.push(2);
        else e.set(n, [])
    }
})),
e
},
callUpdateDesign: function(e) {

    var t = P.HSApp.App.getApp(),
    n = t.floorplan,
    i = this.hasContentInFloorplan(n),
    o = Object.values(t.floorplan.scene.layers).length > 3;
    return "importImg"   == =  P.HSApp.Util.Url.getQueryStrings().actionType ? D.UI.replaceFloorplanCallback().then((function() {

        return {

            continue: !0
        }
})) : P.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin").callUpdateDesign({

key: e  ||  "import-design",
content: ResourceManager.getString("update_design_import_content")
}).then(function() {

var e = (0, r.default)(a.default.mark((function e(t) {

    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t.continue) {

                e.next = 1;
                break
            }
        return e.abrupt("return", t);
        case 1:
        if (!i  &&  !o) {

            e.next = 2;
            break
        }
    return e.next = 2, D.UI.replaceFloorplanCallback();
    case 2:
    return e.abrupt("return", t);
    case 3:
    case "end":
    return e.stop()
}
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}())
},
showStep1: function(e) {

    var t,
    n = this;
    $("input[name=underlayImg]").removeAttr("checked"),
    $("input[name=underlayCAD]").removeAttr("checked"),
    $("#underLayImageWindow #underlayImg").replaceWith($("#underLayImageWindow #underlayImg").val("").clone(!0)),
    $("#underLayImageWindow #underlayCAD").replaceWith($("#underLayImageWindow #underlayCAD").val("").clone(!0));
    var i = "cad"   == =  e,
    a = i ? "only_cad option_cadupload" : "option_cadupload",
    o = null   == =  (t = adskUser.checkBenefit("whiteLabel", "hidePriceFunction"))  ||  void 0   == =  t ? void 0 : t.useful,
    r = React.createElement("div", {

        className: "underlay-image-window-content"
    }, i ? void 0 : React.createElement("div", {

    className: "choose_file_type_text"
}, React.createElement("div", {

className: "upload_head"
}, ResourceManager.getString("plugin_imageunderlay_upload_head")), React.createElement("div", {

className: "question_mark",
onClick: function() {

    n._onCADImportHelpClicked()
}
}, React.createElement("div", {

className: "question_text"
}, ResourceManager.getString("plugin_cadunderlay_upload_cad_helps")))), React.createElement("div", {

className: "pleaseUpload"
}, i ? void 0 : React.createElement("div", {

className: "option_imageupload",
onClick: function(e) {

    e.stopPropagation(), n.onUploadPNGFileClicked()
}
}, React.createElement("div", {

className: "uploadcloud"
}, React.createElement("div", {

className: "uploadcloud-top"
}, React.createElement("div", {

id: "uploadPNGIcon",
className: "icon"
}), React.createElement("div", {

className: "desc-cntr"
}, React.createElement("div", {

className: "upload-file-type"
}, ResourceManager.getString("plugin_imageunderlay_upload_text")), React.createElement("div", {

className: "upload-file-tips"
}, "".concat(ResourceManager.getString("plugin_imageunderlay_upload_tips"), " ").concat(ResourceManager.getString("plugin_imageunderlay_upload_notes"))))), React.createElement("div", {

className: "btns-wrapper"
}, React.createElement(y.Button, {

className: "desc-cntr-btn primary img-upload",
type: "primary",
onClick: function(e) {

    e.stopPropagation(), n.onUploadPNGFileClicked()
}
}, React.createElement(y.SmartText, {

className: "btn-text"
}, ResourceManager.getString("plugin_feedback_upload")))))), React.createElement("div", {

className: a
}, React.createElement("div", {

className: "uploadcloud"
}, React.createElement("div", {

className: "uploadcloud-top"
}, React.createElement("div", {

id: "uploadCADIcon",
className: "icon"
}), React.createElement("div", {

className: "desc-cntr"
}, React.createElement("div", {

className: "upload-file-type"
}, ResourceManager.getString("plugin_cadunderlay_upload_text")), React.createElement("div", {

className: "upload-file-tips"
}, "".concat(ResourceManager.getString("plugin_cadunderlay_upload_tips"), " ").concat(ResourceManager.getString("plugin_cadunderlay_upload_notes"))))), React.createElement("div", {

className: "btns-wrapper"
}, React.createElement(y.Button, {

className: "desc-cntr-btn primary singlelayer",
type: "primary",
onClick: function() {

    n.onUploadCADFileClicked()
}
}, React.createElement(y.SmartText, {

className: "btn-text"
}, ResourceManager.getString("plugin_imageunderlay_upload_single_layer"))), !o  &&  React.createElement(y.Button, {

className: "desc-cntr-btn primary multilayer ".concat(this.isMembership ? "" : "disabled"),
type: "primary",
onClick: function() {

    n.onUploadCADFileClicked(!0)
}
}, React.createElement(y.SmartText, {

className: "btn-text"
}, ResourceManager.getString("plugin_imageunderlay_upload_multi_layer"))), !this.isMembership  &&  !o  &&  React.createElement("div", {

className: "exclusive-cntr"
}, React.createElement("div", {

className: "crown-step1"
}, "fp"   == =  P.HSApp.Config.TENANT ? React.createElement(y.IconfontView, {

showType: "hs_zhanshi_renderingmembership_black",
customStyle: {

    color: "#1C1C1C",
    fontSize: "14px"
}
}) : React.createElement("img", {

src: "https://img.alicdn.com/imgextra/i4/O1CN01v8rDI91u3oIt9IAor_!!6000000005982-55-tps-14-14.svg"
})), React.createElement("span", null, ResourceManager.getString("plugin_render_exclusive")))))))),
l = i ? ResourceManager.getString("plugin_welcome_v2_button_import_cad") : ResourceManager.getString("plugin_imageunderlay_title");
this.step1Dialog = P.HSApp.UI.PopupWindowBuilder.showWindow({

    contents: r,
    headerName: l,
    className: "step1Dialog ui-upgrade-popwindow",
    winwidth: 500,
    winheight: i ? 193 : 306,
    cancelcall: function() {

        n.step1Dialog.close()
    }
})
},
_onCADImportHelpClicked: function() {

    var e = this;
    this.showImportCADNewUserGuide(!0, {

        cancelcall: function() {

            $.cookie(B, !0, {

                expires: 365
            }), e.showStep1()
    }
})
},
showIMGUploadErrorDialog: function(e) {

    var t,
    n,
    i,
    a = this;
    e  &&  e.exceedSizeLimit ? (t = React.createElement("p", null, ResourceManager.getString("plugin_cadunderlay_pngupload_errordialog_sizelimit")), n = ResourceManager.getString("plugin_cadunderlay_pngupload_errordialog_ok"), i = function() {

        a.errorDialog.close()
    }) : (t = React.createElement("p", null, " ", ResourceManager.getString("plugin_cadunderlay_pngupload_errordialog_unknown"), " "), n = ResourceManager.getString("plugin_cadunderlay_pngupload_errordialog_try"), i = function() {

    a.errorDialog.close(), a.importImgUnderlay(a.currentPNGFile)
});
var o = React.createElement("div", {

    className: "failContent"
}, t);
this.errorDialog = P.HSApp.UI.PopupWindowBuilder.showWindow({

    contents: o,
    headerName: ResourceManager.getString("plugin_cadunderlay_errordialog_title"),
    className: "errorDialog",
    winwidth: 400,
    oklabel: n,
    submitcall: function() {

        i()
    },
cancelcall: function() {

    a.errorDialog.close()
}
})
},
showCADUploadErrorDialog: function(e) {

    e = e  ||  {
    };
var t = "empty";
for (var n in e) !0   == =  e[n]  &&  (t = n);
e.customErrorType  &&  (t = e.customErrorType);
var i = ResourceManager.getString("plugin_cadunderlay_errordialog_title");
e.noLayerFound  &&  (i = ResourceManager.getString("plugin_autobuildwall_errordialog_title"));
var a = ResourceManager.getString(U[t]  ||  "plugin_cadunderlay_errordialog_reason4");
this.showFailedFilesDialog(void 0, {

    errorTitle: i,
    errorMessage: a
}),
P.HSApp.Util.EventTrack.instance().track(P.HSApp.Util.EventGroupEnum.DwgImport, "dwgimport_upload_cad_result_event", {

    uploadCADUrl: this._dwgImportJobId,
    success: !1,
    errorType: t,
    category: N(t)
}),
this.app.userTrackLogger.push("import.Floorplan", {

    type: "cad",
    validOperation: !1,
    errorInfo: {

        info: a,
        uploadCADUrl: this._dwgImportJobId,
        success: !1
    },
description: "上传CAD导入户型图失败!",
group: HSFPConstants.LogGroupTypes.ImportOperation
}, {

sendNow: !0,
triggerType: "end"
})
},
showImportCADNewUserGuide: function(e, t) {

    var n = this,
    i = P.HSApp.App.getApp(),
    a = i.appParams.locale,
    r = (0, o.default)(F[a]  ||  ("fp"   == =  i.appParams.tenant ? F.en_US : F.zh_CN)).map((function(e) {

        return "".concat(P.HSApp.Config.RES_BASEPATH, "v2/image/cad/").concat(P.HSApp.App.getApp().appParams.locale, "/").concat(e, ".png")
    })),
l = {

    contents: React.createElement("div", {

        className: "import-cad-content"
    }, React.createElement("div", {

    className: "import-cad-carousel"
}, React.createElement(m.Carousel, {

images: r
})), React.createElement(y.Button, {

className: "import-cad-btn",
type: "primary",
onClick: function() {

    n.showCADFileSelector()
}
}, ResourceManager.getString("plugin_cadunderlay_userguide_gotit"))),
headerName: ResourceManager.getString("plugin_cadunderlay_userguide_title"),
className: "importCADGuideWindow ui-upgrade-popwindow",
winwidth: 900,
winheight: 570,
cancelcall: function() {

    n.importCADWindow  &&  n.importCADWindow.close(),
    n._updatePluginStatus("cancelImportCad")
}
};
e  &&  $.removeCookie(B),
t  &&  Object.assign(l, t),
this.importCADWindow = P.HSApp.UI.PopupWindowBuilder.showWindow(l)
},
openUnderlayWindow: (V = (0, r.default)(a.default.mark((function e(t) {

    var n = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            this.app.switchToMain2DView(), this.app.getMain2DView().fit(), D.Util.moved = !1, window.DEBUG  &&  (this.addContinueType = f.ContinueAddTypeEnum.none, this.designDatas = []), t ? "img"   == =  t ? this.onUploadPNGFileClicked() : "cad"   == =  t  &&  G().then((function(e) {

                -1   == =  e ? (n.isMembership = !0, n.onUploadCADFileClicked()) : n.showStep1("cad")
            })) : G().then((function(e) {

            -1   == =  e  &&  (n.isMembership = !0), n.showStep1()
        }));
    case 1:
    case "end":
    return e.stop()
}
}), e, this)
}))), function(e) {

return V.apply(this, arguments)
}),
closeUnderlayWindow: function() {

    this.hideStep2()
},
showPrintableAreaTooLargeHint: function(e) {

    LiveHint.show(ResourceManager.getString("plugin_cadunderlay_livehint_printlarge"), void 0, (function() {

        LiveHint.hide(), e  &&  e()
    }), {

    canclose: !1,
    status: LiveHint.statusEnum.warning
})
},
showGeneratingHint: function() {

    LiveHint.show(ResourceManager.getString("plugin_cadunderlay_livehint_generating"), void 0, void 0, {

        canclose: !1,
        status: LiveHint.statusEnum.loading
    })
},
showFullScreenLoading: function() {

    return (0, r.default)(a.default.mark((function e() {

        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, P.HSApp.UI.FullScreenLoading.show(ResourceManager.getString("load_wait_a_minute"));
                case 1:
                case "end":
                return e.stop()
            }
    }), e)
})))()
},
hideFullScreenLoading: function() {

    P.HSApp.UI.FullScreenLoading.hide()
},
showLoadingHint: function() {

    LiveHint.show(ResourceManager.getString("plugin_cadunderlay_livehint_import"), void 0, void 0, {

        canclose: !1,
        status: LiveHint.statusEnum.loading
    })
},
showAutoCreatingWallHint: function() {

    P.HSApp.UI.FullScreenLoading.show(ResourceManager.getString("load_wait_a_minute")),
    LiveHint.show(ResourceManager.getString("plugin_cadunderlay_livehint_autocreatewall"), void 0, void 0, {

        canclose: !1,
        status: LiveHint.statusEnum.loading
    })
},
showDeleteWallHint: function() {

    var e = this;
    LiveHint.show(ResourceManager.getString("plugin_cadunderlay_livehint_delete_underlay"), void 0, (function() {

        e.replaceFloorplanCallback(!0), P.HSApp.Util.EventTrack.instance().track(P.HSApp.Util.EventGroupEnum.DwgImport, "dwgimport_delete_wall_event", {

            uploadCADUrl: e._dwgImportJobId
        }), LiveHint.hide()
}), {

canclose: !0
})
},
showOrthModeHint: function(e) {

    LiveHint.show(ResourceManager.getString("plugin_cadunderlay_livehint_orthmode"), void 0, (function() {

        LiveHint.hide(), e  &&  e()
    }), {

    canclose: !0,
    status: LiveHint.statusEnum.canops
})
},
guideReaded: function() {

    return $.cookie(B)
},
replaceImgCallback: function() {

    var e = D.UI.cmdMgr,
    t = e.createCommand(HSFPConstants.CommandType.UpdateUnderlay);
    e.execute(t),
    e.receive("removeunderlay", {
    }),
e.complete(),
D.UI.openUnderlayWindow()
},
replaceFloorplanCallback: function(e) {

    (this.cleanUpLayer(), e)  ||  this.app.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).refresh(void 0, {

        refreshStatusBar: !0
    })
},
cleanUpLayer: function() {

    var e,
    t = this.app.cmdManager,
    n = t.createCommand(HSFPConstants.CommandType.CmdClearView, [!0]);
    t.execute(n),
    t.complete(n);
    var i = t.createCommand(HSFPConstants.CommandType.DeleteLayers);
    t.execute(i),
    t.complete(n);
    var a = null   == =  (e = this.app.activeView)  ||  void 0   == =  e ? void 0 : e.pixiContext;
    a  &&  (a.dirty = !0),
    P.HSApp.App.getApp().transManager.clear()
},
uploadImgToCloud: function(e, t) {

    if (adskUser.sid) {

        if ("fp"   == =  P.HSApp.Config.TENANT) {

            var n;
            "base64"   == =  t  &&  (e = (0, C.dataURItoBlob)(e));
            var i = (null   == =  (n = e.type.split("/"))  ||  void 0   == =  n ? void 0 : n[1])  ||  "jpg";
            return P.HSApp.Io.Request.Design.getImportDesignDataUrl(e, {

                key: "floorplan/image/".concat((0, b.getDate)(), "/"),
                fileType: i
            })
    }
return P.HSApp.Io.Request.Design.uploadFile(e, {

    key: "temporary/floorplan/image/".concat((0, b.getDate)())
})
}
Promise.reject({

    errorType: {

        customErrorType: "no_sid"
    }
})
},
uploadFileToCloud: function(e, t) {

    var n;
    if (adskUser.sid) return (n = "fp"   == =  P.HSApp.Config.TENANT ? P.HSApp.Io.Request.Design.getImportDesignDataUrl(e, Object.assign(t, {

        key: "floorplan/dwg/".concat((0, b.getDate)(), "/")
    })) : P.HSApp.Io.Request.Design.uploadFile(e, Object.assign(t, {

    key: "temporary/floorplan/dwg/".concat((0, b.getDate)())
}))).catch((function(e) {

var t;
throw null  ! ==   (t = eror)  &&  void 0  ! ==   t  &&  t.errorType  ||  (e.errorType = {

    customErrorType: "upload_file_network_error"
}), e
})),
n;
Promise.reject({

    errorType: {

        customErrorType: "no_sid"
    }
})
},
undateLockStatus: function(e) {

    e.hasClass("unlock") ? (D.UI.lockunderlay = 0, e.addClass("unlock").removeClass("lock"), e.attr("title", ResourceManager.getString("plugin_imageunderlay_unlock")), e.next().hide(), e.next().next().hide()) : (D.UI.lockunderlay = 1, e.addClass("lock").removeClass("unlock"), e.attr("title", ResourceManager.getString("plugin_imageunderlay_lock")), e.next().show(), e.next().next().show());
    var t = this.app.floorplan;
    t.scene.activeLayer.underlay  &&  (t.scene.activeLayer.underlay.lock = !!D.UI.lockunderlay)
},
OpenFloorplan: function(e) {

    var t = this;
    this.app.userTrackLogger.push("convertJson.Floorplan", {

        description: "获取到算法的designData，开始做方案转换",
        designData: e
    }),
LiveHint.hide();
try {

    if (window.DEBUG) return void this.MultiOpenFloorPlanByImg(e);
    (0, h.convertJsonV2)(e).then((function(n) {

        var i = D.UI.cropperWidth,
        a = D.UI.cropperHeight,
        o = t.imgLength2Canvas(i),
        r = t.imgLength2Canvas(a);
        t.applyUnderlay(o, r), t.app.getView("svg").fit(), t.signalImportSucceeded.dispatch(), n  &&  n.data  &&  t.autoSaveDrawFloorPlan(), t._updatePluginStatus("buildFloorplanByImg"), t.app.userTrackLogger.push("import.Floorplan", {

            type: "img",
            validOperation: !0,
            group: HSFPConstants.LogGroupTypes.ImportOperation,
            description: "智能识别户型图使用比例尺导入".concat(n  &&  n.data ? "成功" : "失败", "!"),
            designData: e
        }, {

        sendNow: !0,
        triggerType: "end"
    })
}))
} catch (e) {

this._updatePluginStatus("importImgError");
var n = {

    status: LiveHint.statusEnum.warning,
    canclose: !0
};
LiveHint.show(ResourceManager.getString("plugin_autobuildwall_errordialog_title"), 3e3, void 0, n),
this.app.userTrackLogger.push("import.Floorplan", {

    type: "img",
    validOperation: !1,
    errorInfo: e,
    group: HSFPConstants.LogGroupTypes.ImportOperation,
    description: "智能识别户型图使用比例尺导入失败!"
}, {

sendNow: !0,
triggerType: "end"
})
}
},
MultiOpenFloorPlanByImg: function(e) {

    var t = this;
    this.designDatas  ||  (this.designDatas = []);
    var n = D.UI.cropperWidth,
    i = D.UI.cropperHeight,
    a = this.imgLength2Canvas(n),
    o = this.imgLength2Canvas(i),
    r = {

        show: !0,
        enabled: !0,
        width: a,
        height: o,
        url: D.UI.imgurl,
        x: -a / 2,
        y: -o / 2,
        cadPoints: []
    };
this.designDatas.push({

    type: this.addContinueType,
    designData: e,
    imageData: r
}),
this.addContinueType   == =  f.ContinueAddTypeEnum.none ? (0, f.convertJsonByImages)(this.designDatas).then((function(e) {

    (t.designDatas = [], t.app.getView("svg").fit(), t.signalImportSucceeded.dispatch(), e  &&  e.data) ? (t.autoSaveDrawFloorPlan(), t._updatePluginStatus("buildFloorplanByImg")) : (t.setUIVisility(!0), P.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).refresh(void 0, {

        refreshStatusBar: !0
    }))
})) : this.showStep1()
},
_updatePluginStatus: function(e) {

    var t = P.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UnderlayImg);
    null  ==  t  ||  t.updateStatus(e)
},
onCloseRuler: function(e, t, n, i) {

    e  &&  t  ||  n ? (this.addContinueType = i  ||  f.ContinueAddTypeEnum.none, this.drawFloorplan(e, t, n)) : (this.setUIVisility(!0), this.app.userTrackLogger.push("import.Floorplan", {

        type: "img",
        validOperation: !D.UI.isAiDraw,
        description: "".concat(D.UI.isAiDraw ? "智能识别户型图" : "手动绘制户型图", "没有使用比例尺导入成功!"),
        group: HSFPConstants.LogGroupTypes.ImportOperation
    }, {

    sendNow: !0,
    triggerType: "end"
})),
this.app.pluginManager.getPlugin("hsw.plugin.underlayimg.Plugin").signalHook.unlisten(this.app.getActive2DView().context.hscanvas.signalViewBoxChanged),
P.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).importFloorplanSignal.dispatch({

    type: "img"
})
},
drawFloorplan: function(e, t, n) {

    var i = this;
    LiveHint.hide(),
    D.UI.img2meterRatio = D.UI.idImg2fpScale  ||  !D.UI.isAiDraw ? e / this.screenLength2Img(t) : D.UI.img2meterRatio;
    var a = P.HSApp.Util.EventTrack.instance();
    if (D.UI.isAiDraw) {

        this.showGeneratingHint();
        var o = {

            pictureURL: D.UI.imgurl,
            scale: D.UI.idImg2fpScale ? D.UI.img2meterRatio : void 0
        };
    n  &&  Object.assign(o, {

        grossArea: n.toFixed(2)
    }),
D.Util.execute("img2fp", o, this.OpenFloorplan.bind(this), (function(e) {

    i._updatePluginStatus("importImgError")
})),
a.track(P.HSApp.Util.EventGroupEnum.UnderlayImg, "generate_room_layout_from_pic_event")
} else {

if (window.DEBUG) return void this.MultiOpenFloorPlanByImg();
var r = D.UI.cropperWidth,
l = D.UI.cropperHeight;
this.applyUnderlay(this.imgLength2Canvas(r), this.imgLength2Canvas(l)),
this.setUIVisility(!0),
a.track(P.HSApp.Util.EventGroupEnum.UnderlayImg, "draw_room_layout_manually_from_pic_event"),
this.app.userTrackLogger.push("import.Floorplan", {

    type: "img",
    validOperation: !0,
    description: "手动绘制户型图使用比例尺导入成功!",
    group: HSFPConstants.LogGroupTypes.ImportOperation
}, {

sendNow: !0,
triggerType: "end"
})
}
P.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).refresh(void 0, {

    refreshStatusBar: !0
})
},
applyUnderlay: function(e, t) {

    var n = D.UI.cmdMgr,
    i = n.createCommand(HSFPConstants.CommandType.UpdateUnderlay);
    n.execute(i);
    var a = {

        show: !0,
        enabled: !0,
        width: e,
        height: t,
        url: D.UI.imgurl,
        x: -e / 2,
        y: -t / 2,
        cadPoints: []
    };
n.receive("drawunderlay", a),
n.complete()
},
imgLength2Canvas: function(e) {

    return e * D.UI.img2meterRatio * HSFPConstants.Constants.PIXEL_TO_M_FACTOR
},
screenLength2Img: function(e) {

    return e / P.HSApp.App.getApp().getMain2DView().context.getScaleFactor() / HSFPConstants.Constants.PIXEL_TO_M_FACTOR / D.UI.img2meterRatio
},
setUIVisility: function(e) {

    var t = P.HSApp.App.getApp().pluginManager,
    n = t.getPlugin(HSFPConstants.PluginType.Catalog),
    i = t.getPlugin("hsw.plugin.viewswitch.Plugin"),
    a = t.getPlugin(HSFPConstants.PluginType.LeftMenu),
    o = t.getPlugin(HSFPConstants.PluginType.ContextualTools),
    r = t.getPlugin(HSFPConstants.PluginType.PropertyBar),
    l = t.getPlugin(HSFPConstants.PluginType.LayerEdit),
    s = t.getPlugin(HSFPConstants.PluginType.ResizeWidget),
    c = t.getPlugin(HSFPConstants.PluginType.PageHeader),
    u = t.getPlugin(HSFPConstants.PluginType.Toolbar);
    e ? (n.toggleCatalog(!0), i.show(), a.enableLeftMenu(), o.showStatusBar(), r.show(), l.show(), s.animateShow(!1), c.show(), u.show()) : (n.toggleCatalog(!1), i.hide(), a.disableLeftMenu(), o.hideStatusBar(), r.hide(), l.hide(), s.animateHide(!1), c.hide(), u.hide()),
    this.isSettingUnderlay = !e
},
showRulerAndUnderlay: function(e, t, n) {

    var i = this,
    a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : 0,
    o = !(arguments.length > 4  &&  void 0  ! ==   arguments[4])  ||  arguments[4],
    r = arguments.length > 5 ? arguments[5] : void 0,
    l = P.HSApp.App.getApp();
    l.userTrackLogger.push("show.ruler.underlay", {

        description: "比例尺尺寸计算开始",
        argInfo: {

            ratio: e,
            pStart: t,
            pEnd: n,
            initRulerLength: a,
            preciseScale: o,
            idImg2fpScale: D.UI.idImg2fpScale
        }
}, {

triggerType: "start"
}),
e  ||  (e = 8 / D.UI.cropperWidth),
D.UI.img2meterRatio = D.UI.idImg2fpScale ? e / 1e3 : e;
var s = D.UI.cropperWidth,
c = D.UI.cropperHeight,
u = this.imgLength2Canvas(s),
d = this.imgLength2Canvas(c);
this.applyUnderlay(u, d);
var p = l.getMain2DView(),
g = p.getViewBox(),
h = [],
f = 0,
m = 0,
v = 0;
if (t) {

    t[0]  -=  s / 2,
    t[1]  -=  c / 2,
    n[0]  -=  s / 2,
    n[1]  -=  c / 2;
    var y = [this.imgLength2Canvas(t[0]),
        this.imgLength2Canvas(t[1])],
    A = [this.imgLength2Canvas(n[0]),
        this.imgLength2Canvas(n[1])];
    h = [(y[0] + A[0]) / 2,
        (y[1] + A[1]) / 2];
    var C = Math.sqrt(Math.pow(t[0] - n[0], 2) + Math.pow(t[1] - n[1], 2));
    f = this.imgLength2Canvas(C),
    m = Math.acos((t[0] - n[0]) / C) / (Math.PI / 180),
    t[1] - n[1] > 0  &&  (m  *=  -1),
    v = a  ||  C * e;
    var S = $(l.getActive2DView().domElement),
    w = Math.max(Math.abs(h[0]) - Math.abs(g.width / 2), Math.abs(h[1]) - Math.abs(g.height / 2)),
    _ = Math.log(Math.abs(w)) / Math.log(1.8);
    l.getActive2DView().zoom(-.5, S.width() / 2, S.height() / 2, _)
} else h = [g.x + g.width / 2,
g.y + g.height / 2],
f = 1 * HSFPConstants.Constants.PIXEL_TO_M_FACTOR;
var M = f * p.context.getScaleFactor(),
b = P.HSApp.View.SVG.Util.CanvasPointToScreen(h, p.context);
b[0]  -=  M / 2,
b[1]  -=  15;
var x = D.UI.idImg2fpScale ? v / 1e3 : v,
E = $(".image-ruler-wrapper"),
k = !x  &&  D.UI.isAiDraw;
if (k) E.hide();
else {

    E.show(),
    E.css("width", "".concat(M, "px")),
    E.css("transform", "translate(".concat(b[0], "px, ").concat(b[1], "px) rotate(").concat(m, "deg)")),
    $(".length-input-control").css("transform", "rotate(".concat(-m, "deg)"));
    var H = P.HSApp.View.SVG.Util.ScreenPointToCanvas({

        x: b[0],
        y: b[1]
    }, p.context);
D.UI.rulerControl.updateCanvasData(f, H)
}
if (l.userTrackLogger.push("show.ruler.underlay", {

    description: "比例尺尺寸计算结束",
    argInfo: T(T({
    }, r), {
}, {

mRulerLength: x
})
}, {

triggerType: "end"
}), r  &&  r.isAuto  &&  (x  ||  r.area))
if (x) {

    var I = parseInt(E.css("width"));
    this.drawFloorplan(x, I, 0)
} else this.drawFloorplan(r.meterWidth, r.pixelWidth, r.area);
else {

    if (LiveHint.hide(), D.UI.rulerControl.show(D.UI.isAiDraw ? x : 3, !o), !k) this.app.pluginManager.getPlugin("hsw.plugin.underlayimg.Plugin").signalHook.listen(this.app.getActive2DView().context.hscanvas.signalViewBoxChanged, (function() {

        D.UI.rulerControl.updateOnViewBoxChanged()
    }));
i.app.pluginManager.getPlugin("hsw.plugin.underlayimg.Plugin").signalHook.listen(i.app.getActive2DView().context.hscanvas.signalViewBoxChanged, (function() {

    D.UI.rulerControl.updateOnViewBoxChanged()
}))
}
this.setUIVisility(!1)
},
onApplyUnderlay: (z = (0, r.default)(a.default.mark((function e(t) {

    var n, i, o, r = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (n = D.UI.imageCropper.cropper, null  !=  (i = n.getCroppedCanvas())) {

                e.next = 1;
                break
            }
        return D.Util.logger.error("cropper canvas is undefined"), e.abrupt("return");
        case 1:
        if (D.UI.cropperWidth = i.width, D.UI.cropperHeight = i.height, this.app.userTrackLogger.push("onApplyUnderlay.import.Floorplan", {

            description: "获取截图面板的尺寸",
            argInfo: {

                cropperWidth: D.UI.cropperWidth,
                cropperHeight: D.UI.cropperHeight,
                params: t
            }
    }), !(!D.UI.cropperWidth  ||  !D.UI.cropperHeight  ||  D.UI.cropperWidth  <=  0  ||  D.UI.cropperHeight  <=  0)) {

    e.next = 2;
    break
}
return D.Util.logger.error("cropper canvas is invalid"), this.app.errorLogger.push("cropper.canvas.size.invalid", {

    description: "截图面板的尺寸不合理",
    errorInfo: {

        cropperWidth: D.UI.cropperWidth,
        cropperHeight: D.UI.cropperHeight,
        params: t
    }
}), e.abrupt("return");
case 2:
o = i.toDataURL(), D.UI.closeUnderlayWindow(), D.UI.imageCropper = void 0, D.UI.isAiDraw  &&  (LiveHint.show(ResourceManager.getString("plugin_imageunderlay_compute_scale"), void 0, void 0, {

    canclose: !1,
    status: LiveHint.statusEnum.loading
}), P.HSApp.Util.EventTrack.instance().track(P.HSApp.Util.EventGroupEnum.UnderlayImg, "auto_generate_from_pic_click_event")), this.uploadImgToCloud(o, "base64").then((function(e) {

D.UI.imgurl = e, D.Util.createPanelRatio(r.showRulerAndUnderlay.bind(r), t)
})).catch((function(e) {

r.app.userTrackLogger.push("import.Floorplan", {

    type: "img",
    validOperation: !1,
    errorInfo: e,
    description: "".concat(D.UI.isAiDraw ? "智能识别" : "手动绘制", "上传至服务器的图片失败!"),
    group: HSFPConstants.LogGroupTypes.ImportOperation
}, {

triggerType: "end"
})
}));
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function(e) {

return z.apply(this, arguments)
}),
onAutoDrawFloorPlan: function(e) {

    var t = this;
    this.app.userTrackLogger.push("import.Floorplan", {

        type: "img",
        description: ResourceManager.getString("plugin_imageunderlay_import_start"),
        argInfo: {

            area: e,
            importUrl: D.UI.imgurl,
            rotate: D.UI.rotate,
            isAiDraw: D.UI.isAiDraw
        },
    group: HSFPConstants.LogGroupTypes.ImportOperation
}, {

triggerType: "start"
});
D.UI.replaceFloorplanCallback(),
setTimeout((function() {

    LiveHint.show(ResourceManager.getString("plugin_imageunderlay_import_start"), void 0, void 0, {

        canclose: !1,
        status: LiveHint.statusEnum.loading
    })
}), 0),
D.UI.showStep2(true, (function() {

    t.onApplyUnderlay({

        meterWidth: 0,
        pixelWidth: 180,
        area: e,
        isAuto: true
    })
}))
},
autoSaveDrawFloorPlan: function() {

    var e = this;
    "importImg"   == =  P.HSApp.Util.Url.getQueryStrings().actionType  &&  setTimeout((function() {

        e.app.userTrackLogger.push("autoSave.draw.Floorplan.Json", {

            description: "url上获取图片自动导入户型成功之后自动保存"
        }), e.app.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).save(!1, !1, !0, !0)
}), 2e3)
},
applyCADUnderlay: function() {

    var e = this;
    return (0, r.default)(a.default.mark((function t() {

        var n;
        return a.default.wrap((function(t) {

            for (;;) switch (t.prev = t.next) {

                case 0:
                if (0  ! ==   e.recognizeResult.length) {

                    t.next = 1;
                    break
                }
            return t.abrupt("return");
            case 1:
            if (!(n = e.recognizeResult.filter((function(e) {

                return !e.status.success
            }))).length) {

            t.next = 2;
            break
        }
    return e.showFailedFilesDialog(n), t.abrupt("return");
    case 2:
    if (1  ! ==   e.recognizeResult.length) {

        t.next = 4;
        break
    }
return e.recognizeResult[0].floorLayer = 1, t.next = 3, e.autoBuildLayer(e.recognizeResult[0]);
case 3:
return t.abrupt("return");
case 4:
e.recognizeResult.length > 1  &&  e.showSelectPngDialog(), e.app.userTrackLogger.push("import.Floorplan", {

    type: "cad",
    validOperation: !0,
    description: "上传CAD导入户型图成功!",
    group: HSFPConstants.LogGroupTypes.ImportOperation
}, {

sendNow: !0,
triggerType: "end"
});
case 5:
case "end":
return t.stop()
}
}), t)
})))()
},
turnOffOrthMode: function() {

    appSettingsUtil.orthoModeOn = !1,
    appSettingsUtil.save()
},
checkOrthMode: function() {

    P.HSApp.App.getApp().appSettings.orthoModeOn  &&  this.showOrthModeHint(this.turnOffOrthMode)
},
checkUnderlayImgBound: function(e) {

    var t = this;
    return new Promise((function(n) {

        e.status.errors  &&  e.status.errors.length > 0 ? e.status.errors.some((function(e) {

            return 11   == =  e.code
        })) ? t.showPrintableAreaTooLargeHint(n) : n() : n()
}))
},
drawCADUnderlay: function(e, t, n) {

    var i = this;
    this.checkUnderlayImgBound().then((function() {

        i.checkOrthMode()
    }));
var a = D.UI.cmdMgr,
o = a.createCommand(HSFPConstants.CommandType.UpdateUnderlay);
a.execute(o);
var r = t.width,
l = t.height,
s = {

    width: e.png_space.xyMax.x - e.png_space.xyMin.x,
    height: e.png_space.xyMax.y - e.png_space.xyMin.y
},
c = function(e) {

    return e / HSFPConstants.Constants.MILLIMETER_TO_METER * HSFPConstants.Constants.PIXEL_TO_M_FACTOR
},
u = r / l > s.width / s.height ? {

    width: s.height * r / l,
    height: s.height
} : {

width: s.width,
height: s.width * l / r
},
d = c(u.width),
p = c(u.height),
g = e.layers.find((function(e) {

    return n   == =  e.name
})),
h = g.bounds,
f = {

    x: h.xyMax.x - (h.xyMax.x - h.xyMin.x) / 2,
    y: h.xyMax.y - (h.xyMax.y - h.xyMin.y) / 2
},
m = function(t) {

    var n = {

        x: 0,
        y: 0
    };
if (s.width / s.height > r / l) {

    var i = s.width / r * l;
    n.y = (i - s.height) / 2
} else {

var a = s.height / l * r;
n.x = (a - s.width) / 2
}
return {

    x: -c(f.x - e.png_space.xyMin.x + n.x),
    y: -c(u.height + e.png_space.xyMin.y - f.y - n.y)
}
}(),
v = function(e) {

    for (var t = e.snap_points, n = [], i = 0; i < t.length / 2; i++) n.push({

        x: t[2 * i],
        y: t[2 * i + 1]
    });
return n
}(g);
v = v.map((function(e) {

    return e.x = c(e.x - f.x), e.y = c(-e.y + f.y), e
}));
var y = function(e) {

    for (var t = [], n = 0; n < e.parallelLines.length; n++) t.push({

        indices: e.parallelLines[n]
    });
return t
}(g),
A = {

    show: !0,
    enabled: !0,
    width: d,
    height: p,
    url: this.imgNormalURL[this.selectedPng - 1],
    x: m.x,
    y: m.y,
    cadPoints: v,
    parallelLines: y
};
a.receive("drawunderlay", A),
a.complete()
},
extractCADData: function(e) {

    var t,
    n = this,
    i = function(e) {

        LiveHint.hide(),
        e.errorType  ||  (e.errorType = {

            customErrorType: "build_wall_error"
        }),
    n.showCADUploadErrorDialog(e  &&  e.errorType ? e.errorType : {

        unknown: !0
    }),
D.Util.logger.error("[importDWG] importCADUnderlay falied to generate wall");
var t = "[importDWG] importCADUnderlay falied to generate wall";
P.HSApp.App.getApp().errorLogger.push(t, {

    errorStack: new Error(t),
    description: t,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/underlayimg/underlayimg.tsx",
            functionName: "generateLayout()"
        }
}
})
},
a = e.image.width,
o = e.image.height,
r = {

    width: e.group.png_space.xyMax.x - e.group.png_space.xyMin.x,
    height: e.group.png_space.xyMax.y - e.group.png_space.xyMin.y
},
l = function(e) {

    return e / HSFPConstants.Constants.MILLIMETER_TO_METER * HSFPConstants.Constants.PIXEL_TO_M_FACTOR
},
s = a / o > r.width / r.height ? {

    width: r.height * a / o,
    height: r.height
} : {

width: r.width,
height: r.width * o / a
},
c = l(s.width),
u = l(s.height),
d = function(t, n) {

    var i = function(t) {

        var n = {

            x: 0,
            y: 0
        };
    if (r.width / r.height > a / o) {

        var i = r.width / a * o;
        n.y = (i - r.height) / 2
    } else {

    var c = r.height / o * a;
    n.x = (c - r.width) / 2
}
return {

    x: -l(t.x - e.group.png_space.xyMin.x + n.x),
    y: -l(s.height + e.group.png_space.xyMin.y - t.y - n.y)
}
}(n),
c = function(e) {

    for (var t = e.snap_points, n = [], i = 0; i < t.length / 2; i++) n.push({

        x: t[2 * i],
        y: t[2 * i + 1]
    });
return n
}(t);
c = c.map((function(e) {

    return e.x = l(e.x - n.x), e.y = l(-e.y + n.y), e
}));
var u = function(e) {

    for (var t = [], n = 0; n < e.parallelLines.length; n++) t.push({

        indices: e.parallelLines[n]
    });
return t
}(t);
return {

    layer: t.name,
    cadPoints: c,
    parallelLines: u,
    coordCenterOffset: i
}
},
p = e.layout;
if (!!p) {

    var g = p.extension.wall_layer,
    h = p.extension.wall_bounds,
    f = {

        x: (h.xyMax.x + h.xyMin.x) * HSFPConstants.Constants.MILLIMETER_TO_METER / 2,
        y: (h.xyMax.y + h.xyMin.y) * HSFPConstants.Constants.MILLIMETER_TO_METER / 2
    },
m = e.group.layers.find((function(e) {

    return e.name   == =  g
}));
if (!m) {

    var v = new Error("No layer find");
    return v.errorType = {

        noLayerFound: !0
    },
void i(v)
}
t = d(m, f)
} else {

var y = [];
e.group.layers.forEach((function(e) {

    var t = e.bounds,
    n = {

        x: t.xyMax.x - (t.xyMax.x - t.xyMin.x) / 2,
        y: t.xyMax.y - (t.xyMax.y - t.xyMin.y) / 2
    };
y.push(d(e, n))
}));
var A = P.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.WallAutoBuilder),
C = null  ==  A ? void 0 : A.findWallLayer(y);
if (!C) {

    var S = new Error("No layer find");
    return S.errorType = {

        noLayerFound: !0
    },
void i(S)
}
t = y.find((function(e) {

    return e.layer   == =  C
}))
}
return {

    width: c,
    height: u,
    cadInfo: t
}
},
extractDrawData: function(e) {

    var t = this.extractCADData(e),
    n = t.width,
    i = t.height,
    a = t.cadInfo,
    o = a.cadPoints,
    r = a.parallelLines,
    l = a.coordCenterOffset;
    return {

        floorLayer: e.floorLayer,
        show: !0,
        enabled: !0,
        width: n,
        height: i,
        url: e.imgNormalURL,
        x: l.x,
        y: l.y,
        cadPoints: o,
        parallelLines: r
    }
},
autoBuildLayer: function(e) {

    var t = this;
    return (0, r.default)(a.default.mark((function n() {

        var i, o, r, l, s, c, u, d, p, g, h;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                if (t.checkUnderlayImgBound(e).then((function() {

                    t.checkOrthMode()
                })), i = P.HSApp.App.getApp(), o = i.pluginManager.getPlugin(HSFPConstants.PluginType.WallAutoBuilder), r = t.extractCADData(e), l = r.width, s = r.height, c = r.cadInfo, u = c.cadPoints, d = c.parallelLines, p = c.coordCenterOffset, g = {

                show: !0,
                enabled: !0,
                width: l,
                height: s,
                url: e.imgNormalURL,
                x: p.x,
                y: p.y,
                cadPoints: u,
                parallelLines: d
            }, h = e.layerSetting ? Object.assign({
        }, e.layerSetting, {

        floorLayer: e.floorLayer
    }) : void 0, !e.layout) {

    n.next = 2;
    break
}
return n.next = 1, o.buildLayout(e.layout, g, e.dwgImportJobId, h);
case 1:
n.next = 3;
break;
case 2:
o.buildWallWithCADSettingDialog(d, u, g, h);
case 3:
P.HSApp.Util.EventTrack.instance().track(P.HSApp.Util.EventGroupEnum.DwgImport, "dwgimport_upload_cad_result_event", {

    uploadCADUrl: e.dwgImportJobId,
    success: !0
}), t.signalImportSucceeded.dispatch();
case 4:
case "end":
return n.stop()
}
}), n)
})))()
},
checkFileSize: function(e, t) {

    return !((e.size / 1024 / 1024).toFixed(4) > t)
},
importImgUnderlay: function(e) {

    var t = this,
    n = {

        exceedSizeLimit: !1,
        noLayerFound: !1,
        emptyModelSpace: !1,
        eLinesNotSupported: !1,
        eNotImplementedYet: !1,
        eBadDwgHeader: !1,
        eDwgNeedsRecovery: !1,
        eDwgOpenFail: !1,
        eSpaceTooSmall: !1,
        eFloorplanTooSmallOrIsBlock: !1,
        eFloorplanIsBlock: !1,
        eExecuteTimeout: !1,
        unknown: !1
    };
Promise.resolve(this.checkFileSize(e, 5)).then((function(i) {

    return i ? t.uploadImgToCloud(e) : (D.Util.logger.error("[import underlayimg] uploadImgToCloud Error - File size exceeds the limit."), n.exceedSizeLimit = !0, Promise.reject({

        errorType: n
    }))
})).then((function(e) {

t.app.userTrackLogger.push("import.Floorplan", {

    type: "img",
    cadImgUrl: e,
    validOperation: !0,
    description: "上传图片至服务器成功, 记录图片地址!",
    group: HSFPConstants.LogGroupTypes.ImportOperation
}), D.UI.imgurl = e, D.UI.rotate = 0, LiveHint.hide(), t._updatePluginStatus("showRecognitionStep"), t.bImageAutoRecognitionOnce ? (t.showStep2(!0, (function() {

t.isAiDraw = !0, t.onApplyUnderlay()
})), t.bImageAutoRecognitionOnce = !1) : t.showStep2()
})).catch((function(e) {

t.app.userTrackLogger.push("import.Floorplan", {

    type: "img",
    validOperation: !1,
    description: "上传图片至服务器失败, 导入户型图失败!",
    group: HSFPConstants.LogGroupTypes.ImportOperation
}, {

triggerType: "end"
}), LiveHint.hide(), t.showIMGUploadErrorDialog(e ? e.errorType : void 0), D.Util.logger.error("[import underlayimg] uploadImgToCloud Error - Failed to upload underlay image to server.");
var n = "[import underlayimg] uploadImgToCloud Error - Failed to upload underlay image to server.";
P.HSApp.App.getApp().errorLogger.push(n, {

    errorStack: new Error(n),
    description: n,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/underlayimg/underlayimg.tsx",
            functionName: "importImgUnderlay()"
        }
}
})
}))
},
importCADUnderlayFromUrl: function(e) {

    var t = this;
    return (0, r.default)(a.default.mark((function n() {

        var i, r, l, s, c, u, d, p, g, h;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                return {

                    exceedSizeLimit: !1,
                    noLayerFound: !1,
                    emptyModelSpace: !1,
                    eLinesNotSupported: !1,
                    eNotImplementedYet: !1,
                    eBadDwgHeader: !1,
                    eDwgNeedsRecovery: !1,
                    eDwgOpenFail: !1,
                    eSpaceTooSmall: !1,
                    eFloorplanTooSmallOrIsBlock: !1,
                    eFloorplanIsBlock: !1,
                    eExecuteTimeout: !1,
                    unknown: !1
                },
            function(e) {

                if (Array.isArray(e)  &&  e.length  >=  2) {

                    var t = [];
                    return t.push(e[0]), t
                }
            return e
        }, t.recognizeResult = [], i = [], r = [], n.prev = 1, n.next = 2, t.executeImport(void 0, {

        url: e
    }, 0);
case 2:
return l = n.sent, s = t._dwgImportJobId, c = {

    name: "",
    size: 0
}, n.next = 3, t.downloadImages(l.imgNormalURL);
case 3:
if (u = n.sent, t.collectRecognizeResult(l, 0, c, e, u), !(l.imgNormalURL.length > 1)) {

    n.next = 7;
    break
}
d = 1;
case 4:
if (!(d < l.imgNormalURL.length)) {

    n.next = 7;
    break
}
return p = "group" + (d + 1), g = l.group[p].png_space, n.next = 5, t.executeImport(s, {

    png_space: g
}, d);
case 5:
l = n.sent, t.collectRecognizeResult(l, d, c, e, u);
case 6:
++d, n.next = 4;
break;
case 7:
i.push.apply(i, (0, o.default)(l.imgNormalURL)), r.push.apply(r, (0, o.default)(l.imgMiniURL)), n.next = 9;
break;
case 8:
n.prev = 8, h = n.catch(1), t.handleFail(h);
case 9:
LiveHint.hide(), P.HSApp.UI.FullScreenLoading.hide(), t.hideFullScreenLoading(), t.recognizeResult.length > 0  &&  t.recognizeResult.every((function(e) {

    return e.image
}))  &&  (t.hideFailedFilesDialog(), t.applyCADUnderlay()), t.app.userTrackLogger.push("import.Floorplan", {

type: "cad",
description: "上传CAD至服务器成功, 记录CAD地址!",
cadNormalUrl: i,
cadMiniURL: r,
group: HSFPConstants.LogGroupTypes.ImportOperation
});
case 10:
case "end":
return n.stop()
}
}), n, null, [
[1, 8]
])
})))()
},
handleFail: function(e) {

    this.showCADUploadErrorDialog(e  &&  e.errorType ? e.errorType : {

        unknown: !0
    }),
D.Util.logger.error("[importDWG] importCADUnderlay Error_onCADFileChanged");
var t = "[importDWG] importCADUnderlay Error_onCADFileChanged.";
P.HSApp.App.getApp().errorLogger.push(t, {

    errorStack: new Error(t),
    description: t,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/underlayimg/underlayimg.tsx",
            functionName: "importCADUnderlay()"
        }
}
})
},
importCADUnderlay: function(e) {

    var t = this;
    return (0, r.default)(a.default.mark((function n() {

        var i, r, l, s, c, u, d, p, g, h, f, m, v, y, A, C, S;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                return n.next = 1, t.showFullScreenLoading();
                case 1:
                if (P.HSApp.Util.EventTrack.instance().track(P.HSApp.Util.EventGroupEnum.DwgImport, "dwgimport_upload_cad_file_event"), i = {

                    exceedSizeLimit: !1,
                    noLayerFound: !1,
                    emptyModelSpace: !1,
                    eLinesNotSupported: !1,
                    eNotImplementedYet: !1,
                    eBadDwgHeader: !1,
                    eDwgNeedsRecovery: !1,
                    eDwgOpenFail: !1,
                    eSpaceTooSmall: !1,
                    eFloorplanTooSmallOrIsBlock: !1,
                    eFloorplanIsBlock: !1,
                    eExecuteTimeout: !1,
                    unknown: !1
                }, r = e.every((function(e) {

                return t.checkFileSize(e, 10)
            })), r) {

            n.next = 2;
            break
        }
    return i.exceedSizeLimit = !0, t.handleFail({

        errorType: i
    }), n.abrupt("return");
case 2:
t.recognizeResult = [], l = [], s = [], t.lowestFloor = 1, t.highestFloor = 1, t.selectPngResult = void 0, c = E(e), n.prev = 3, c.s();
case 4:
if ((u = c.n()).done) {

    n.next = 16;
    break
}
return d = u.value, p = {

    contentType: "application/octet-stream",
    processData: !1
}, n.prev = 5, n.next = 6, t.uploadFileToCloud(d, p);
case 6:
return g = n.sent, n.next = 7, t.executeImport(void 0, {

    url: g
}, 0);
case 7:
return h = n.sent, f = t._dwgImportJobId, n.next = 8, t.downloadImages(h.imgNormalURL);
case 8:
if (m = n.sent, 0  ! ==   h.imgNormalURL.length) {

    n.next = 9;
    break
}
return n.abrupt("continue", 15);
case 9:
if (t.collectRecognizeResult(h, 0, d, g, m), !(h.imgNormalURL.length > 1)) {

    n.next = 13;
    break
}
v = 1;
case 10:
if (!(v < h.imgNormalURL.length)) {

    n.next = 13;
    break
}
return y = "group" + (v + 1), A = h.group[y].png_space, n.next = 11, t.executeImport(f, {

    png_space: A
}, v);
case 11:
h = n.sent, t.collectRecognizeResult(h, v, d, g, m);
case 12:
++v, n.next = 10;
break;
case 13:
l.push.apply(l, (0, o.default)(h.imgNormalURL)), s.push.apply(s, (0, o.default)(h.imgMiniURL)), n.next = 15;
break;
case 14:
n.prev = 14, C = n.catch(5), t.handleFail(C), t._updatePluginStatus("importCadError");
case 15:
n.next = 4;
break;
case 16:
n.next = 18;
break;
case 17:
n.prev = 17, S = n.catch(3), c.e(S);
case 18:
return n.prev = 18, c.f(), n.finish(18);
case 19:
LiveHint.hide(), P.HSApp.UI.FullScreenLoading.hide(), t.hideFullScreenLoading(), t.recognizeResult.length > 0  &&  t.recognizeResult.every((function(e) {

    return e.image
}))  &&  (t.hideFailedFilesDialog(), t.applyCADUnderlay()), t.app.userTrackLogger.push("import.Floorplan", {

type: "cad",
description: "上传CAD至服务器成功, 记录CAD地址!",
cadNormalUrl: l,
cadMiniURL: s,
group: HSFPConstants.LogGroupTypes.ImportOperation
});
case 20:
case "end":
return n.stop()
}
}), n, null, [
[3, 17, 18, 19],
[5, 14]
])
})))()
},
downloadImages: function(e) {

    return (0, r.default)(a.default.mark((function t() {

        var n, i, o, r;
        return a.default.wrap((function(t) {

            for (;;) switch (t.prev = t.next) {

                case 0:
                if (n = [], !Array.isArray(e)) {

                    t.next = 5;
                    break
                }
            i = 0;
            case 1:
            if (!(i < e.length)) {

                t.next = 4;
                break
            }
        return o = new Image, t.next = 2, ResourceManager.load(e[i], P.HSApp.Io.Load.LoadTypeEnum.ContentTopView, {

            image: o,
            skipCache: !0
        });
    case 2:
    o = t.sent, n.push(o);
    case 3:
    ++i, t.next = 1;
    break;
    case 4:
    t.next = 7;
    break;
    case 5:
    return r = new Image, t.next = 6, ResourceManager.load(e, P.HSApp.Io.Load.LoadTypeEnum.ContentTopView, {

        image: r,
        skipCache: !0
    });
case 6:
r = t.sent, n.push(r);
case 7:
return t.abrupt("return", n);
case 8:
case "end":
return t.stop()
}
}), t)
})))()
},
collectRecognizeResult: function(e, t, n, i, a) {

    var o = Array.isArray(e.layout) ? e.layout[t] : e.layout,
    r = null  ==  o ? void 0 : o.extension.wall_layer,
    l = e.group["group" + (t + 1)],
    s = l.layers.find((function(e) {

        return e.name   == =  r
    })),
c = e.status;
o  &&  !s  &&  (delete c.success, c.error = {

    errorType: {

        noLayerFound: !0
    }
}),
this.recognizeResult.push({

    dwgImportJobId: this._dwgImportJobId,
    status: c,
    fileName: n.name,
    size: n.size,
    dwgUrl: i,
    image: a[t],
    imgNormalURL: e.imgNormalURL[t],
    imgMiniURL: e.imgMiniURL[t],
    group: l,
    layout: o
})
},
loadFromLocal: function() {

    var e = this;
    this.imgurl = "plugin/underlayimg/temp/model.png";
    var t = D.Util.loadImageAsync(this.imgurl),
    n = new Promise((function(e, t) {

        $.ajax({

            url: "plugin/underlayimg/temp/model.json",
            type: "GET",
            dataType: "json"
        }).done((function(t) {

        e(t)
    })).fail((function() {

    t("error")
}))
}));
return Promise.all([n, t]).then((function(t) {

    e.data = t[0], e.image = t[1]
}))
},
executeImport: function(e, t, n) {

    var i = this;
    return (0, r.default)(a.default.mark((function o() {

        var r, l, s, c, u;
        return a.default.wrap((function(a) {

            for (;;) switch (a.prev = a.next) {

                case 0:
                return r = i, l = {

                    exceedSizeLimit: !1,
                    noLayerFound: !1,
                    emptyModelSpace: !1,
                    eLinesNotSupported: !1,
                    eNotImplementedYet: !1,
                    eBadDwgHeader: !1,
                    eDwgNeedsRecovery: !1,
                    eDwgOpenFail: !1,
                    eSpaceTooSmall: !1,
                    eFloorplanTooSmallOrIsBlock: !1,
                    eFloorplanIsBlock: !1,
                    eExecuteTimeout: !1,
                    unknown: !1,
                    customErrorType: void 0
                }, s = function(e) {

                var t = {

                    jobId: e,
                    group: n
                };
            return NWTK.mtop.DwgDrawImport.getDrawImportJobStatus({

                data: t
            }).then((function(e) {

            if (e  &&  e.ret[0].includes("SUCCESS")) return "string"  ==  typeof e.data ? JSON.parse(e.data) : e.data;
            throw new Error("getDrawImportJobStatus not expected return value!")
        }))
}, c = function(e) {

return new Promise((function(t, n) {

    var i;
    i = e.id, r.jobUtil  ||  (r.jobUtil = new S.JobUtils), r.jobUtil.watch((function() {

        return s(i)
    }), (function(e) {

    var a = e.status;
    "finish"   == =  a ? t(i) : "error"   == =  a ? (D.Util.logger.error("[importDWG] DWG Error - Failed to query importing cad job status."), e.err  &&  "timeout"   == =  e.err.type ? n({

        errorType: {

            customErrorType: "query_job_timeout_error"
        }
}) : n({

errorType: {

    customErrorType: "query_job_error"
}
})) : "fail"   == =  a  &&  u(i).then((function(e) {

D.Util.logger.error("[importDWG] DWG Error - Import cad job failed.");
var t = !1,
i = e.errorMsgs;
if (e.data) try {

    i = JSON.parse(e.data).errorMsgs
} catch (e) {
}
if (i.forEach((function(e) {

    return e.indexOf("eNotImplementedYet")  >=  0 ? (l.eNotImplementedYet = !0, void(t = !0)) : e.indexOf("eLinesNotSupported")  >=  0 ? (l.eLinesNotSupported = !0, void(t = !0)) : e.indexOf("eBadDwgHeader")  >=  0 ? (l.eBadDwgHeader = !0, void(t = !0)) : e.indexOf("eDwgNeedsRecovery")  >=  0 ? (l.eDwgNeedsRecovery = !0, void(t = !0)) : e.indexOf("eDwgOpenFail")  >=  0 ? (l.eDwgOpenFail = !0, void(t = !0)) : e.indexOf("eSpaceTooSmall")  >=  0 ? (l.eSpaceTooSmall = !0, void(t = !0)) : e.indexOf("eFloorplanTooSmallOrIsBlock")  >=  0 ? (l.eFloorplanTooSmallOrIsBlock = !0, void(t = !0)) : e.indexOf("eFloorplanIsBlock")  >=  0 ? (l.eFloorplanIsBlock = !0, void(t = !0)) : e.indexOf("eExecuteTimeout")  >=  0 ? (l.eExecuteTimeout = !0, void(t = !0)) : void 0
})), !t  &&  i.length) {

var a, o = Object.values(W),
r = E(i);
try {

    for (r.s(); !(a = r.n()).done;) {

        var s, c = a.value,
        u = E(o);
        try {

            for (u.s(); !(s = u.n()).done;) {

                var d = s.value;
                - 1  ! ==   c.indexOf(d)  &&  (l.customErrorType = d, t = !0)
            }
    } catch (e) {

    u.e(e)
} finally {

u.f()
}
}
} catch (e) {

r.e(e)
} finally {

r.f()
}
}
t  ||  (l.customErrorType = "query_job_unkown_fail"), n({

    errorType: l
})
})).catch((function(e) {

D.Util.logger.error("[importDWG] DWG Error - Failed to download .err file."), e.errorType ? n(e) : n({

    errorType: {

        customErrorType: "query_job_network_fail"
    }
});
var t = "[importDWG] DWG Error - Failed to download .err file.";
P.HSApp.App.getApp().errorLogger.push(t, {

    errorStack: e.stack ? e.stack : new Error(e),
    description: t,
    errorInfo: {

        info: e.errorType ? e : {

            customErrorType: "query_job_network_fail"
        },
    path: {

        file: "homestyler-tools-web/web/plugin/underlayimg/underlayimg.tsx",
        functionName: "watchJobPromise()"
    }
}
})
}))
}))
}))
}, u = function(e) {

var t = {

    jobId: e,
    data: "err"
};
return NWTK.mtop.DwgDrawImport.getDrawImportData({

    data: t
}).then((function(e) {

if (e  &&  e.ret[0].includes("SUCCESS")) {

    var t = (e.data  ||  {
    }).data;
return "string"  ==  typeof t ? JSON.parse(t) : t
}
throw new Error("getDrawImportData not expected return value!")
}))
}, a.abrupt("return", i._createJob(e, t, n).then((function(e) {

if (e  &&  e.ret[0].includes("SUCCESS")) return r._dwgImportJobId = e.data.id, c(e.data).then((function(e) {

    return r.getParsedDWGData(n)
}));
var t = new Error("createDrawImport not expected return value!");
throw t.errorType = {

    customErrorType: "create_job_error"
}, t
})).catch((function(e) {

throw e.errorType  ||  (e.errorType = {

    customErrorType: "create_job_network_error"
}), e
})));
case 1:
case "end":
return a.stop()
}
}), o)
})))()
},
_createJob: function(e, t, n) {

    if (e) {

        var i = {

            jobId: e,
            pngSpace: t.png_space,
            group: n
        };
    return NWTK.mtop.DwgDrawImport.createDrawImportWithJobId({

        data: i
    })
}
var a = {

    url: t.url,
    oneStep: "0"
};
return NWTK.mtop.DwgDrawImport.createDrawImport({

    data: a
})
},
getParsedDWGData: function(e) {

    e = e  ||  0;
    var t = {

        jobId: this._dwgImportJobId,
        data: "json",
        group: e
    };
return NWTK.mtop.DwgDrawImport.getDrawImportData({

    data: t
}).then((function(e) {

if (!e  ||  !e.ret[0].includes("SUCCESS")) {

    var t = new Error("[importDWG] DWG Error - Failed to download parsed dwg data.");
    throw t.errorType = {

        customErrorType: "get_parsed_data_error"
    }, t
}
try {

    return JSON.parse(e.data.data)
} catch (e) {

throw null  !=  e  &&  e.errorType  ||  (error.errorType = {

    customErrorType: "get_parsed_data_json_error"
}), error
}
})).catch((function(e) {

var t;
throw null  ! ==   (t = eror)  &&  void 0  ! ==   t  &&  t.errorType  ||  (e.errorType = {

    customErrorType: "get_parsed_data_network_error"
}), e
}))
},
showLayerSettingDialog: function(e) {

    var t = "layersetting-modal-root";
    if (document.getElementById(t)) {

        var n = document.getElementsByTagName("body")[0],
        i = document.getElementById(t);
        n.removeChild(i)
    }
if (!document.getElementById(t)) {

    var a = document.createElement("div");
    a.id = t,
    document.getElementsByTagName("body")[0].appendChild(a)
}
ReactDOM.render(React.createElement(w.default, {

    recognizeLayers: e,
    autoBuildLayer: this.autoBuildLayer.bind(this),
    extractDrawData: this.extractDrawData.bind(this),
    showSelectPngDialog: this.showSelectPngDialog.bind(this)
}), document.getElementById(t))
},
showFailedFilesDialog: function(e, t) {

    var n = this,
    i = document.querySelector("#plugin-container"),
    a = document.getElementById("failed-files-dialog");
    if (i) {

        a  &&  i.removeChild(a);
        var o = document.createElement("div");
        o.id = "failed-files-dialog",
        a = i.appendChild(o);
        var r,
        l = function(e) {

            var t;
            return null  ! ==   (t = adskUser.checkBenefit("whiteLabel", "tilelookAgentCustomization"))  &&  void 0  ! ==   t  &&  t.useful  &&  (e = e.replace("homestyler-support@service.alibaba.com", "contact@tilelook.com").replace("Homestyler", "Tilelook")),
            e
        };
    if (t) {

        var s = t.errorTitle,
        c = t.errorMessage;
        if (!c) return void console.error("Underlayimg: unknown error occurs");
        r = React.createElement(_.default, {

            errorTitle: s,
            errorMessage: l(c)
        })
} else if (e) {

var u = Array.from(new Set(e.map((function(e) {

    return e.fileName
})))),
d = this.recognizeResult.filter((function(t) {

    return !e.find((function(e) {

        return e.dwgImportJobId   == =  t.dwgImportJobId
    }))
}));
if (0   == =  d.length) {

    var p = ResourceManager.getString("plugin_cadunderlay_faildfilesdialog_check_and_retry");
    r = React.createElement(_.default, {

        errorTitle: ResourceManager.getString("plugin_cadunderlay_faildfilesdialog_title"),
        errorMessage: l(p)
    })
} else r = React.createElement(_.default, {

onCommit: function() {

    d.length > 0  &&  (n.recognizeResult = d, n.showSelectPngDialog())
},
failedFileNames: u
})
}
r  &&  ReactDOM.render(r, a)
}
},
hideFailedFilesDialog: function() {

    var e = document.getElementById("failed-files-dialog");
    e  &&  e.parentNode.removeChild(e)
}
},
D.Util = {

    moved: !1,
    logger: log.logger("hsw.plugin.underlayimg"),
    loadImageAsync: function(e) {

        if (Array.isArray(e)) {

            var t = [],
            n = [];
            return e.forEach((function(e) {

                var i = new Promise((function(t, i) {

                    var a = new Image;
                    ResourceManager.load(e, P.HSApp.Io.Load.LoadTypeEnum.ContentTopView, {

                        image: a,
                        skipCache: !0
                    }).then((function(e) {

                    D.Util.logger.debug("underlayimage loadImageAsync successfully"), n.push(e), t(e)
                })).catch((function(e) {

                D.Util.logger.error("underlayimage loadImageAsync loading failed");
                var t = "[importDWG] DWG Error - underlayimage loadImageAsync loading failed.";
                P.HSApp.App.getApp().errorLogger.push(t, {

                    errorStack: new Error(t),
                    description: t,
                    errorInfo: {

                        info: e,
                        path: {

                            file: "homestyler-tools-web/web/plugin/underlayimg/underlayimg.tsx",
                            functionName: "loadImageAsync()"
                        }
                }
        }), i(e)
}))
}));
t.push(i)
})),
Promise.all(t).then((function() {

    return n
}))
}
return new Promise((function(t, n) {

    var i = new Image;
    ResourceManager.load(e, P.HSApp.Io.Load.LoadTypeEnum.ContentTopView, {

        image: i,
        skipCache: !0
    }).then((function(e) {

    D.Util.logger.debug("underlayimage loadImageAsync successfully"), t(e)
})).catch((function(e) {

D.Util.logger.error("underlayimage loadImageAsync loading failed");
var t = "[importDWG] DWG Error - underlayimage loadImageAsync loading failed.";
P.HSApp.App.getApp().errorLogger.push(t, {

    errorStack: new Error(e),
    description: t,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/underlayimg/underlayimg.tsx",
            functionName: "loadImageAsync()"
        }
}
}), n(e)
}))
}))
},
getDisplayUnit: function() {

    return P.HSApp.App.getApp().appSettings.defaultDisplayLengthUnit
},
readDataAsUri: function(e, t) {

    var n = new FileReader,
    i = "";
    n.addEventListener("load", (function e(n) {

        i = n.target.result, this.removeEventListener("load", e), t  &&  t(i)
    }), !1),
n.readAsDataURL(e)
},
parseURL: function(e) {

    var t = "res/" + e;
    return /\.(gif|jpg|jpeg|png|svg|SVG|GIF|JPG|PNG)$/.test(e)  &&  (t = "res/ImgUnderlayImg/" + e),
    ResourceManager.parseURL(t, "./plugin/underlayimg/")
},
execute: function(e, t, n, i) {

    var a = this,
    o = function(e, t) {

        LiveHint.hide(),
        MessageBox.create("", [ResourceManager.getString("plugin_exportdwg_error_ok")], 0, {

            title: ResourceManager.getString("plugin_customizedModeling_cad_import_faild")
        }).show(),
    a.app.errorLogger.push("execute.import.fail", {

        description: ResourceManager.getString("plugin_customizedModeling_cad_import_faild"),
        errorInfo: {

            err: e,
            source: t
        }
})
},
r = function(t) {

    var a = t.id;
    self.jobUtil  ||  (self.jobUtil = new S.JobUtils),
    self.jobUtil.unWatch(),
    self.jobUtil.watch((function() {

        return function(e) {

            var t = {

                requestId: e
            };
        return NWTK.mtop.Import.getImg2fp({

            data: t
        }).then((function(e) {

        var t = e.data;
        return e  &&  e.ret[0].includes("SUCCESS")  &&  t  &&  -1   == =  t.er ? t : Promise.reject(t)
    })).catch((function(e) {

    return Promise.reject(e)
}))
}(a)
}), (function(t) {

var a = t.status;
if ("finish"   == =  a) try {

    if ("img2fp"   == =  e) setTimeout((function() {

        var e = JSON.parse(t.result);
        n(e), D.UI.setUIVisility(!0)
    }), 500);
else {

    var r = JSON.parse(t.result);
    0   == =  r.status ? n(r.scale, r.start_point, r.end_point) : n()
}
} catch (t) {

"img2fp"   == =  e  &&  D.UI.setUIVisility(!0), o(t, a), i(t)
} else "error"  ! ==   a  &&  "fail"  ! ==   a  ||  ("img2fp"   == =  e ? (D.UI.setUIVisility(!0), o(t.error  ||  "fail", a)) : n(), i())
}), (function(t) {

"img2fp"   == =  e ? (D.UI.setUIVisility(!0), o(t, "queryJob")) : n(), i()
}))
};
(function(t) {

    return "img2fp"   == =  e ? NWTK.mtop.Import.updateImg2fp({

        data: t
    }).then((function(e) {

    var t = e.data;
    return e  &&  e.ret[0].includes("SUCCESS")  &&  t ? (D.UI.img2meterRatio = t.scale  ||  D.UI.img2meterRatio, t) : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
})) : NWTK.mtop.Import.updateImg2fpScale({

data: t
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS")  &&  t ? t : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
})(t).then((function(e) {

r(e)
}), (function(t) {

"img2fp"   == =  e ? (D.UI.setUIVisility(!0), o(t, "requestJob")) : n(), i(t)
}))
},
createPanelRatio: function(e, t) {

    var n;
    if (D.UI.idImg2fpScale = !1, !D.UI.isAiDraw) return e();
    var i = {

        pictureURL: D.UI.imgurl
    },
a = adskUser.checkBenefit("whiteLabel", "importFloorplanFixArea"),
o = 0;
null  !=  a  &&  a.useful  &&  "number"  ==  typeof(null   == =  (n = a.payload)  ||  void 0   == =  n ? void 0 : n.amount)  &&  a.payload.amount > 0  &&  (o = a.payload.amount / 100),
NWTK.mtop.Import.updateImg2fpScale({

    data: i
}).then((function(n) {

var i = n.data,
r = i.result ? JSON.parse(i.result) : {
};
if (D.UI.idImg2fpScale = !!r.scale, null  !=  a  &&  a.useful) {

    o > 0 ? e(r.scale, r.start_point, r.end_point, r.display_number, r.precise_scale, Object.assign(T(T({
    }, t), {
}, {

meterWidth: 0,
pixelWidth: 180,
area: o,
isAuto: !0
}))) : LiveHint.show(ResourceManager.getString("plugin_autobuildwall_errordialog_title"), 3e3, void 0, {

status: LiveHint.statusEnum.warning,
canclose: !0
})
} else e(r.scale, r.start_point, r.end_point, r.display_number, r.precise_scale, t)
})).catch((function(t) {

null  !=  a  &&  a.useful ? LiveHint.show(ResourceManager.getString("plugin_autobuildwall_errordialog_title"), 3e3, void 0, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
}) : e(), P.HSApp.App.getApp().errorLogger.push("updateImg2fpScale.fail", {

description: "获取比例尺参数失败!",
errorInfo: {

    data: i
}
})
}))
}
}
}
