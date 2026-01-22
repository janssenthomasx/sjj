/**
 * Module: module_645535
 * Original ID: 645535
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243),
    i = a(n(796219)),
    r = a(n(420799)),
    l = a(n(751224)),
    s = a(n(684190)),
    c = a(n(999944)),
    d = a(n(126007)),
    u = a(n(474653)),
    p = a(n(690294)),
    g = n(635589),
    f = C(n(870507)),
    h = C(n(378959)),
    m = C(n(955596)),
    y = a(n(57640)),
    _ = a(n(736321)),
    v = n(518193);

    function C(e, t) {

        if ("function"  ==  typeof WeakMap) var n = new WeakMap,
        a = new WeakMap;
        return (C = function(e, t) {

            if (!t  &&  e  &&  e.__esModule) return e;
            var i, r, l = {

                __proto__: null,
                default: e
            };
        if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
        if (i = t ? a : n) {

            if (i.has(e)) return i.get(e);
            i.set(e, l)
        }
    for (var s in e) "default"  ! ==   s  &&  {
    }.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
})(e, t)
}

function b(e, t, n) {

    return t = (0, u.default)(t),
    (0, d.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
n(915241);
var w = v.HSApp.Util.Core.define("hsw.plugin.doorstone");
w.EditDoorStoneMessageEnum = {

    resetDoorStone: "resetDoorStone"
},
Object.freeze(w.EditDoorStoneMessageEnum);
var I = function(e) {

    function t() {

        return (0, s.default)(this, t),
        b(this, t, [{

                name: "door stone Plugin",
                description: "edit door stone in 3d model",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.MaterialImage, HSFPConstants.PluginType.Ngmmixpaint]
            }])
}
return (0, p.default)(t, e),
(0, c.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            M.init(e, t, this)
        }
}, {

key: "onDeactive",
value: function() {

    M.uninit()
}
}, {

key: "generateAlignRectPattern",
value: (n = (0, l.default)(i.default.mark((function e(t, n) {

    return i.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.abrupt("return", this.handler.generateAlignRectPattern(t, n));
            case 1:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(e, t) {

return n.apply(this, arguments)
})
}]);
var n
}(v.HSApp.Plugin.IPlugin),
M = {

    init: function(e, t, n) {

        var a = this;
        n.handler = this;
        var o = this._signalHook = new g.HSCore.Util.SignalHook(this);
        this._openingSignalHook = new g.HSCore.Util.SignalHook(this),
        this.app = e.app,
        this.selectionMgr = this.app.selectionManager,
        this.cmdMgr = this.app.cmdManager,
        this.catalogMgr = this.app.catalogManager,
        this.dependencies = t,
        this.catalogPlugin = t[HSFPConstants.PluginType.Catalog],
        this.catalogPlugin.signalItemClicked.listen(this.onCatalogItemClick, this),
        this.contextualToolsPlugin = t[HSFPConstants.PluginType.ContextualTools],
        this.propertyBarPlugin = t[HSFPConstants.PluginType.PropertyBar],
        this.materialImagePlugin = t[HSFPConstants.PluginType.MaterialImage],
        o.listen(this.propertyBarPlugin.signalPopulatePropertyBar, this._onPopulatePropertyBarV2),
        this.selectionMgr.signalSelectionChanged.listen(this.onSelectionChanged, this),
        this.cmdMgr.register([
            [HSFPConstants.CommandType.EditDoorStone, HSFPConstants.CommandType.OpenIndependentPanel, (0, m.default)(this.contextualToolsPlugin, this.catalogPlugin)],
            [HSFPConstants.CommandType.DoorStonesStatus, h.default],
            [HSFPConstants.CommandType.ToggleDoorStoneAlign, f.default],
            [HSFPConstants.CommandType.ApplyDoorStoneToAllDoors, y.default]
        ]),
    this.app.transManager.register(HSFPConstants.RequestType.ChangeDoorStoneStatus, h.ChangeDoorStoneStatusRequest).register(HSFPConstants.RequestType.ChangeDoorStone, m.ChangeDoorStoneRequest).register(HSFPConstants.RequestType.ChangeDoorStoneAlignRequest, f.ChangeDoorStoneAlignRequest).register(HSFPConstants.RequestType.ApplyDoorStoneToAllDoorsRequest, _.default),
    this.catalogMgr.getDefaultItem(HSCatalog.DefaultItemTypeEnum.DoorThreshold).then((function(e) {

        a.defaultMaterial = e;
        var t = g.HSCore.Material.Manager.instance();
        t.getMetaData(e.seekId)  ||  t.setMetaData(e)
    })),
this.PaintCmdMessageEnum = v.HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum,
this.MixPaintCmdMessageEnum = v.HSApp.PaintPluginHelper.Enum.MixPaintCmdMessageEnum,
this.TemplateTilesUtil = v.HSApp.PaintPluginHelper.Util.TemplateTilesUtil,
this.PaintService = v.HSApp.PaintPluginHelper.Util.PaintService,
this.MixPaintUtil = v.HSApp.PaintPluginHelper.Util.MixPaintUtil,
this.getGateStoneData()
},
uninit: function() {

    this._openingSignalHook.unlistenAll(),
    this._signalHook.unlistenAll()
},
getGateStoneData: function() {

    var e = this;
    this.catalogMgr.getDefaultItem("gateStone").then((function(t) {

        e.gateStoneData = t
    }))
},
getPropertyBarV2Items: function(e) {

    var t = this,
    n = v.HSApp.App.getApp(),
    a = n.transManager;
    if (n.activeEnvironmentId   == =  HSFPConstants.Environment.ContentMaterialReplace) return [];
    var o = this.entity.getBottomFace();
    if (!o) return [];
    var i = o.material,
    l = i.mixpaint ? i.mixpaint.mixPave.getUniqueRegion() : void 0,
    s = [];
    if (g.HSCore.Util.Math.isZero(e.z)  ||  g.HSCore.Util.Content.isParametricOpening(e)) {

        var c = {

            id: "door-stone",
            parentId: "style-setting-first-level",
            label: ResourceManager.getString("stonethreshold_btn_changetile"),
            order: 20,
            type: HSFPConstants.PropertyBarType.SecondLevelNode,
            onStatusChange: function(a) {

                var o;
                a  &&  t.MixPaintUtil.disconnectFaceGroupWithPrompt([t.entity.hostFace], {

                    type: "doorstone",
                    includeWallFaceGroup: !0,
                    includeFloorGroup: !0
                }, t.onEditDoorStoneStatus.bind(t), a, t.entity)  ||  t.onEditDoorStoneStatus(a, t.entity);
            var i = e instanceof g.HSCore.Model.Door ? "door" : "hole";
            null   == =  (o = n.signalCustomFunctionStart)  ||  void 0   == =  o  ||  o.dispatch({

                key: "house.template.doorstone.".concat(i)
            })
    },
status: !!e.isDoorStoneMaterialEnabled(),
items: [],
resetItem: {

    text: ResourceManager.getString("plugin_scalecontent_recover"),
    onResetClick: function() {

        var e = a.createRequest(HSFPConstants.RequestType.EditPavingOption, [l, {

                reset: !0
            }, {

            entity: o
        }]);
a.commit(e),
n.signalPropertyBarRefresh.dispatch()
}
}
};
if (s.push(c), e.isDoorStoneMaterialEnabled()) {

    var d,
    u,
    p = v.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getRealMaterialSeekId(i),
    f = function(e, t) {

        var n = v.HSApp.App.getApp();
        if (i.mixpaint) {

            var a = {

                entity: o
            },
        r = n.transManager.createRequest(HSFPConstants.RequestType.ChangeMaterialColorMode, [l, e, a]);
        n.transManager.commit(r),
        n.signalPropertyBarRefresh.dispatch()
    } else {

    var s = v.HSApp.App.getApp().transManager.createRequest(HSFPConstants.RequestType.EditMaterial, [o, faceType, {

            args: e,
            messageType: t
        }]);
n.transManager.commit(s),
n.signalPropertyBarRefresh.dispatch()
}
},
h = {

    blendRadioOnCheck: function(e) {

        var t = i.mixpaint ? v.HSApp.Util.ColorModeUtil.getColorModeCheckBoxValue(e) : g.HSCore.Material.ColorModeEnum.blend;
        f({

            colorMode: t
        }, v.HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum.colorMode)
},
wallpaperOnClick: function() {

    t.onAssignMaterial()
},
colorModeOnClick: function() {

    var e = g.HSCore.Material.ColorModeEnum.blend;
    i.mixpaint  &&  (e = new g.HSPaveSDK.RegionDecorator(l).getDefaultMaterial().isUseBlendOfMaterial() ? g.HSCore.Material.ColorModeEnum.texture : g.HSCore.Material.ColorModeEnum.blend);
    f({

        colorMode: e
    }, v.HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum.colorMode)
},
colorOnValueChange: function(e) {

    f({

        colorMode: g.HSCore.Material.ColorModeEnum.blend,
        blendColor: e
    }, v.HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum.blendColor)
},
replacePatternMaterialConfig: {

    onClick: function() {

        var e = v.HSApp.App.getApp().cmdManager;
        e.cancel();
        var t = e.createCommand(HSFPConstants.CommandType.MixPaint.ReplaceFacesMaterial, [
            [o]
        ]);
    e.execute(t)
}
},
expandParam: {

    jid: null   == =  (d = this.gateStoneData)  ||  void 0   == =  d ? void 0 : d.id,
    materialId: p,
    categoryId: null   == =  (u = this.gateStoneData)  ||  void 0   == =  u ? void 0 : u.categories[0]
}
},
m = {

    entity: o,
    material: i,
    propertyParam: {

        material: h,
        seam: {

            onReplaceClick: function() {

                t._willShowIndependentPanel(),
                t.catalogPlugin.openIndependentPanel({

                    types: [HSCatalog.CategoryTypeEnum.SC_Seam_Filler],
                    query: {

                        seekId: "dc8d03af-530a-4c1c-b28d-37ba77ba7cc0",
                        categoryId: "e537e285-798c-37a4-883e-e080803ddec5",
                        modelId: "dc8d03af-530a-4c1c-b28d-37ba77ba7cc0"
                    }
            }),
        t.catalogPlugin.signalIndependentHidden.listen(t.onProductPageHide, t)
    }
},
pavingOption: {
}
},
secondNodeId: "door-stone"
},
y = v.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getFaceMaterialPropertyBarItems(m);
y  &&  s.push.apply(s, (0, r.default)(y)),
s.push({

    id: "applyDoorStoneToAllDoors",
    parentId: "door-stone",
    type: HSFPConstants.PropertyBarType.Button,
    order: 250,
    data: {

        className: "applyBtn",
        level: "first",
        type: "default",
        text: ResourceManager.getString("plugin_contentstyler_apply_door_pocket"),
        onClick: function(n) {

            t.applyDoorStoneToAllDoors(e)
        }
}
})
}
if (g.HSCore.Util.Content.isParametricOpening(e)  ||  g.HSCore.Util.Math.isZero(e.z)  &&  !e.isDoorStoneMaterialEnabled()) {

    var _ = {

        id: "passMaterial",
        parentId: "style-setting-first-level",
        label: ResourceManager.getString("plugin_doorstone_pass_material"),
        order: 5,
        type: HSFPConstants.PropertyBarType.SecondLevelNode,
        items: [{

                id: "doorstoneswitch",
                parentId: "passMaterial",
                type: HSFPConstants.PropertyBarType.CheckBlock,
                data: {

                    label: ResourceManager.getString("Plugin_doorstone_switch_tips"),
                    blocks: [{

                            icon: "hs_shuxingmianban_yakoucaizhi",
                            checked: !e.getDoorStoneAlignSideStatus()
                        }],
                onChange: function() {

                    this.MixPaintUtil.disconnectFaceGroupWithPrompt([e], void 0, this.switchDoorStoneAlignSide.bind(this))  ||  this.switchDoorStoneAlignSide()
                }.bind(this)
        }
}]
};
s.push(_)
}
}
return s
},
_onPopulatePropertyBarV2: function(e) {

    var t = e.data,
    n = v.HSApp.App.getApp().selectionManager.selected(!1);
    if (1   == =  n.length  &&  this.defaultMaterial) {

        var a = n.map((function(e) {

            return e.entity
        })).filter((function(e) {

        return e instanceof g.HSCore.Model.Entity
    })),
o = this.entity = a[0];
if (o) {

    var i = o.getUniqueParent(),
    r = o instanceof g.HSCore.Model.Door  ||  o instanceof g.HSCore.Model.DOpening,
    l = o instanceof g.HSCore.Model.Hole,
    s = o instanceof g.HSCore.Model.Face  &&  i instanceof g.HSCore.Model.Hole;
    s  &&  (o = this.entity = i);
    var c = !1,
    d = g.HSCore.Util.DEntityUtils.getDHolesOfDModel(this.entity);
    if (d.length  &&  (c = !0, o = this.entity = d[0]), r  ||  l  ||  s  ||  c) {

        var u = this.getPropertyBarV2Items(o);
        t.xInsertCollection(2, u)
    }
}
}
},
onAssignMaterial: function() {

    this._willShowIndependentPanel();
    var e = this.cmdMgr.createCommand(HSFPConstants.CommandType.EditDoorStone, [this.entity]);
    e.showGizmo = !1,
    this.cmdMgr.execute(e)
},
switchDoorStoneAlignSide: function() {

    var e = this.cmdMgr.createCommand(HSFPConstants.CommandType.ToggleDoorStoneAlign, [this.entity]);
    this.cmdMgr.execute(e),
    this.cmdMgr.complete(e)
},
_willShowIndependentPanel: function() {

    this.cmdMgr.cancel(),
    this.catalogPlugin.closeIndependent()
},
generateAlignRectPattern: function(e, t) {

    return (0, l.default)(i.default.mark((function n() {

        var a, o, r, l, s, c, d;
        return i.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                return a = new g.HSPaveSDK.MetaDecorator(e).getTemplateMetaSeekId(), o = a ? [a, e.seekId] : [e.seekId], n.next = 1, HSCatalog.Manager.instance().getProductsBySeekIds(o);
                case 1:
                return r = a ? v.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.createCustomizedPattern(a, e.seekId) : (new g.HSPaveSDK.PatternApi).createDefaultPattern(e.seekId), (new g.HSPaveSDK.PatternApi).setSeamWidth(r, 0), l = t.getBottomFace(), (s = new g.HSCore.Model.MixPaint).faceEntity = l, s.faceId = g.HSCore.Util.Face.getFaceType(l), c = g.HSCore.Util.BackgroundPath.getCurvePath(l), s.updateBackgroundPolygon(c), s.mixPave.regions[0].pattern = r, (d = new g.HSCore.Material.Material).mixpaint = s, d.seekId = e.seekId, n.abrupt("return", d);
                case 2:
                case "end":
                return n.stop()
            }
    }), n)
})))()
},
onEditDoorStoneStatus: function(e, t) {

    var n = this,
    a = function() {

        var n = this.cmdMgr,
        a = n.createCommand(HSFPConstants.CommandType.DoorStonesStatus, [t]);
        a.showGizmo = !1,
        n.execute(a, t, e, this.contextualToolsPlugin),
        n.complete(a)
    }.bind(this);
if (t.getBottomFaceMaterial()) a();
else {

    var o = function() {

        var e = (0, l.default)(i.default.mark((function e() {

            var o, r;
            return i.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return o = g.HSCore.Material.Util.getMaterialData(n.defaultMaterial), e.next = 1, n.generateAlignRectPattern(o, t);
                    case 1:
                    r = e.sent, t.setBottomFaceMaterial(r), a();
                    case 2:
                    case "end":
                    return e.stop()
                }
        }), e)
})));
return function() {

    return e.apply(this, arguments)
}
}();
o()
}
},
applyDoorStoneToAllDoors: function(e) {

    var t = this.cmdMgr.createCommand(HSFPConstants.CommandType.ApplyDoorStoneToAllDoors, [e]);
    this.cmdMgr.execute(t),
    this.cmdMgr.complete(t)
},
_onEditMaterialCmdHandler: function() {

    this._launchCmd(this.cmdMgr, HSFPConstants.CommandType.EditMaterial, this.entity.getBottomFace())
},
_launchCmd: function(e, t, n, a, o, i) {

    var r = e.createCommand(t, [n, a, o, i]);
    return r.type   == =  HSFPConstants.CommandType.EditMaterial  &&  (r.showGizmo = !1),
    e.execute(r),
    r
},
onCatalogItemClick: function(e) {

    var t = e.data;
    if ((this.entity instanceof g.HSCore.Model.Opening  ||  this.entity instanceof g.HSCore.Model.ParametricDoor)  &&  !this.cmdMgr.current  &&  this.entity.isDoorStoneMaterialEnabled()  &&  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_all_seamfiller)) {

        var n = v.HSApp.App.getApp(),
        a = n.transManager,
        o = this.entity.getBottomFace(),
        i = {

            material: v.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getSeamMaterialArgs(t)
        },
    r = o.material.mixpaint.mixPave.getUniqueRegion(),
    l = a.createRequest(HSFPConstants.RequestType.ChangePolygonSeam, [r, i, {

            entity: o
        }]);
a.commit(l),
n.signalContextualtoolRefresh.dispatch({

    forceUpdate: !0
}),
n.signalPropertyBarRefresh.dispatch()
}
},
onSelectionChanged: function() {

    if (this.entity = void 0, this.app.getActive3DView()) {

        var e = this.selectionMgr.selected(!1);
        if (1   == =  e.length) {

            var t = e[0].entity;
            if (t instanceof g.HSCore.Model.Opening) {

                this.entity = t;
                var n = this.entity.getBottomFace();
                if (n) {

                    var a = n.material.seekId,
                    o = v.HSApp.App.getApp().materialManager;
                    a  &&  "local"  ! ==   a  &&  (o.getMetaData(a)  ||  this.catalogMgr.getProductBySeekId(a).then((function(e) {

                        o.setMetaData(e), v.HSApp.App.getApp().signalContextualtoolRefresh.dispatch(), v.HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
                    })))
            }
    }
}
}
}
};
v.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.DoorStone, I)
}
