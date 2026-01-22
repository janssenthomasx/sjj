/**
 * Module: module_638716
 * Original ID: 638716
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(813340)),
l = log.logger("hsw.plugin.userinputPlugin");
t.default = function() {

    return (0, o.default)((function e() {

        (0, a.default)(this, e)
    }), [{

        key: "init",
        value: function(e) {

            this._app = e.app, this._dependencies = e.dependencies, this.signalCopyOccurred = e.signalCopyOccurred, this.signalPasteOccurred = e.signalPasteOccurred, this.signalCutOccurred = e.signalCutOccurred, this.prefix = e.prefix, this.isCopyPastEnable = !0, this._clipboardData = null, this.hotkey = new r.default({

                app: this._app,
                actions: e.actions
            }), this.actions = e.actions, this._setClipboardListeners(), this._setMousePostionListeners()
    }
}, {

key: "uninit",
value: function() {
}
}, {

key: "duplicateMaterialAndDraw",
value: function() {

    document.execCommand("copy")
}
}, {

key: "_setClipboardListeners",
value: function() {

    var e = this;
    document.addEventListener("copy", (function(t) {

        if (e.isCopyPastEnable  &&  !e._forbiddingCopyAndPaste()) {

            var n = e._app.selectionManager.selected()[0];
            if (n instanceof HSCore.Model.Cornice  ||  n instanceof HSCore.Model.Baseboard) HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.copyMolding(n);
            else {

                var i = window.getSelection();
                if (i  &&  i.toString().length > 0) return;
                t  &&  t.clipboardData  &&  (e._clipboardData = t.clipboardData), e._dispatchSignal("copy")
            }
        t.preventDefault()
    }
})), document.addEventListener("cut", (function(t) {

if (e.isCopyPastEnable  &&  !e._forbiddingCopyAndPaste()) {

    var n = window.getSelection();
    n  &&  n.toString().length > 0  ||  (t  &&  t.clipboardData  &&  (e._clipboardData = t.clipboardData), e._dispatchSignal("cut"), t.preventDefault())
}
})), document.addEventListener("paste", (function(t) {

if (e.isCopyPastEnable  &&  !e._forbiddingCopyAndPaste()) {

    (window.clipboardData  &&  window.clipboardData.getData ? window.clipboardData.getData("Text") : t.clipboardData.getData("Text"))  ||  (t  &&  t.clipboardData  &&  (e._clipboardData = t.clipboardData), e._dispatchSignal("paste"), t.preventDefault())
}
}))
}
}, {

key: "_setMousePostionListeners",
value: function() {

    var e = this;
    this.mousePosition_ = {

        x: 0,
        y: 0
    }, document.addEventListener("mousemove", (function(t) {

    e.mousePosition_.x = t.clientX, e.mousePosition_.y = t.clientY
}))
}
}, {

key: "_forbiddingCopyAndPaste",
value: function() {

    var e = this._app.selectionManager.selected()[0];
    return !!(this._app.is3DViewActive()  &&  e  &&  e.metadata  &&  e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Obstacle))
}
}, {

key: "_dispatchSignal",
value: function(e) {

    switch (e) {

        case "cut":
        this.signalCutOccurred.dispatch();
        break;
        case "copy":
        this.signalCopyOccurred.dispatch();
        break;
        case "paste":
        this.signalPasteOccurred.dispatch()
    }
}
}, {

key: "_getDataType",
value: function(e) {

    return "".concat(this.prefix, "-").concat(e)
}
}, {

key: "_getDataFormat",
value: function(e) {

    return this._getDataType(e)
}
}, {

key: "setIsReplaceable_",
value: function(e) {

    this.actions.isReplaceable = e
}
}, {

key: "setIsDeletable_",
value: function(e) {

    this.actions.isDeletable = e
}
}, {

key: "getJSON",
value: function(e) {

    if (this._clipboardData) try {

        var t = this._getDataType(e),
        n = this._getDataFormat(e),
        i = this._clipboardData.getData(n);
        if (i) {

            var a = HSCore.Util.Object.JSONParse(i);
            if (a.type   == =  t) return a.value
        }
} catch (e) {

l.error("getJSON() " + e.stack  ||  0);
var o = "[Plugin userinput]: getJSON() error";
HSApp.App.getApp().errorLogger.push(o, {

    errorStack: e.stack  ||  new Error(o),
    description: o,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/userinput/handler.js",
            functionName: "getJSON()"
        }
}
})
}
}
}, {

key: "setJSON",
value: function(e, t) {

    if (!this._clipboardData) return !1;
    try {

        var n = this._getDataType(e),
        i = this._getDataFormat(e),
        a = {

            type: n,
            value: t
        };
    return this._clipboardData.setData(i, HSCore.Util.Object.JSONStringify(a)), !0
} catch (e) {

l.error("setJSON() " + e.stack  ||  0);
var o = "[Plugin userinput]: setJSON() error";
HSApp.App.getApp().errorLogger.push(o, {

    errorStack: e.stack  ||  new Error(o),
    description: o,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/userinput/handler.js",
            functionName: "setJSON()"
        }
}
})
}
return !1
}
}, {

key: "fireCopy",
value: function() {

    document.execCommand("copy")
}
}, {

key: "fireCut",
value: function() {

    document.execCommand("cut")
}
}, {

key: "firePaste",
value: function() {

    document.execCommand("paste")
}
}, {

key: "setCopyPasteEnable",
value: function(e) {

    this.isCopyPastEnable = e
}
}])
}()
}
