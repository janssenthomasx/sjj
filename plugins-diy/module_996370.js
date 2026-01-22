/**
 * Module: module_996370
 * Original ID: 996370
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(713688)),
    c = a(n(690294)),
    d = a(n(921959));

    function u(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
n(23052);
var g = function(e) {

    function t() {

        return (0, o.default)(this, t),
        u(this, t, [{

                name: "ezhome edit design plugin",
                description: "ezhome edit design for floorplan",
                dependencies: [HSFPConstants.PluginType.CommonUI, HSFPConstants.PluginType.Persistence]
            }])
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var a, o, i, r, c;
            (a = t, o = "onActive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(i, e)
            } : c)([e, n]), this.commonUI = n[HSFPConstants.PluginType.CommonUI], this.persistPlugin = n[HSFPConstants.PluginType.Persistence]
    }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "showDialog",
value: function(e) {

    var t = this;
    return this.persistPlugin.ensureSaved().then((function(n) {

        return new Promise((function(a, o) {

            if (n) {

                var i, r, l, s = HSApp.App.getApp().designMetadata,
                c = function() {

                    a(!1), t.persistPlugin.signalSaveProcess.dispatch({

                        process: "editDialog",
                        description: "用户取消保存编辑详情",
                        saveType: "update",
                        needLog: !0
                    })
            };
        t.documentStatus = s.get("documentStatus"), t.assetId = s.get("designId"), t.sid = adskUser.sid;
        var u = t.commonUI.createDropdownMenu;
        l = React.createElement(d.default, {

            assetid: t.assetId,
            documentStatus: t.documentStatus,
            dropdown: u,
            onSave: function(e) {

                s.set("designName", e.name), s.set("documentStatus", e.status), s.set("address", e.address), s.set("basicAttributes", e.basicAttributes), a(!0), t.persistPlugin.signalSaveProcess.dispatch({

                    process: "editDialog",
                    description: "用户点击了编辑详情保存按钮",
                    saveType: "update",
                    needLog: !0
                })
        },
    onCancel: c,
    checkDesignInfoValidity: e  &&  e.checkDesignInfoValidity
}), r = {

windowname: "editdesigndialog",
title: ResourceManager.getString("toolBar_edit_properties"),
contents: l,
width: 500,
submitcall: function() {
},
cancelcall: c
}, i = t.commonUI.createPopupwindow(r), t.activePage = ReactDOM.render(i, document.querySelector(".popupcontainer"))
}
}))
}))
}
}, {

key: "hideDiglog",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.EditDesign, g)
}
