/**
 * Module: Handler
 * Original ID: 452218
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = i(n(796219)),
r = i(n(751224)),
o = i(n(684190)),
s = i(n(999944)),
l = n(917361),
u = i(n(184662)),
c = i(n(389119)),
d = i(n(37302));
t.Handler = function() {

    return (0, s.default)((function e() {

        (0, o.default)(this, e)
    }), [{

        key: "init",
        value: function(e) {

            this.suckedMaterial = void 0, this._dependencies = e.dependencies, this._app = e.app, this._cmdMgr = this._app.cmdManager, this._toolbarPlugin = this._dependencies[HSFPConstants.PluginType.Toolbar], this._contextualToolsPlugin = this._dependencies[HSFPConstants.PluginType.ContextualTools], this._materialImagePlugin = this._dependencies[HSFPConstants.PluginType.MaterialImage], this.propertyBarPlugin = this._dependencies[HSFPConstants.PluginType.PropertyBar], this._signalHook = new HSCore.Util.SignalHook(this), this._eventTrack = HSApp.Util.EventTrack.instance();
            var t = HSFPConstants.CommandType;
            this._cmdMgr.register(t.MaterialBrush, l.CmdMaterialBrush), this._app.transManager.register(HSFPConstants.RequestType.MaterialBrush, l.MaterialBrushRequest), this._app.transManager.register(HSFPConstants.RequestType.ProxyMaterialBrushRequest, d.default), this._signalHook.listen(this._cmdMgr.signalCommandStarted, this._onCmdStart), this._signalHook.listen(this._cmdMgr.signalCommandTerminating, this._onCmdEnd), this._strategies = [new u.default(this._dependencies)]
        }
}, {

key: "_injectDefaultToolbar",
value: function() {

    var e = this;
    this._toolbarPlugin.getItem("toolBar_assistant").add({

        name: "toolBar_edit_materialbrush",
        type: "image",
        label: ResourceManager.getString("toolBar_material_brush_with_hotkey"),
        order: 200,
        icon: "plugin/toolbar/res/ImgToolBar/material_brush.svg",
        hotkey: {

            win: ["ctrl+b", "b"],
            mac: ["meta+b", "b"]
        },
    popover: {

        placement: "bottomL",
        trigger: "hover",
        imageUrl: c.default,
        text: ResourceManager.getString("toolBar_material_brush_popover")
    },
onclick: function() {

    e.enterMaterialBrush()
}
})
}
}, {

key: "enterMaterialBrush",
value: (e = (0, r.default)(a.default.mark((function e() {

    var t, n, i, r, o, s, u, c;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, this.checkEnterRights();
            case 1:
            if ((n = e.sent).canEnter) {

                e.next = 2;
                break
            }
        return this.showMarketModal("materialBrush"), e.abrupt("return");
        case 2:
        n.success  &&  n.amount > 0  &&  this.payTrialCost();
        case 3:
        if (i = "house.template.material.brush", !(this._cmdMgr.current instanceof l.CmdMaterialBrush)) {

            e.next = 4;
            break
        }
    return this._cmdMgr.complete(), null   == =  (r = this._app.signalCustomFunctionTerminated)  ||  void 0   == =  r  ||  r.dispatch({

        key: i
    }), e.abrupt("return");
case 4:
if (null   == =  (t = this._app.signalCustomFunctionStart)  ||  void 0   == =  t  ||  t.dispatch({

    key: i
}), o = [HSFPConstants.CommandType.AddMaterial], this._cmdMgr.current  &&  !o.includes(this._cmdMgr.current.type)  &&  this._cmdMgr.complete(this._cmdMgr.current), s = this._app.activeEnvironmentId, this._eventTrack.track(HSApp.Util.EventGroupEnum.Toolbar, "toolBar_material_brush_event", {

sEnvironment: s
}), this._isValidEnvironment(s)) {

e.next = 5;
break
}
return e.abrupt("return");
case 5:
this.is2DViewValidEnvironment(s)  ||  this._app.switchTo3DView(), this._app.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu).hideLeftMenu(), u = this._dependencies, c = this._cmdMgr.createCommand(HSFPConstants.CommandType.MaterialBrush, [u, this]), this._cmdMgr.execute(c);
case 6:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return e.apply(this, arguments)
})
}, {

key: "needCheckBenefit",
value: function() {

    var e = [HSFPConstants.Environment.MixPaint, HSFPConstants.Environment.CustomizedPM, HSFPConstants.Environment.TPZZCabinet, HSFPConstants.Environment.ConcealedWorkV2],
    t = this._app.activeEnvironmentId;
    return "fp"   == =  HSApp.Config.TENANT  &&  !adskUser.isEnterprise  &&  !e.includes(t)
}
}, {

key: "getBenefitAmount",
value: function() {

    var e;
    return this.needCheckBenefit() ? null   == =  (e = adskUser.checkBenefit("materialBrush"))  ||  void 0   == =  e  ||  null   == =  (e = e.payload)  ||  void 0   == =  e ? void 0 : e.amount : -1
}
}, {

key: "checkEnterRights",
value: function() {

    return this.firstLoginPlugin = HSApp.App.getApp().pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin"), this.needCheckBenefit() ? this.firstLoginPlugin.checkEnterRights("materialBrush") : {

        success: !0,
        amount: -1,
        canEnter: !0
    }
}
}, {

key: "payTrialCost",
value: function() {

    return this.firstLoginPlugin.payTrialCost("materialBrush")
}
}, {

key: "showMarketModal",
value: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
    e  &&  e.showMarketModal("render", "materialBrush")
}
}, {

key: "_onEnvironmentChange",
value: function(e) {

    var t = this._toolbarPlugin.getItem("toolBar_assistant/toolBar_edit_materialbrush", this._toolbarPlugin.ToolbarIdEnum.DEFAULT_TOOLBAR_ID);
    if (t) {

        var n = e.data.newEnvironmentId;
        this._isValidEnvironment(n) ? t.enable() : (t.disable(), this._cmdMgr.current instanceof l.CmdMaterialBrush  &&  this._cmdMgr.complete())
    }
}
}, {

key: "_isValidEnvironment",
value: function(e) {

    return e  ! ==   HSFPConstants.Environment.ConcealedWorkV2
}
}, {

key: "is2DViewValidEnvironment",
value: function(e) {

    return [HSFPConstants.Environment.NCustomizedBackgroundWall, HSFPConstants.Environment.NCustomizedCeilingModel, HSFPConstants.Environment.NCustomizedPlatform].includes(e)
}
}, {

key: "_onCmdStart",
value: function(e) {

    var t = e.data.cmd;
    t instanceof l.CmdMaterialBrush  &&  this._signalHook.listen(t.signalSuckedMaterialChanged, this._onSuckedMaterialChanged)
}
}, {

key: "_onCmdEnd",
value: function(e) {

    var t = e.data.cmd;
    t instanceof l.CmdMaterialBrush  &&  t.signalSuckedMaterialChanged.unlisten(this._onSuckedMaterialChanged, this)
}
}, {

key: "_onSuckedMaterialChanged",
value: function(e) {

    if (this._contextualToolsPlugin  &&  this._cmdMgr.current instanceof l.CmdMaterialBrush)
    if (""   == =  e.data.material.materialData.textureURI) HSApp.App.getApp().materialManager.getImageFromMaterialData(e.data.material.materialData).then(function(t) {

        e.data.material.textureURI = t;
        var n = this._initPropertyBarMaterialItemsV2(e.data);
        this.propertyBarPlugin.showProperty(n)
    }.bind(this));
else {

    var t = this._initPropertyBarMaterialItemsV2(e.data);
    this.propertyBarPlugin.showProperty(t)
}
}
}, {

key: "_initPropertyBarMaterialItemsV2",
value: function(e) {

    var t = e.material  &&  e.material.materialData,
    n = "";
    t  &&  (t.textureURI ? n = HSCore.Material.Util.getIconURI(t.textureURI) : null  !=  t.color  &&  (n = function(e, t, n) {

        var i = "000000".concat(n.toString(16)).slice(-6),
        a = HSCore.Util.ObjectPool.getInstance().get("Canvas"),
        r = a.getContext("2d");
        a.width = e, a.height = t, r.fillStyle = "#".concat(i), r.fillRect(0, 0, e, t);
        var o = a.toDataURL("image/png");
        return a.xRelease(), o
    }(51, 19, t.color)));
var i = {

    id: "parameter-setting-first-level",
    parentId: "sizecard",
    label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
    type: HSFPConstants.PropertyBarType.FirstLevelNode,
    items: [{

            id: "wallPaperButton",
            parentId: "parameter-setting-first-level",
            type: HSFPConstants.PropertyBarType.ImageButton,
            order: 100,
            data: {

                src: n,
                label: ResourceManager.getString("plugin_materialbrush_sucked_material"),
                disabled: !0,
                onclick: function() {
                },
            onerror: function(e) {

                var t = e.target;
                $(t).css("visibility", "hidden"), $(t).parent().addClass("noimg")
            }
    }
}],
order: 1,
className: "parameter-setting-first-level"
},
a = [{

        id: "sucked_material",
        label: ResourceManager.getString("plugin_right_propertybar_base_attribute"),
        type: HSFPConstants.PropertyBarType.PropertyBar
    }];
return a.push(i), a
}
}, {

key: "uninit",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "execute",
value: function(e) {

    var t = this._app.activeEnvironmentId;
    this._eventTrack.track(HSApp.Util.EventGroupEnum.Toolbar, "toolBar_material_brush_event", {

        sEnvironment: t
    });
var n = this._dependencies,
i = this._cmdMgr.createCommand(HSFPConstants.CommandType.MaterialBrush, [n, this, e]);
this._cmdMgr.execute(i)
}
}, {

key: "registerStrategy",
value: function(e) {

    this._strategies.push(e)
}
}, {

key: "unregisterStrategy",
value: function(e) {

    this._strategies.splice(this._strategies.indexOf(e), 1)
}
}, {

key: "getStrategies",
value: function() {

    return this._strategies
}
}, {

key: "suckMaterialFromMesh",
value: function(e) {

    for (var t = 0, n = this._strategies.length; t < n; t++) {

        var i = this._strategies[t];
        if (i.isSuckable(e)) {

            var a = i.suck(e);
            return a  &&  HSApp.Util.Material.getMaterialMetaData(a.materialData.seekId), a
        }
}
}
}]);
var e
}()
}
