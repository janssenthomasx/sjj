/**
 * Module: module_523014
 * Original ID: 523014
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(796219)),
i = o(n(751224)),
r = o(n(684190)),
l = o(n(999944)),
s = o(n(710034)),
c = n(786401),
u = n(359718),
d = o(n(75047));
t.default = function() {

    return (0, l.default)((function e(t) {

        (0, r.default)(this, e), this._app = HSApp.App.getApp();
        var n = t[HSFPConstants.PluginType.Toolbar];
        this.toolbar = new s.default(this, n), this._app.registerEnvironment(HSFPConstants.Environment.EditOriginDesign, new d.default(this._app, t)), this._signalHook = new HSCore.Util.SignalHook(this)
    }), [{

        key: "init",
        value: function() {

            this.registerCommands(), this.toolbar.injectDefaultToolbar()
        }
}, {

key: "registerCommands",
value: function() {

    this._app.cmdManager.register(c.CmdSaveOriginDesignName, c.CmdSaveOriginDesign)
}
}, {

key: "onSaveOriginDesignItemClicked",
value: (t = (0, i.default)(a.default.mark((function e() {

    var t;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t = this.getOriginalAccessoryAssetId()) {

                e.next = 1;
                break
            }
        return e.abrupt("return", this.saveOriginDesign());
        case 1:
        this.executeSaveOriginExtend(t, this.saveOriginDesign.bind(this));
        case 2:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function() {

return t.apply(this, arguments)
})
}, {

key: "executeSaveOriginExtend",
value: function(e, t, n) {

    (0, u.executeSaveOriginExtend)(e).then((function(e) {

        var o = e.responseStatus,
        a = e.dataList;
        if (o  ! ==   HSApp.Interface.ServiceExtend.ResponseStatus.Cancel)
        if (o  ! ==   HSApp.Interface.ServiceExtend.ResponseStatus.None) {

            var i, r, l;
            t(), a.forEach((function(e) {

                e  &&  e.callback  &&  e.callback()
            }))
    } else {

    var s = (i = ResourceManager.getString("plugin_spacerebuild_reSaved_msgbox_cancel"), r = ResourceManager.getString("plugin_spacerebuild_reSaved_msgbox_sure"), l = ResourceManager.getString("plugin_spacerebuild_reSaved_msgbox_title"), MessageBox.create("", [i, r], 1, {

        title: l,
        disablemask: !0
    }));
s.show((function(e) {

    if (0  ! ==   e) return n  &&  n();
    s.close().then((function() {

        t()
    }))
}), {

closeByOkButton: !1
})
}
else n  &&  n()
}))
}
}, {

key: "saveOriginDesign",
value: function() {

    if (this._app.cmdManager.cancel(), this._app.designMetadata.get("designId")) return this._doSave();
    var e, t, n, o = (e = ResourceManager.getString("plugin_spacerebuild_ensureSaved_msgbox_content"), t = ResourceManager.getString("plugin_spacerebuild_ensureSaved_msgbox_btn_ok"), n = ResourceManager.getString("plugin_spacerebuild_ensureSaved_msgbox_title"), MessageBox.create(e, [t], 0, {

        title: n,
        disablemask: !0
    })),
a = this,
i = this._app.pluginManager.getPlugin("hsw.plugin.persistence.Plugin");
i.ensureSaved(o).then((function(e) {

    e  &&  i.execteActionWithCheckSavingStatus((function() {

        a._doSave()
    }))
}))
}
}, {

key: "onEditOriginDesignItemClicked",
value: function() {

    var e = this.getOriginalAccessoryAssetId();
    if (!e) {

        var t = ResourceManager.getString("plugin_spacerebuild_menuitem_edit_origin_design_neadSaved");
        return LiveHint.show(t, 2e3, null, {

            status: LiveHint.statusEnum.warning
        })
}
this.intoEditOriginDesign(e)
}
}, {

key: "exitEditOriginDesign",
value: function(e) {

    this._app.setActiveFloorplan(e, !1)
}
}, {

key: "intoEditOriginDesign",
value: (e = (0, i.default)(a.default.mark((function e(t) {

    var n, o, i, r, l, s, c, u = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!this._app.isFloorplanDirty) {

                e.next = 1;
                break
            }
        return n = this._app.pluginManager.getPlugin("hsw.plugin.persistence.Plugin"), e.next = 1, n.save();
        case 1:
        o = this._app.appParams.assetId, i = this._app.activeEnvironmentId, r = this._app.floorplan, s = function() {

            u._app.activateEnvironment(HSFPConstants.Environment.EditOriginDesign, {

                originalAccessoryAssetId: t,
                preAssetId: o,
                preEnvironmentId: i,
                escEnvironment: function() {

                    u.exitEditOriginDesign(r), l  &&  l.end()
                },
            executeSaveOriginExtend: u.executeSaveOriginExtend
        }), u._app.pluginManager.getPlugin("hsw.plugin.persistence.Plugin").setAutoSaveOn(!1)
}, c = ResourceManager.getString("load_product_start"), LiveHint.show(c, void 0, void 0, {

status: LiveHint.statusEnum.loading
}), l = this._app.transManager.startSession(), this.openOriginalAccessory(t).then((function() {

window.setTimeout((function() {

    s(), LiveHint.hide()
}))
})).catch((function(e) {

var t, n;
if (null  !=  e  &&  null  ! ==   (t = e.ret)  &&  void 0  ! ==   t  &&  null  ! ==   (n = t.some)  &&  void 0  ! ==   n  &&  n.call(t, (function(e) {

    return null  ==  e ? void 0 : e.includes("FAIL_BIZ_PERMISSION_DENIED")
}))) {

var o = ResourceManager.getString("load_design_notAllow");
return LiveHint.show(o, 5e3, void 0, {

    status: LiveHint.statusEnum.warning
})
}
var a = ResourceManager.getString("load_product_error");
return LiveHint.show(a, 5e3, void 0, {

    status: LiveHint.statusEnum.warning
})
}));
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function(t) {

return e.apply(this, arguments)
})
}, {

key: "openOriginalAccessory",
value: function(e) {

    return this.loadDesignFromServer(e, adskUser.sid)
}
}, {

key: "loadDesignFromServer",
value: function(e, t) {

    var n = this;
    return HSApp.Io.Request.Design.loadDesign(e, t).then((function(t) {

        var o = new HSCore.Doc.Metadata;
        o.fromObject(HSCore.Doc.Metadata.getDesignMeta(e, t));
        var a = JSON.parse(t.data);
        return n._app.docManager.newDocument(a, o.toObject(), e, !1)
    })).then((function(e) {

    var t = e.floorplan;
    return n._app.setActiveFloorplan(t, !1)
}))
}
}, {

key: "getOriginalAccessoryAssetId",
value: function() {

    return this._app.floorplan.designMetadata.get("originalAccessoryAssetId")
}
}, {

key: "_doSave",
value: function() {

    if (this._app.designMetadata.get("designId")) {

        var e = this._app.cmdManager,
        t = e.createCommand(c.CmdSaveOriginDesignName);
        e.execute(t)
    }
}
}]);
var e,
t
}()
}
