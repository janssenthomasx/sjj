/**
 * Module: module_131630
 * Original ID: 131630
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(797560)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(655441)),
s = a(n(240792)),
c = a(n(917444)),
d = a(n(367334)),
u = a(n(669174)),
p = a(n(610526)),
g = a(n(635300)),
f = a(n(522039)),
h = n(400153),
m = n(635589);

function y(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function _(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? y(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : y(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var v = n(802689);
t.default = function() {

    return (0, r.default)((function e() {

        (0, i.default)(this, e), this._statusBarHandlers = [new l.default], this._propertyBarHandlers = [new s.default]
    }), [{

        key: "init_",
        value: function(e, t) {

            var n = e.app;
            this._app = n, this._contextualToolsPlugin = t[HSFPConstants.PluginType.ContextualTools], this._catalogPlugin = t[HSFPConstants.PluginType.Catalog], this._propertyBarPlugin = t[HSFPConstants.PluginType.PropertyBar];
            var a = n.cmdManager;
            this._cmdMgr = a, this._initDomRoot();
            var o = HSFPConstants.CommandType;
            this._cmdMgr.register([
                [o.EditCornerWindow, c.default],
                [o.ChangeCornerWindow, d.default],
                [o.ApplyParamsToAllCornerWindow, g.default]
            ]);
        var i = HSFPConstants.RequestType;
        this._app.transManager.register([
            [i.EditCornerWindow, u.default],
            [i.ApplyParamsToAllWindow, p.default],
            [i.ChangeCornerWindowMaterial, h.ChangeCornerWindowMaterialRequest],
            [i.ChangeCornerWindowPocketStyleRequest, h.ChangeCornerWindowPocketStyleRequest],
            [i.ShowHideCornerWindowChild, h.ShowHideCornerWindowChildRequest],
            [i.ChangeWindowFrameNumber, h.ChangeWindowFrameNumberRequest],
            [i.ChangeWindowFrameWidth, h.ChangeWindowFrameWidthRequest],
            [i.ChangeMaterialTohost, h.ChangeMaterialTohostRequest],
            [i.ChangeCornerWindowMaterialRotation, h.ChangeCornerWindowMaterialRotation],
            [i.ChangeCornerWindowPocketWidth, h.ChangeCornerWindowPocketWidthRequest],
            [i.ChangeCornerWindowPocketThickness, h.ChangeCornerWindowPocketThicknessRequest],
            [i.ChangeCornerWindowPocketOuterWidth, h.ChangeCornerWindowPocketOuterWidthRequest],
            [i.ChangeCornerWindowPocketOuterThickness, h.ChangeCornerWindowPocketOuterThicknessRequest]
        ]);
    var r = new m.HSCore.Util.SignalHook(this);
    this._signalHook = r, r.listen(this._contextualToolsPlugin.signalRetiringStatusBar, this._onRetiringStatusBar).listen(this._propertyBarPlugin.signalPopulatePropertyBar, this.onPopulatePropertyBar), this._materialNoneImgUrl = v, this._cornerwindowSignalHook = new m.HSCore.Util.SignalHook(this), this._getWindowSillStoneData()
}
}, {

key: "_getWindowSillStoneData",
value: function() {

    var e = this;
    HSApp.App.getApp().catalogManager.getDefaultItem("sillStone").then((function(t) {

        e._windowSillStoneData = t
    }))
}
}, {

key: "onPopulatePropertyBar",
value: function(e) {

    var t = this,
    n = e.data,
    a = this._app.selectionManager.selected(!1).map((function(e) {

        return e.entity
    })).filter((function(e) {

    return e instanceof m.HSCore.Model.Entity
}));
if (0  ! ==   a.length  &&  HSApp.Util.Entity.isTypeOf(HSConstants.ModelClass.NgCornerWindow, a)) {

    var o = this._entities = a.slice(0);
    o.forEach((function(e) {

        t._cornerwindowSignalHook.listen(e.signalFieldChanged, t.onCornerWindowFieldChanged_), t._cornerwindowSignalHook.listen(e.signalFlagChanged, t.onCornerWindowFlagChanged_)
    })), this._initPropertyBarV2ItemsForCornerWindow(n, o)
}
}
}, {

key: "_initPropertyBarV2ItemsForCornerWindow",
value: function(e, t) {

    var n = this;
    e.push({

        id: "cornerwindow-first-level-parameter",
        label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
        type: HSFPConstants.PropertyBarType.FirstLevelNode,
        items: [],
        order: 1
    });
var a = {

    id: "parameter-setting-first-level",
    label: ResourceManager.getString("plugin_propertybar_base_property"),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    parentId: "cornerwindow-first-level-parameter",
    items: [],
    order: 1,
    className: "parameter-setting-first-level",
    resetItem: {

        text: ResourceManager.getString("plugin_scalecontent_recover"),
        onResetClick: function() {

            n._resizeCornerWindow(t[0])
        }
}
};
e.push(a), this._getPropertyBarItemsV2(t).forEach((function(t, n) {

    e.push({

        id: t.id,
        parentId: "parameter-setting-first-level",
        label: t.label,
        type: HSFPConstants.PropertyBarType.ThirdLevelNode,
        items: t.items.map((function(e) {

            return _(_({
            }, e), {
        }, {

        parentId: t.id
    })
})),
order: n + 1
})
})), this._app.is3DViewActive()  &&  (e.push({

id: "cornerwindow-first-level-style",
label: ResourceManager.getString("plugin_propertybar_style_setting"),
type: HSFPConstants.PropertyBarType.FirstLevelNode,
items: [],
order: 2
}), this._getEditItemsV2(e, t[0]))
}
}, {

key: "_resizeCornerWindow",
value: function(e) {

    var t = e.metadata;
    if (t  &&  t.userFreeData  &&  t.userFreeData.parameters) {

        var n = t.userFreeData.parameters,
        a = {

            sideA: n.a ? n.a.value : void 0,
            sideB: n.b ? n.b.value : void 0,
            sideC: n.c ? n.c.value : void 0,
            sideD: n.d ? n.d.value : void 0,
            elevation: t.defaultHeight  ||  0,
            height: n.height ? n.height.value : void 0
        },
    o = this._app.cmdManager,
    i = o.createCommand(HSFPConstants.CommandType.EditCornerWindow, [e, a, !0, void 0, !1]);
    o.execute(i)
}
}
}, {

key: "_beginShowCommandDisplayForPropertyBar",
value: function(e) {

    var t = e.data.cmd;
    t  &&  t.showGizmo  &&  t instanceof d.default  &&  this._catalogPlugin.toggleCatalog(!1)
}
}, {

key: "_endShowCommandDisplayForPropertyBar",
value: function(e) {

    var t = e.data.cmd;
    t  &&  t.showGizmo  &&  t instanceof d.default  &&  (t.getCornerWindow()  &&  this._app.selectionManager.select(t.getCornerWindow()), this._catalogPlugin.toggleCatalog(!0))
}
}, {

key: "_getModelMaterialSeekId",
value: function(e) {

    var t = null,
    n = e[0];
    return (t = n.instanceOf(HSConstants.ModelClass.NgParametricWindow) ? n.parameters.frame.materialData : n.instanceOf(HSConstants.ModelClass.NgParametricWall) ? n.parameters.innerMaterialData  ||  n.parameters.materialData : n.instanceOf(HSConstants.ModelClass.NgParametricWindowHole)  &&  n.parameters.sideMaterialData  ||  n.parameters.materialData).seekId ? t.seekId : ""
}
}, {

key: "_getModelMaterial",
value: function(e) {

    var t = e[0];
    return t.instanceOf(HSConstants.ModelClass.NgParametricWindow) ? t.parameters.frame.materialData : t.instanceOf(HSConstants.ModelClass.NgParametricWall) ? t.parameters.innerMaterialData  ||  t.parameters.materialData : t.instanceOf(HSConstants.ModelClass.NgParametricWindowHole)  &&  t.parameters.sideMaterialData  ||  t.parameters.materialData
}
}, {

key: "_getModelMaterialThumbnail",
value: function(e) {

    var t = this,
    n = null,
    a = e[0];
    return n = a.instanceOf(HSConstants.ModelClass.NgParametricWindow) ? a.parameters.frame.materialData : a.instanceOf(HSConstants.ModelClass.NgParametricWall) ? a.parameters.innerMaterialData  ||  a.parameters.materialData : a.instanceOf(HSConstants.ModelClass.NgParametricWindowHole)  &&  a.parameters.sideMaterialData  ||  a.parameters.materialData, this._app.catalogManager.getProductBySeekId(n.seekId).then((function(e) {

        return ""   == =  e.thumbnail ? {

            imgSrc: t._materialNoneImgUrl
        } : {

        imgSrc: e.thumbnail
    }
})).catch((function(e) {

return {

    imgSrc: t._materialNoneImgUrl
}
}))
}
}, {

key: "_onEditMaterialClickedForPropertyBar",
value: function(e) {

    var t = this;
    if (e[0].instanceOf(HSConstants.ModelClass.NgParametricWindowSill)  ||  e[0].instanceOf(HSConstants.ModelClass.NgParametricWindow)  ||  e[0].instanceOf(HSConstants.ModelClass.NgParametricWall)  ||  e[0].instanceOf(HSConstants.ModelClass.NgParametricWindowHole)  ||  e[0].instanceOf(HSConstants.ModelClass.NgParametricWindowPocket)) {

        var n, a, o, i = e[0].parameters.materialData,
        r = "替换窗子材质";
        e[0].instanceOf(HSConstants.ModelClass.NgParametricWindowSill) ? (n = HSCatalog.CategoryTypeEnum.ext_window_sill, r = "替换窗台石材质") : e[0].instanceOf(HSConstants.ModelClass.NgParametricWindow) ? (n = HSCatalog.CategoryTypeEnum.ext_window_frame, "9d260aec-a8f9-4852-88d7-4867ada26948"   == =  (i = e[0].parameters.frame.materialData).seekId  &&  (i = void 0), a = "07acf354-2510-4b4a-a584-3b6b6bd6d72e", r = "替换窗框材质") : e[0].instanceOf(HSConstants.ModelClass.NgParametricWall)  ||  e[0].instanceOf(HSConstants.ModelClass.NgParametricWindowHole) ? (n = HSCatalog.CategoryTypeEnum.ext_material, e[0].instanceOf(HSConstants.ModelClass.NgParametricWall)  &&  (i = e[0].parameters.innerMaterialData  ||  e[0].parameters.materialData), e[0].instanceOf(HSConstants.ModelClass.NgParametricWindowHole)  &&  (i = e[0].parameters.sideMaterialData  ||  e[0].parameters.materialData), r = "替换窗洞材质") : e[0].instanceOf(HSConstants.ModelClass.NgParametricWindowPocket)  &&  (n = HSCatalog.CategoryTypeEnum.SC_ParaWindow_Pocket_Material, r = "替换窗套材质"), this._app.userTrackLogger.push("replaceCornerWindowMaterial", {

            description: r,
            group: HSFPConstants.LogGroupTypes.CatalogOperation
        }), HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID  &&  ((o = [{

            categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
            filters: {
            }
    }])[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE), this._catalogPlugin.closeIndependent();
var l = [m.HSCore.Material.MaterialIdEnum.local, "", void 0];
if (i  &&  !l.includes(i.seekId)) {

    var s = {
    };
this._app.catalogManager.getProductBySeekId(i.seekId).then((function(e) {

    s = {

        seekId: i.seekId,
        categoryId: e  &&  e.categories  &&  e.categories.length ? e.categories[0] : ""
    }, t._catalogPlugin.openIndependentPanel({

    types: n,
    optionFilters: o,
    query: s,
    mydata: {

        modelSearchFilter: {

            sceneType: HSApp.Catalog.DataConfig.SceneType.Material
        }
},
sceneType: HSApp.Catalog.DataConfig.SceneType.Material
})
})).catch((function(e) {

s = {

    seekId: i.seekId
}, t._catalogPlugin.openIndependentPanel({

types: n,
optionFilters: o,
query: s,
mydata: {

    modelSearchFilter: {

        sceneType: HSApp.Catalog.DataConfig.SceneType.Material
    }
},
sceneType: HSApp.Catalog.DataConfig.SceneType.Material
})
}))
} else this._catalogPlugin.openIndependentPanel({

types: n,
optionFilters: o,
mydata: {

    modelSearchFilter: {

        sceneType: HSApp.Catalog.DataConfig.SceneType.Material
    }
},
sceneType: HSApp.Catalog.DataConfig.SceneType.Material,
query: {

    seekId: HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL.seekId,
    categoryId: a  ||  ""
}
});
this._catalogPlugin.signalIndependentHidden.listen(this._onIndependentHidden, this);
var c = this._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [e]);
this._cmdMgr.execute(c)
}
}
}, {

key: "_onEditStyleClickedForPropertyBar",
value: function(e) {

    var t = this;
    if (e[0].instanceOf(HSConstants.ModelClass.NgParametricWindowPocket)) {

        var n;
        e[0].instanceOf(HSConstants.ModelClass.NgParametricWindowPocket)  &&  (n = HSCatalog.CategoryTypeEnum.ext_opening_pocket), this._catalogPlugin.openIndependentPanel();
        var a = e[0].parameters.profileData ? e[0].parameters.profileData.seekId : "";
        this._app.catalogManager.getProductBySeekId(a).then((function(e) {

            var o = {

                seekId: a,
                categoryId: e  &&  e.categories  &&  e.categories.length ? e.categories[0] : ""
            };
        t._catalogPlugin.openIndependentPanel({

            types: n,
            query: o
        })
})).catch((function(e) {

t._catalogPlugin.openIndependentPanel({

    types: n
})
})), this._catalogPlugin.signalIndependentHidden.listen(this._onIndependentHidden, this);
var o = this._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [e]);
this._cmdMgr.execute(o), this._app.userTrackLogger.push("replaceCornerWindowPocket", {

    description: "替换窗套样式",
    group: HSFPConstants.LogGroupTypes.CatalogOperation
})
}
}
}, {

key: "_onIndependentHidden",
value: function(e) {

    e.data  &&  e.data.keepOpening  ||  (this._catalogPlugin.signalIndependentHidden.unlisten(this._onIndependentHidden, this), this._cmdMgr.receive("complete"))
}
}, {

key: "_getWallPaperButtonAsyncParam",
value: function(e) {

    if (e  &&  m.HSCore.Util.String.matchGUID(e.seekId)) return this._app.catalogManager.getProductBySeekId(e.seekId).then((function(e) {

        var t;
        return e  &&  e.colorNumber  &&  (t = e.colorNumber), {

            text: t
        }
}))
}
}, {

key: "_getEditItemsV2",
value: function(e, t) {

    var n = this;
    if (!t) return [];
    var a = t.getWindowFrames();
    a.length > 0  &&  (e.push({

        id: "cornerwindow-propertybar-windowframe",
        parentId: "cornerwindow-first-level-style",
        type: HSFPConstants.PropertyBarType.SecondLevelNode,
        label: ResourceManager.getString("plugin_cornerwindow_propertybar_windowframe"),
        items: [],
        order: 1
    }), e.push({

    id: "cornerwindow-propertybar-windowframe-material",
    parentId: "cornerwindow-propertybar-windowframe",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    label: ResourceManager.getString("plugin_cornerwindow_propertybar_material"),
    items: [],
    order: 1
}), e.push({

id: "cornerwindow-propertybar-windowframe-material-imageButton",
parentId: "cornerwindow-propertybar-windowframe-material",
type: HSFPConstants.PropertyBarType.ImageButton,
order: 1,
data: {

    asyncParam: this._getModelMaterialThumbnail(a),
    seekId: this._getModelMaterialSeekId(a),
    onClick: this._onEditMaterialClickedForPropertyBar.bind(this, a),
    disableIcon: !1,
    icon: "hs_shuxingmianban_xuanzhuan45",
    onIconClick: function() {

        var e = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [a]);
        n._cmdMgr.execute(e), n._cmdMgr.receive("changeMaterialRotation"), n._cmdMgr.receive("complete")
    }
}
}), a[0].parameters.frame.equalparts  &&  (e.push({

id: "cornerwindow-propertybar-windowframe-equalparts",
parentId: "cornerwindow-propertybar-windowframe",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_cornerwindow_propertybar_windowframe_number"),
items: [],
order: 2
}), e.push({

id: "cornerwindow-propertybar-windowframe-equalparts-number",
parentId: "cornerwindow-propertybar-windowframe-equalparts",
type: HSFPConstants.PropertyBarType.LengthInput,
data: {

    label: ResourceManager.getString("plugin_cornerwindow_propertybar_windowframe_number"),
    options: {

        rules: {

            range: {

                min: 2,
                max: 10
            },
        positiveOnly: !0
    },
unitType: ResourceManager.getString("unitType_ge"),
displayDigits: 0
},
value: a[0].parameters.frame.frameNumber,
onValueChange: function(e) {

    var t = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [a]);
    n._cmdMgr.execute(t), n._cmdMgr.receive("changeWindowFrameNumber", e.detail.value / 1e3), n._cmdMgr.receive("complete")
}
}
})), e.push({

id: "cornerwindow-propertybar-windowframe-size",
parentId: "cornerwindow-propertybar-windowframe",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_propertybar_size_setting"),
items: [],
order: 3
}), e.push({

id: "cornerwindow-propertybar-windowframe-size-width",
parentId: "cornerwindow-propertybar-windowframe-size",
type: HSFPConstants.PropertyBarType.LengthInput,
data: {

    label: ResourceManager.getString("plugin_cornerwindow_width"),
    options: {

        rules: {

            range: {

                min: .01,
                max: .06
            },
        positiveOnly: !0
    },
includeUnit: !0,
readOnly: !1
},
value: a[0].parameters.frame.width,
controller: new f.default({

    onValueChangeStart: function(e) {

        var t = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [a]);
        n._cmdMgr.execute(t)
    },
onValueChanged: function(e) {

    if (e) {

        var t = e.detail;
        if (t) {

            var a = t.value;
            void 0  ! ==   a  &&  n._cmdMgr.receive("changeWindowFrameWidthOnValueChange", a)
        }
}
},
onValueChangeEnd: function(e) {

    if (e) {

        var t = e.detail;
        if (t) {

            var a = t.value;
            void 0  ! ==   a  &&  (n._cmdMgr.receive("changeWindowFrameWidth", a), n._cmdMgr.receive("complete"))
        }
}
}
}),
className: "cornerWindow_framewidth"
}
}));
var o = t.getWindowWalls(),
i = t.getWindowCeilings(),
r = t.getWindowHoles();
if (this._windowWalls = o, this._windowHoles = r, o.length > 0  ||  r.length > 0) {

    var l = o.length > 0 ? o.concat(i) : r.concat(i);
    e.push({

        id: "cornerwindow-propertybar-windowwall",
        parentId: "cornerwindow-first-level-style",
        type: HSFPConstants.PropertyBarType.SecondLevelNode,
        label: ResourceManager.getString("plugin_cornerwindow_propertybar_windowwall"),
        items: [],
        order: 2
    }), e.push({

    id: "cornerwindow-propertybar-windowwall-material",
    parentId: "cornerwindow-propertybar-windowwall",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    label: ResourceManager.getString("plugin_cornerwindow_propertybar_material"),
    items: [],
    order: 1
});
var s = this._getModelMaterial(l),
c = HSApp.Util.Material.getThumbnail(s);
e.push({

    id: "cornerwindow-propertybar-windowwall-material-imageButton",
    parentId: "cornerwindow-propertybar-windowwall-material",
    type: HSFPConstants.PropertyBarType.ImageButton,
    order: 1,
    data: {

        color: s  &&  s.color ? s.color : 0,
        src: c,
        asyncTextParam: this._getWallPaperButtonAsyncParam(s),
        seekId: this._getModelMaterialSeekId(l),
        onClick: this._onEditMaterialClickedForPropertyBar.bind(this, l),
        disableIcon: !1,
        icon: "hs_shuxingmianban_xuanzhuan45",
        onIconClick: function() {

            var e = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [l]);
            n._cmdMgr.execute(e), n._cmdMgr.receive("changeMaterialRotation"), n._cmdMgr.receive("complete")
        }
}
}), t.getHost()  &&  e.push({

id: "cornerwindow-propertybar-windowwall-host-button",
parentId: "cornerwindow-propertybar-windowwall",
order: 2,
type: HSFPConstants.PropertyBarType.Button,
data: {

    type: "normal",
    text: ResourceManager.getString("plugin_cornerwindow_propertybar_windowwalltohost"),
    onClick: function(e) {

        var t = l.slice(0);
        if (n._windowWalls.length > 0) {

            var a = n._windowHoles.slice(0);
            a = a.reverse(), t = t.concat(a)
        }
    var o = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [t]);
    n._cmdMgr.execute(o), n._cmdMgr.receive("materialSameToHost"), n._cmdMgr.receive("complete")
}
}
})
}
var d = t.getWindowSills();
if (d.length > 0) {

    var u, p, g, h = d[0],
    y = !d[0].isFlagOn(m.HSCore.Model.EntityFlagEnum.hidden);
    if (e.push({

        id: "cornerwindow-propertybar-windowsill",
        parentId: "cornerwindow-first-level-style",
        type: HSFPConstants.PropertyBarType.SecondLevelNode,
        label: ResourceManager.getString("plugin_cornerwindow_propertybar_windowsill"),
        items: [],
        order: 3,
        status: y,
        onStatusChange: function(e) {

            var t = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [d]);
            n._cmdMgr.execute(t), e ? n._cmdMgr.receive("showChild") : n._cmdMgr.receive("hideChild"), n._cmdMgr.receive("complete")
        }
}), !d[0].isFlagOn(m.HSCore.Model.EntityFlagEnum.hidden))
if (e.push({

    id: "cornerwindow-propertybar-windowsill-material",
    parentId: "cornerwindow-propertybar-windowsill",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    label: ResourceManager.getString("plugin_cornerwindow_propertybar_material"),
    items: [],
    order: 1
}), e.push({

id: "cornerwindow-propertybar-windowsill-material-imageButton",
parentId: "cornerwindow-propertybar-windowsill-material",
type: HSFPConstants.PropertyBarType.ImageButton,
order: 1,
data: {

    asyncParam: this._getModelMaterialThumbnail(d),
    seekId: this._getModelMaterialSeekId(d),
    onClick: this._onEditMaterialClickedForPropertyBar.bind(this, d),
    disableIcon: !1,
    icon: "hs_shuxingmianban_xuanzhuan45",
    onIconClick: function() {

        var e = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [d]);
        n._cmdMgr.execute(e), n._cmdMgr.receive("changeMaterialRotation"), n._cmdMgr.receive("complete")
    },
jid: null   == =  (u = this._windowSillStoneData)  ||  void 0   == =  u ? void 0 : u.id,
materialId: null  !=  t  &&  t.getWindowSills()  &&  null  !=  t  &&  t.getWindowSills()[0] ? null   == =  (p = t.getWindowSills()[0])  ||  void 0   == =  p  ||  null   == =  (p = p.parameters)  ||  void 0   == =  p  ||  null   == =  (p = p.materialData)  ||  void 0   == =  p  ||  null   == =  (p = p.metadata)  ||  void 0   == =  p ? void 0 : p.id : "",
categoryId: null   == =  (g = this._windowSillStoneData)  ||  void 0   == =  g ? void 0 : g.categories[0]
}
}), t instanceof m.HSCore.Model.POrdinaryWindow) {

var _ = m.HSCore.Model.Parametrization.WindowSillSideType,
v = h.side  !=  _.OUTER,
C = h.side  !=  _.INNER,
b = h.parameters.edgeProfile.XSize,
S = {

    rules: {

        range: {

            min: b,
            max: HSConstants.Constants.MAX_WINDOWSILL_EAR_EXTEND
        },
    positiveOnly: !0
},
includeUnit: !0
};
e.push({

    id: "innerWindowSillCheckBox",
    parentId: "cornerwindow-propertybar-windowsill",
    type: HSFPConstants.PropertyBarType.LengthInput,
    order: 10,
    data: {

        checkboxOptions: {

            checked: v,
            label: ResourceManager.getString("plugin_cornerwindow_propertybar_windowsill_inner"),
            onChange: function(e) {

                var t = _.OUTER;
                if (e  &&  C) t = _.DOUBLE;
                else if (!e  &&  !C) return void n._onClickedToggleWindowSill([h], !0);
                var a = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeWindowSillSide, [h, t]);
                n._cmdMgr.execute(a)
            }
    },
options: S,
value: h.innerExtend + b,
onValueChange: function(e) {

    var t = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeWindowSillExtend, [h, e.detail.value - b, !0]);
    n._cmdMgr.execute(t)
}
}
}), e.push({

id: "outerWindowSillCheckBox",
parentId: "cornerwindow-propertybar-windowsill",
type: HSFPConstants.PropertyBarType.LengthInput,
order: 20,
data: {

    checkboxOptions: {

        checked: C,
        label: ResourceManager.getString("plugin_cornerwindow_propertybar_windowsill_outer"),
        onChange: function(e) {

            var t = _.INNER;
            if (e  &&  v) t = _.DOUBLE;
            else if (!e  &&  !v) return void n._onClickedToggleWindowSill([h], !0);
            var a = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeWindowSillSide, [h, t]);
            n._cmdMgr.execute(a)
        }
},
options: S,
value: h.outerExtend + b,
onValueChange: function(e) {

    var t = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeWindowSillExtend, [h, e.detail.value - b, !1]);
    n._cmdMgr.execute(t)
}
}
})
}
}
var w = t.getWindowPockets();
if (w.length > 0  &&  (t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.POrdinaryWindow)  ||  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BayWindow)  ||  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CornerWindow)  ||  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CornerFlatWindow))) {

    var I = w[0],
    M = t.showPocket;
    if (e.push({

        id: "cornerwindow-propertybar-windowpocket",
        parentId: "cornerwindow-first-level-style",
        type: HSFPConstants.PropertyBarType.SecondLevelNode,
        label: ResourceManager.getString("plugin_cornerwindow_propertybar_windowpocket"),
        items: [],
        order: 4,
        status: M,
        onStatusChange: function(e) {

            var t = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [w]);
            n._cmdMgr.execute(t), e ? n._cmdMgr.receive("showChild") : n._cmdMgr.receive("hideChild"), n._cmdMgr.receive("complete")
        },
    resetItem: {

        text: ResourceManager.getString("plugin_scalecontent_recover"),
        onResetClick: function() {

            var e = w[0].parameters.profileData.seekId;
            n._app.catalogManager.getProductBySeekId(e).then((function(e) {

                var t = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [w]);
                n._cmdMgr.execute(t), n._cmdMgr.receive("changeCornerWindowPocketThickness", e.profileSizeY), n._cmdMgr.receive("changeCornerWindowPocketWidth", e.profileSizeX), n._cmdMgr.receive("changeCornerWindowPocketOuterThickness", e.profileSizeY), n._cmdMgr.receive("changeCornerWindowPocketOuterWidth", e.profileSizeX), n._cmdMgr.receive("complete")
            }))
    }
}
}), M) {

var A, T, x;
e.push({

    id: "cornerwindow-propertybar-windowpocket-style",
    parentId: "cornerwindow-propertybar-windowpocket",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    label: ResourceManager.getString("plugin_scalecontents_opening_pocket_style"),
    items: [{

            id: "cornerwindow-propertybar-windowpocket-style-imageButton",
            parentId: "cornerwindow-propertybar-windowpocket-style",
            type: HSFPConstants.PropertyBarType.ImageButton,
            order: 1,
            data: {

                label: ResourceManager.getString("plugin_propertybar_style_name"),
                src: w[0].parameters.profileData.thumbnail,
                seekId: w[0].parameters.profileData.seekId,
                onClick: this._onEditStyleClickedForPropertyBar.bind(this, w)
            }
    }],
order: 1
}), e.push({

id: "cornerwindow-propertybar-windowpocket-material",
parentId: "cornerwindow-propertybar-windowpocket",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_cornerwindow_propertybar_material"),
items: [{

        id: "cornerwindow-propertybar-windowpocket-material-imageButton",
        parentId: "cornerwindow-propertybar-windowpocket-material",
        type: HSFPConstants.PropertyBarType.ImageButton,
        order: 1,
        data: {

            asyncParam: this._getModelMaterialThumbnail(w),
            seekId: this._getModelMaterialSeekId(w),
            onClick: this._onEditMaterialClickedForPropertyBar.bind(this, w),
            disableIcon: !1,
            icon: "hs_shuxingmianban_xuanzhuan45",
            onIconClick: function() {

                var e = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [w]);
                n._cmdMgr.execute(e), n._cmdMgr.receive("changeMaterialRotation"), n._cmdMgr.receive("complete")
            },
        jid: null  ==  t  ||  null   == =  (A = t.getWindowPockets()[0])  ||  void 0   == =  A  ||  null   == =  (A = A.parameters)  ||  void 0   == =  A  ||  null   == =  (A = A.profileData)  ||  void 0   == =  A ? void 0 : A.seekId,
        materialId: (null  ==  t  ||  null   == =  (T = t.getWindowPockets()[0])  ||  void 0   == =  T  ||  null   == =  (T = T.parameters)  ||  void 0   == =  T  ||  null   == =  (T = T.materialData)  ||  void 0   == =  T ? void 0 : T.seekId)  ||  "",
        categoryId: (null  ==  t  ||  null   == =  (x = t.metadata)  ||  void 0   == =  x ? void 0 : x.categories[0])  ||  ""
    }
}],
order: 2
});
var E = [],
k = function(e, t) {

    return {

        id: "cornerwindow-propertybar-windowpocket-size-width-" + e,
        type: HSFPConstants.PropertyBarType.LengthInput,
        order: e,
        data: {

            label: ResourceManager.getString("plugin_right_propertybar_pocket_width"),
            options: {

                rules: {

                    range: {

                        min: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                        max: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
                    },
                positiveOnly: !0
            },
        includeUnit: !0
    },
value: t ? w[0].parameters.outerMoldingSizeX : w[0].parameters.profileData.profileSizeX,
onValueChange: function(e) {

    var a = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [w]);
    n._cmdMgr.execute(a);
    var o = t ? "changeCornerWindowPocketOuterWidth" : "changeCornerWindowPocketWidth";
    n._cmdMgr.receive(o, e.detail.value), n._cmdMgr.receive("complete")
}
}
}
},
P = function(e, t) {

    return {

        id: "cornerwindow-propertybar-windowpocket-size-thickness-" + e,
        type: HSFPConstants.PropertyBarType.LengthInput,
        order: e,
        data: {

            label: ResourceManager.getString("plugin_right_propertybar_pocket_thickness"),
            options: {

                rules: {

                    range: {

                        min: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                        max: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
                    },
                positiveOnly: !0
            },
        includeUnit: !0
    },
value: t ? w[0].parameters.outerMoldingSizeY : w[0].parameters.profileData.profileSizeY,
onValueChange: function(e) {

    var a = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [w]);
    n._cmdMgr.execute(a);
    var o = t ? "changeCornerWindowPocketOuterThickness" : "changeCornerWindowPocketThickness";
    n._cmdMgr.receive(o, e.detail.value), n._cmdMgr.receive("complete")
}
}
}
};
if (t instanceof m.HSCore.Model.POrdinaryWindow) {

    var H = m.HSCore.Model.PocketSideType,
    D = I.side  !=  H.Outer,
    R = I.side  !=  H.Inner;
    E.push({

        id: "innerWindowPocketCheckBox",
        type: HSFPConstants.PropertyBarType.CheckBox,
        order: 10,
        data: {

            className: "checkbox_pocket_position",
            tooltip: ResourceManager.getString("plugin_opening_propertybar_windowpocket_inner"),
            text: ResourceManager.getString("plugin_opening_propertybar_windowpocket_inner"),
            status: D ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
            disabled: !1,
            onClick: function(e) {

                var t = e.target.checked,
                a = H.Outer;
                if (t  &&  R) a = H.Both;
                else if (!t  &&  !R) {

                    var o = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [w]);
                    return n._cmdMgr.execute(o), n._cmdMgr.receive("hideChild"), void n._cmdMgr.receive("complete")
                }
            var i = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeParameterPocketSide, [I, a]);
            n._cmdMgr.execute(i)
        }
}
}), E.push({

id: "outerWindowPocketCheckBox",
type: HSFPConstants.PropertyBarType.CheckBox,
order: 40,
data: {

    className: "checkbox_pocket_position",
    tooltip: ResourceManager.getString("plugin_opening_propertybar_windowpocket_outer"),
    text: ResourceManager.getString("plugin_opening_propertybar_windowpocket_outer"),
    status: R ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
    disabled: !1,
    onClick: function(e) {

        var t = e.target.checked,
        a = H.Inner;
        if (t  &&  D) a = H.Both;
        else if (!t  &&  !D) {

            var o = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [w]);
            return n._cmdMgr.execute(o), n._cmdMgr.receive("hideChild"), void n._cmdMgr.receive("complete")
        }
    var i = n._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeParameterPocketSide, [I, a]);
    n._cmdMgr.execute(i)
}
}
}), D  &&  (E.push(k(20, !1)), E.push(P(30, !1))), R  &&  (E.push(k(50, !0)), E.push(P(60, !0)))
} else E.push(k(10, !1)), E.push(P(20, !1));
e.push({

    id: "cornerwindow-propertybar-windowpocket-size",
    parentId: "cornerwindow-propertybar-windowpocket",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    label: ResourceManager.getString("plugin_cornerwindow_propertybar_size"),
    items: E,
    order: 2
})
}
}
}
}, {

key: "_onRetiringStatusBar",
value: function() {

    this._entities  &&  (this._cornerwindowSignalHook.unlistenAll(), this._entities = [])
}
}, {

key: "_getPropertyBarItemsV2",
value: function(e) {

    var t = this;
    return this._propertyBarHandlers.reduce((function(n, a) {

        var o = t._cmdMgr;
        return n.concat(a.getPropertyBarItemsV2_(e, o))
    }), [])
}
}, {

key: "onCornerWindowFieldChanged_",
value: function(e) {

    var t = this;
    this._statusBarHandlers.forEach((function(n) {

        return n.onCornerWindowFieldChanged_(e, t._entities, t._cmdMgr, t._contextualToolsPlugin)
    }))
}
}, {

key: "onCornerWindowFlagChanged_",
value: function(e) {

    var t = this;
    this._statusBarHandlers.forEach((function(n) {

        return n.onCornerWindowFlagChanged_(e, t._entities, t._cmdMgr, t._contextualToolsPlugin)
    }))
}
}, {

key: "_initDomRoot",
value: function() {

    var e = document.querySelector("#plugin-container"),
    t = document.createElement("div");
    t.className = "cornerwindowmanipulation", e.appendChild(t)
}
}, {

key: "_onClickedToggleWindowSill",
value: function(e, t) {

    var n = this._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeCornerWindow, [e]);
    this._cmdMgr.execute(n), t ? this._cmdMgr.receive("hideChild") : this._cmdMgr.receive("showChild"), this._cmdMgr.receive("complete")
}
}])
}()
}
