/**
 * Module: module_30905
 * Original ID: 30905
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243),
    o = a(n(684190)),
    i = a(n(999944)),
    s = a(n(126007)),
    l = a(n(474653)),
    u = a(n(690294)),
    c = h(n(695716)),
    d = h(n(199866)),
    p = h(n(721461)),
    f = h(n(998004)),
    g = h(n(512471));

    function h(e, t) {

        if ("function"  ==  typeof WeakMap) var n = new WeakMap,
        a = new WeakMap;
        return (h = function(e, t) {

            if (!t  &&  e  &&  e.__esModule) return e;
            var o, i, s = {

                __proto__: null,
                default: e
            };
        if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
        if (o = t ? a : n) {

            if (o.has(e)) return o.get(e);
            o.set(e, s)
        }
    for (var l in e) "default"  ! ==   l  &&  {
    }.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
})(e, t)
}

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
n(16218);
var y = function(e) {

    function t() {

        return (0, o.default)(this, t),
        v(this, t, [{

                name: "AddOpeningPocketPlugin",
                description: "Add opening pocket plugin",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.ContentStyler, HSFPConstants.PluginType.Ngmmixpaint]
            }])
}
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            S.init(e, t)
        }
}, {

key: "onDeactive",
value: function() {

    S.uninit()
}
}])
}(HSApp.Plugin.IPlugin),
S = {

    init: function(e, t) {

        var n = this._signalHook = new HSCore.Util.SignalHook(this);
        this._openingSignalHook = new HSCore.Util.SignalHook(this),
        this.app = e.app,
        this.selectionMgr = this.app.selectionManager,
        this.cmdMgr = this.app.cmdManager,
        this.catalogMgr = this.app.catalogManager,
        this.transMgr = this.app.transManager,
        this.contextualToolsPlugin = t[HSFPConstants.PluginType.ContextualTools],
        this.propertyBarPlugin = t[HSFPConstants.PluginType.PropertyBar],
        this.catalogPlugin = t[HSFPConstants.PluginType.Catalog],
        this.contentStylerPlugin = t[HSFPConstants.PluginType.ContentStyler],
        this.mixpaintPlugin = t[HSFPConstants.PluginType.Ngmmixpaint],
        this.hasReplaceProductPocket = !1;
        var a = HSFPConstants.CommandType;
        this.cmdMgr.register([
            [a.AddOpeningPocket, c.default],
            [a.ChangePocketSide, d.default],
            [a.ChangePocketOuterWidth, p.default],
            [a.ChangePocketOuterHeight, p.CmdChangePocketOuterHeight],
            [a.EditPocketGeometry, a.OpenIndependentPanel, (0, f.default)(this.cmdMgr, this.contextualToolsPlugin)],
            [a.EditPocketMaterial, a.OpenIndependentPanel, (0, g.default)(this.cmdMgr, this.contextualToolsPlugin, this.catalogPlugin)]
        ]),
    this.transMgr.register(HSFPConstants.RequestType.AddOpeningPocket, c.AddOpeningPocketRequest).register(HSFPConstants.RequestType.ChangePocketSide, d.ChangePocketSideRequest).register(HSFPConstants.RequestType.ChangePocketGeometry, f.ChangePocketGeometryRequest).register(HSFPConstants.RequestType.ChangePocketMaterial, g.ChangePocketMaterialRequest),
    this.catalogMgr.getDefaultItem(HSCatalog.DefaultItemTypeEnum.Pocket).then(function(e) {

        this.defaultPocketMeta = e
    }.bind(this)),
this.catalogMgr.getDefaultItem(HSCatalog.DefaultItemTypeEnum.PocketMaterial).then(function(e) {

    this.defaultMaterialMeta = e
}.bind(this)),
n.listen(this.app.transManager.signalCommitting, this.onRequestCommitting).listen(this.app.transManager.signalCommitted, this.onRequestCommitted).listen(this.propertyBarPlugin.signalPopulatePropertyBar, this._onPopulatePropertyBarV2)
},
uninit: function() {

    this._openingSignalHook.unlistenAll(),
    this._signalHook.unlistenAll()
},
_getPropertyBarV2Items: function(e) {

    var t = this,
    n = "plugin_scalecontents_opening_pocket",
    a = "plugin_contentstyler_apply_hole_pocket";
    if (e instanceof HSCore.Model.Window ? (n = "plugin_scalecontents_window_pocket", "windowpocket.svg", a = "plugin_contentstyler_apply_window_pocket") : e instanceof HSCore.Model.Door  &&  (n = "plugin_scalecontents_door_pocket", "doorpocket.svg", a = "plugin_contentstyler_apply_door_pocket"), HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.ContentMaterialReplace) return [];
    var r = [],
    o = this;
    r.push({

        id: "style-setting-first-level",
        label: ResourceManager.getString("plugin_propertybar_style_setting"),
        type: HSFPConstants.PropertyBarType.FirstLevelNode,
        items: [],
        order: 20,
        className: "style-setting-first-level"
    });
var i = {

    id: "opening-pocket",
    parentId: "style-setting-first-level",
    label: ResourceManager.getString(n),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    order: 10,
    status: !!e.getPocket(),
    onStatusChange: function(e) {

        var n = new Object;
        n.target = new Object,
        n.target.checked = e,
        t.onAddOpeningPocket(n)
    },
resetItem: {

    text: ResourceManager.getString("plugin_scalecontent_recover"),
    onResetClick: function() {

        var e = o.entity.getPocket();
        if (e) {

            var t = o.cmdMgr.createCommand(HSFPConstants.CommandType.ChangeMoldingWidth, [e]);
            o.cmdMgr.execute(t),
            o.cmdMgr.receive("changeWidth", e.XLength),
            o.cmdMgr.complete();
            var n = o.cmdMgr.createCommand(HSFPConstants.CommandType.ChangeMoldingHeight, [e]);
            if (o.cmdMgr.execute(n), o.cmdMgr.receive("changeHeight", e.YLength), o.cmdMgr.complete(), void 0  ! ==   e.outerThickness  ||  void 0  ! ==   e.outerHeight) {

                var a = o.cmdMgr.createCommand(HSFPConstants.CommandType.ChangePocketOuterWidth, [e]);
                o.cmdMgr.execute(a),
                o.cmdMgr.receive("changeWidth", e.XLength),
                o.cmdMgr.complete();
                var r = o.cmdMgr.createCommand(HSFPConstants.CommandType.ChangePocketOuterHeight, [e]);
                o.cmdMgr.execute(r),
                o.cmdMgr.receive("changeHeight", e.YLength),
                o.cmdMgr.complete()
            }
        e.dirtyGeometry(),
        o.entity.getHost().dirtyGeometry()
    }
}
},
items: []
};
r.push(i);
var s = e.getPocket(),
l = "";
if (s  &&  s.metadata  &&  (l = HSApp.Util.Url.getCNameURL(s.metadata.thumbnail + "?tileIcon=true")), e.getPocket()) {

    var u,
    c,
    d,
    p,
    f;
    r.push({

        id: "pocketGeometry",
        parentId: "opening-pocket",
        type: HSFPConstants.PropertyBarType.ThirdLevelNode,
        label: ResourceManager.getString("plugin_scalecontents_opening_pocket_style"),
        order: 10,
        items: [{

                id: "pocketGeometryButton",
                type: HSFPConstants.PropertyBarType.ImageButton,
                order: 10,
                data: {

                    className: "custom-image-button",
                    src: l,
                    meta: s  &&  s.metadata,
                    onClick: function() {

                        t._onAssignGeometry()
                    }
            }
    }]
});
var g,
h = {
},
v = "";
if ("ihomeDecoration"   == =  HSApp.Util.Url.getQueryStrings().env  &&  "local"   == =  (null  ==  s  ||  null   == =  (u = s.getMaterial())  ||  void 0   == =  u ? void 0 : u.seekId)) v = null   == =  (g = h = this.defaultMaterialMeta)  ||  void 0   == =  g ? void 0 : g.thumbnail;
else h = (null  ==  s ? void 0 : s.getMaterial())  ||  {
},
v = HSApp.Util.Url.getCNameURL(h.textureURI + "?tileIcon=true")  ||  "";
r.push({

    id: "pocketMaterial",
    parentId: "opening-pocket",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    label: ResourceManager.getString("plugin_scalecontents_opening_pocket_material"),
    order: 20,
    items: [{

            id: "pocketMaterialButton",
            type: HSFPConstants.PropertyBarType.ImageButton,
            order: 10,
            data: {

                src: v,
                seekId: null   == =  (c = h)  ||  void 0   == =  c ? void 0 : c.seekId,
                onClick: function() {

                    this._onAssignMaterial()
                }.bind(this),
            disableIcon: !1,
            onIconClick: function() {

                o.app.userTrackLogger.push("pocketMaterialRotate", {

                    description: "门套线材质旋转",
                    group: HSFPConstants.LogGroupTypes.ContentOperation,
                    type: "opening"
                });
            var e = o.entity.getPocket(),
            t = e.getMaterial();
            t.rotation = (t.rotation + 45) % 360, e.dirtyMaterial()
        },
    jid: null  ==  s  ||  null   == =  (d = s.metadata)  ||  void 0   == =  d ? void 0 : d.seekId,
    materialId: null   == =  (p = h)  ||  void 0   == =  p ? void 0 : p.seekId,
    categoryId: null  ==  s  ||  null   == =  (f = s.metadata)  ||  void 0   == =  f ? void 0 : f.categories[0]
}
}]
});
var m = [],
y = function(e, t) {

    return {

        id: "pocketThicknessInput_" + e,
        type: HSFPConstants.PropertyBarType.LengthInput,
        order: e,
        data: {

            label: ResourceManager.getString("plugin_right_propertybar_pocket_thickness"),
            options: {

                showTunningButtons: !1,
                rules: {

                    range: {

                        min: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                        max: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
                    },
                positiveOnly: !0
            },
        includeUnit: !0
    },
labelPosition: "left",
value: t ? o.entity.getPocket().outerHeight : o.entity.getPocket().height,
onValueChange: function(e) {

    var n = function() {

        var n = o.entity.getPocket();
        if (n) {

            var a = e.detail.value,
            r = t ? HSFPConstants.CommandType.ChangePocketOuterHeight : HSFPConstants.CommandType.ChangeMoldingHeight,
            i = o.cmdMgr.createCommand(r, [n]);
            o.cmdMgr.execute(i),
            o.cmdMgr.receive("changeHeight", a),
            o.cmdMgr.complete(),
            n.dirtyGeometry()
        }
},
a = HSApp.PaintPluginHelper.Util.MixPaintUtil;
a  &&  !a.disconnectFaceGroupWithPrompt([o.entity], void 0, n.bind(this))  &&  n()
}
}
}
},
S = function(e, t) {

    return {

        id: "pocketWidthInput_" + e,
        type: HSFPConstants.PropertyBarType.LengthInput,
        order: e,
        data: {

            label: ResourceManager.getString("plugin_right_propertybar_pocket_width"),
            options: {

                showTunningButtons: !1,
                rules: {

                    range: {

                        min: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                        max: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
                    },
                positiveOnly: !0
            },
        includeUnit: !0
    },
labelPosition: "left",
value: t ? o.entity.getPocket().outerThickness : o.entity.getPocket().thickness,
onValueChange: function(e) {

    var n = function() {

        var n = o.entity.getPocket();
        if (n) {

            var a = e.detail.value,
            r = t ? HSFPConstants.CommandType.ChangePocketOuterWidth : HSFPConstants.CommandType.ChangeMoldingWidth,
            i = o.cmdMgr.createCommand(r, [n]);
            o.cmdMgr.execute(i),
            o.cmdMgr.receive("changeWidth", a),
            o.cmdMgr.complete(),
            n.dirtyGeometry(),
            o.entity.getHost().dirtyGeometry()
        }
},
a = HSApp.PaintPluginHelper.Util.MixPaintUtil;
a  &&  !a.disconnectFaceGroupWithPrompt([o.entity], void 0, n.bind(this))  &&  n()
}
}
}
},
b = o.entity instanceof HSCore.Model.Window  &&  !o.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BayWindow);
if (o.entity instanceof HSCore.Model.Door  ||  b) {

    var _ = "plugin_opening_propertybar_".concat(b ? "window" : "door", "pocket"),
    C = _ + "_inner",
    k = _ + "_outer",
    P = HSCore.Model.PocketSideType,
    w = o.entity.getPocket().side  ! ==   P.Outer,
    M = o.entity.getPocket().side  ! ==   P.Inner;
    m.push({

        id: "innerOpeningPocketCheckBox",
        type: HSFPConstants.PropertyBarType.CheckBox,
        order: 10,
        data: {

            className: "checkbox_pocket_position",
            status: w ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
            tooltip: ResourceManager.getString(C),
            text: ResourceManager.getString(C),
            disabled: !1,
            onClick: function() {

                var e, n = o.entity.getPocket();
                switch (n.side) {

                    case P.Inner:
                    var a = new Object;
                    a.target = new Object, a.target.checked = !1, t.onAddOpeningPocket(a);
                    break;
                    case P.Outer:
                    e = P.Both;
                    break;
                    case P.Both:
                    e = P.Outer
                }
            if (e) {

                var r = o.cmdMgr.createCommand(HSFPConstants.CommandType.ChangePocketSide, [n, e]);
                o.cmdMgr.execute(r)
            }
    }
}
}),
m.push({

    id: "outerOpeningPocketCheckBox",
    type: HSFPConstants.PropertyBarType.CheckBox,
    order: 40,
    data: {

        className: "checkbox_pocket_position",
        status: M ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
        tooltip: ResourceManager.getString(k),
        text: ResourceManager.getString(k),
        disabled: !1,
        onClick: function() {

            var e, n = o.entity.getPocket();
            switch (n.side) {

                case P.Inner:
                e = P.Both;
                break;
                case P.Outer:
                var a = new Object;
                a.target = new Object, a.target.checked = !1, t.onAddOpeningPocket(a);
                break;
                case P.Both:
                e = P.Inner
            }
        if (e) {

            var r = o.cmdMgr.createCommand(HSFPConstants.CommandType.ChangePocketSide, [n, e]);
            o.cmdMgr.execute(r)
        }
}
}
}),
w  &&  (m.push(y(20, !1)), m.push(S(30, !1))),
M  &&  (m.push(y(50, !0)), m.push(S(60, !0)))
} else m.push(y(10, !1)),
m.push(S(20, !1));
r.push({

    id: "pocketSize",
    parentId: "opening-pocket",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    label: ResourceManager.getString("plugin_propertybar_size"),
    order: 30,
    items: m
}),
r.push({

    id: "applyToAllOpenings",
    parentId: "opening-pocket",
    type: HSFPConstants.PropertyBarType.Button,
    order: 100,
    data: {

        className: "applyBtn",
        level: "first",
        type: "default",
        text: ResourceManager.getString(a),
        onClick: function(e) {

            o.app.userTrackLogger.push("applyToAllOpenings", {

                description: "应用到所有openings",
                group: HSFPConstants.LogGroupTypes.ContentOperation,
                type: "opening"
            }), o._onApplyToAllHandler()
    }
}
})
}
return r
},
onRequestCommitting: function(e) {

    var t = e.data.request;
    !t.type  ! ==   HSFPConstants.RequestType.ReplaceProduct  &&  (t.oldContent instanceof HSCore.Model.Opening  &&  t.oldContent.getPocket() ? this.hasReplaceProductPocket = !0 : this.hasReplaceProductPocket = !1)
},
onRequestCommitted: function(e) {

    var t = e.data.request;
    if (t.type   == =  HSFPConstants.RequestType.AddProduct  ||  t.type   == =  HSFPConstants.RequestType.ReplaceProduct) {

        var n = t.content  ||  t.result;
        if (n.instanceOf(HSConstants.ModelClass.NgOpening)  &&  (n instanceof HSCore.Model.Door  ||  n instanceof HSCore.Model.Window)  &&  (t.type  ! ==   HSFPConstants.RequestType.ReplaceProduct  ||  this.hasReplaceProductPocket)  &&  n.canAddPocket()) {

            var a = n.metadata.defaultPocketMaterial  ||  this.defaultMaterialMeta;
            if (n.variationId) {

                var r = n.metadata.colors.find((function(e) {

                    return e.seekId   == =  n.variationId
                }));
            r  &&  (a = r.defaultPocketMaterial)
        }
    if (this.defaultPocketMeta  &&  a) {

        var o = this.transMgr.createRequest(HSFPConstants.RequestType.AddOpeningPocket, [n, this.defaultPocketMeta, a], !1);
        this.transMgr.commit(o, !0)
    }
}
}
},
_onPopulatePropertyBarV2: function(e) {

    var t = e.data,
    n = HSApp.App.getApp().selectionManager.selected(!1).map((function(e) {

        return e.entity
    })).filter((function(e) {

    return e instanceof HSCore.Model.Entity
})),
a = this.entity = n[0];
if (a) {

    var r = a.getUniqueParent(),
    o = a instanceof HSCore.Model.Opening,
    i = a instanceof HSCore.Model.Face  &&  r instanceof HSCore.Model.Hole;
    if (o  ||  i)
    if (i  &&  (a = this.entity = r), this.defaultPocketMeta  &&  this.defaultMaterialMeta)
    if (a.canAddPocket()) {

        var s = this._getPropertyBarV2Items(a);
        t.xInsertCollection(1, s)
    }
}
},
_onAssignMaterial: function() {

    this._cleanLaststatus();
    var e = this.cmdMgr.createCommand(HSFPConstants.CommandType.EditPocketMaterial, [this.entity]);
    e.showGizmo = !1,
    this.cmdMgr.execute(e)
},
_onAssignGeometry: function() {

    this._cleanLaststatus();
    var e = this.entity,
    t = this.cmdMgr.createCommand(HSFPConstants.CommandType.EditPocketGeometry, [e]);
    t.showGizmo = !1,
    this.cmdMgr.execute(t)
},
_onApplyToAllHandler: function() {

    this._cleanLaststatus();
    var e = this.entity;
    this.contentStylerPlugin.applyStyle(e)
},
_cleanLaststatus: function() {

    this.cmdMgr.cancel(),
    this.catalogPlugin.closeIndependent()
},
onAddOpeningPocket: function(e) {

    var t = function(e, t) {

        var n = this.cmdMgr,
        a = n.createCommand(HSFPConstants.CommandType.AddOpeningPocket, [this.entity]);
        n.execute(a, e, t),
        n.complete(a)
    }.bind(this);
if (e.target.checked) {

    var n = this.entity.metadata.defaultPocketMaterial ? this.entity.metadata.defaultPocketMaterial : this.defaultMaterialMeta;
    t(this.defaultPocketMeta, n)
} else t()
}
};
HSApp.Plugin.registerPlugin("hsw.plugin.openingpocket.Plugin", y)
}
