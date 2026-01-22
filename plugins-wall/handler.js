/**
 * Module: Handler
 * Original ID: 496655
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = n(888176),
l = n(920096),
s = n(111984),
c = n(207240),
u = n(276036),
d = n(452106),
p = n(977042),
g = n(741822),
h = n(709394);
t.Handler = function() {

    return (0, o.default)((function e() {

        (0, a.default)(this, e)
    }), [{

        key: "init",
        value: function(e, t) {

            var n = this._signalHook = new HSCore.Util.SignalHook(this),
            i = this._app = e.app,
            a = this._cmdMgr = i.cmdManager,
            o = this._transMgr = i.transManager,
            h = HSFPConstants.CommandType;
            a.register([
                [h.ToggleWindowSill, r.CmdToggleWindowSill],
                [h.ChangeWindowSill, s.CmdChangeWindowSill],
                [h.ChangeWindowIndent, p.CmdChangeWindowIndent],
                [h.ChangeWindowSillSide, s.CmdChangeWindowSillSide],
                [h.ChangeWindowSillExtend, s.CmdChangeWindowSillExtend],
                [h.ChangeParameterPocketSide, c.CmdChangeParameterPocketSide]
            ]), o.register(HSFPConstants.RequestType.ToggleWindowSill, l.ToggleWindowSillRequest).register(HSFPConstants.RequestType.ChangeWindowSillMaterial, u.ChangeWindowSillMaterialRequest).register(HSFPConstants.RequestType.ChangeWindowSillMaterialRotation, u.ChangeWindowSillMaterialRotationRequest).register(HSFPConstants.RequestType.ChangeWindowIndent, g.ChangeWindowIndentRequest).register(HSFPConstants.RequestType.ChangeParametricModelParameters, d.ChangeParametricModelParametersRequest), this._contextualToolsPlugin = t[HSFPConstants.PluginType.ContextualTools], this.propertyBarPlugin = t[HSFPConstants.PluginType.PropertyBar], this._catalogPlugin = t[HSFPConstants.PluginType.Catalog], n.listen(this.propertyBarPlugin.signalPopulatePropertyBar, this._onPopulatePropertyBarV2).listen(this._contextualToolsPlugin.signalPopulateStatusBar, this.onPopulateStatusBar), this._getWindowSillStoneData()
    }
}, {

key: "uninit",
value: function() {

    this._signalHook.unlistenAll()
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

key: "_getWindowSillItem",
value: function(e) {

    var t = this;
    if (!(e instanceof HSCore.Model.Window  ||  e instanceof HSCore.Model.DWindow)) return null;
    var n = !!e.isShowSill(),
    i = {

        label: ResourceManager.getString("plugin_cornerwindow_propertybar_windowsill"),
        status: n,
        onclick: this._onClickedToggleWindowSill.bind(this, e, !n),
        items: []
    };
if (n) {

    var a, o, r, l = e.getWindowSill(),
    s = HSCore.Model.Parametrization.WindowSillSideType;
    i.items = [{

            id: "windowSillImageButton",
            type: PropertyBarControlTypeEnum.imageButton,
            order: 320,
            data: {

                tooltip: ResourceManager.getString("plugin_cornerwindow_propertybar_material"),
                asyncParam: this._getModelMaterialThumbnail(l),
                seekId: this._getModelMaterialSeekId(l),
                onclick: this._onClickedWindowSillMaterialPropertyBar.bind(this, l),
                jid: null   == =  (a = this._windowSillStoneData)  ||  void 0   == =  a ? void 0 : a.id,
                materialId: null  !=  e  &&  e.getWindowSills()  &&  null  !=  e  &&  e.getWindowSills()[0] ? null   == =  (o = e.getWindowSills()[0])  ||  void 0   == =  o  ||  null   == =  (o = o.parameters)  ||  void 0   == =  o  ||  null   == =  (o = o.materialData)  ||  void 0   == =  o  ||  null   == =  (o = o.metadata)  ||  void 0   == =  o ? void 0 : o.id : "",
                categoryId: null   == =  (r = this._windowSillStoneData)  ||  void 0   == =  r ? void 0 : r.categories[0]
            }
    }, {

    id: "windowSillTextureRotateButton",
    type: PropertyBarControlTypeEnum.imgbtn,
    order: 330,
    data: {

        onclick: this._onClickedWindowSillTextureRotationPropertyBar.bind(this, l),
        icon: "plugin/walldecoration/res/img/style_rotation.svg",
        className: "rotateBtn"
    }
}, {

type: PropertyBarControlTypeEnum.divider,
order: 340,
data: {

    className: "window_vdivider"
}
}, {

id: "windowSillSideLabel",
type: PropertyBarControlTypeEnum.label,
order: 350,
data: {

    text: ResourceManager.getString("plugin_cornerwindow_propertybar_windowsill_position")
}
}, {

id: "innerWindowSillCheckBox",
type: PropertyBarControlTypeEnum.checkbox,
order: 360,
data: {

    className: "checkbox_window_sill_position",
    status: l.side  ! ==   s.OUTER ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
    tooltip: ResourceManager.getString("plugin_cornerwindow_propertybar_windowsill_inner"),
    text: ResourceManager.getString("plugin_cornerwindow_propertybar_windowsill_inner"),
    disabled: !1,
    onclick: function() {

        var n = void 0;
        switch (l.side) {

            case s.INNER:
            t._onClickedToggleWindowSill(e, !1);
            break;
            case s.OUTER:
            n = s.DOUBLE;
            break;
            case s.DOUBLE:
            n = s.OUTER
        }
    if (n) {

        var i = t._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeWindowSillSide, [l, n]);
        t._cmdMgr.execute(i)
    }
}
}
}, {

id: "outerWindowSillCheckBox",
type: PropertyBarControlTypeEnum.checkbox,
order: 370,
data: {

    className: "checkbox_window_sill_position",
    status: l.side  ! ==   s.INNER ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
    tooltip: ResourceManager.getString("plugin_cornerwindow_propertybar_windowsill_outer"),
    text: ResourceManager.getString("plugin_cornerwindow_propertybar_windowsill_outer"),
    disabled: !1,
    onclick: function() {

        var n = void 0;
        switch (l.side) {

            case s.INNER:
            n = s.DOUBLE;
            break;
            case s.OUTER:
            t._onClickedToggleWindowSill(e, !1);
            break;
            case s.DOUBLE:
            n = s.INNER
        }
    if (n) {

        var i = t._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeWindowSillSide, [l, n]);
        t._cmdMgr.execute(i)
    }
}
}
}]
}
return i
}
}, {

key: "_getModelMaterialThumbnail",
value: function(e) {

    var t = e.parameters.materialData;
    return t  &&  t.seekId ? this._app.catalogManager.getProductBySeekId(t.seekId).then((function(e) {

        return ""   == =  e.thumbnail ? {

            imgSrc: h
        } : {

        imgSrc: e.thumbnail
    }
})).catch((function() {

return {

    imgSrc: h
}
})) : {

imgSrc: h
}
}
}, {

key: "_getModelMaterialSeekId",
value: function(e) {

    var t = e.parameters.materialData;
    return n.g.DEBUG  &&  console.assert(t, "missing materialData"), t  &&  t.seekId ? t.seekId : ""
}
}, {

key: "_onClickedToggleWindowSill",
value: function(e, t) {

    var n = this._cmdMgr.createCommand(HSFPConstants.CommandType.ToggleWindowSill, [e, t]);
    this._cmdMgr.execute(n)
}
}, {

key: "_onClickedWindowSillMaterialPropertyBar",
value: function(e) {

    var t, n = this,
    i = e.parameters.materialData,
    a = HSCatalog.CategoryTypeEnum.ext_window_sill;
    HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID  &&  ((t = [{

            categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
            filters: {
            }
    }])[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE), this._catalogPlugin.closeIndependent();
var o = [HSCore.Material.MaterialIdEnum.local, "", void 0];
if (i  &&  !o.includes(i.seekId)) {

    var r = {
    };
this._app.catalogManager.getProductBySeekId(i.seekId).then((function(e) {

    r = {

        seekId: i.seekId,
        categoryId: e  &&  e.categories  &&  e.categories.length ? e.categories[0] : ""
    }, n._catalogPlugin.openIndependentPanel({

    types: a,
    optionFilters: t,
    query: r,
    sceneType: HSApp.Catalog.DataConfig.SceneType.Material
})
})).catch((function() {

r = {

    seekId: i.seekId
}, n._catalogPlugin.openIndependentPanel({

types: a,
optionFilters: t,
query: r,
sceneType: HSApp.Catalog.DataConfig.SceneType.Material
})
}))
} else this._catalogPlugin.openIndependentPanel({

types: a,
optionFilters: t,
query: {

    seekId: HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL.seekId,
    categoryId: ""
},
sceneType: HSApp.Catalog.DataConfig.SceneType.Material
});
this._catalogPlugin.signalIndependentHidden.listen(this._onIndependentHidden, this);
var l = this._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeWindowSill, [e]);
this._cmdMgr.execute(l)
}
}, {

key: "_onIndependentHidden",
value: function(e) {

    e.data  &&  e.data.keepOpening  ||  (this._catalogPlugin.signalIndependentHidden.unlisten(this._onIndependentHidden, this), this._cmdMgr.receive("complete"))
}
}, {

key: "_onClickedWindowSillTextureRotationPropertyBar",
value: function(e) {

    var t = this._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeWindowSill, [e]);
    this._cmdMgr.execute(t), this._cmdMgr.receive("changeMaterialRotation"), this._cmdMgr.receive("complete")
}
}, {

key: "_getPropertyBarV2Items",
value: function(e) {

    var t = this;
    if (this._app.activeEnvironmentId   == =  HSFPConstants.Environment.ContentMaterialReplace) return [];
    var n = [],
    i = !!e.isShowSill(),
    a = {

        id: "window-sill-item",
        parentId: "style-setting-first-level",
        type: HSFPConstants.PropertyBarType.SecondLevelNode,
        order: 30,
        label: ResourceManager.getString("plugin_cornerwindow_propertybar_windowsill"),
        status: i,
        onStatusChange: this._onClickedToggleWindowSill.bind(this, e, !i),
        items: []
    };
if (i) {

    var o, r, l, s = e.getWindowSill(),
    c = HSCore.Model.Parametrization.WindowSillSideType;
    a.items.push({

        id: "windowSillImageButton",
        type: HSFPConstants.PropertyBarType.ImageButton,
        order: 10,
        data: {

            tooltip: ResourceManager.getString("plugin_cornerwindow_propertybar_material"),
            asyncParam: this._getModelMaterialThumbnail(s),
            seekId: this._getModelMaterialSeekId(s),
            onClick: this._onClickedWindowSillMaterialPropertyBar.bind(this, s),
            disableIcon: !1,
            icon: "hs_shuxingmianban_xuanzhuan45",
            onIconClick: this._onClickedWindowSillTextureRotationPropertyBar.bind(this, s),
            jid: null   == =  (o = this._windowSillStoneData)  ||  void 0   == =  o ? void 0 : o.id,
            materialId: null  !=  e  &&  e.getWindowSills()  &&  null  !=  e  &&  e.getWindowSills()[0] ? null   == =  (r = e.getWindowSills()[0])  ||  void 0   == =  r  ||  null   == =  (r = r.parameters)  ||  void 0   == =  r  ||  null   == =  (r = r.materialData)  ||  void 0   == =  r  ||  null   == =  (r = r.metadata)  ||  void 0   == =  r ? void 0 : r.id : "",
            categoryId: null   == =  (l = this._windowSillStoneData)  ||  void 0   == =  l ? void 0 : l.categories[0]
        }
});
var u = s.parameters.edgeProfile.XSize,
d = {

    rules: {

        range: {

            min: u,
            max: HSConstants.Constants.MAX_WINDOWSILL_EAR_EXTEND
        },
    positiveOnly: !0
},
includeUnit: !0
};
a.items.push({

    id: "innerWindowSillCheckBox",
    parentId: "window-sill-item",
    type: HSFPConstants.PropertyBarType.LengthInput,
    order: 20,
    data: {

        checkboxOptions: {

            checked: s.side  ! ==   c.OUTER,
            label: ResourceManager.getString("plugin_cornerwindow_propertybar_windowsill_inner"),
            onChange: function() {

                var n = void 0;
                switch (s.side) {

                    case c.INNER:
                    t._onClickedToggleWindowSill(e, !1);
                    break;
                    case c.OUTER:
                    n = c.DOUBLE;
                    break;
                    case c.DOUBLE:
                    n = c.OUTER
                }
            if (n) {

                var i = t._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeWindowSillSide, [s, n]);
                t._cmdMgr.execute(i)
            }
    }
},
options: d,
value: s.innerExtend + u,
onValueChange: function(e) {

    var n = t._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeWindowSillExtend, [s, e.detail.value - u, !0]);
    t._cmdMgr.execute(n)
}
}
}), a.items.push({

id: "outerWindowSillCheckBox",
parentId: "window-sill-item",
type: HSFPConstants.PropertyBarType.LengthInput,
order: 30,
data: {

    checkboxOptions: {

        checked: s.side  ! ==   c.INNER,
        label: ResourceManager.getString("plugin_cornerwindow_propertybar_windowsill_outer"),
        onChange: function() {

            var n = void 0;
            switch (s.side) {

                case c.INNER:
                n = c.DOUBLE;
                break;
                case c.OUTER:
                t._onClickedToggleWindowSill(e, !1);
                break;
                case c.DOUBLE:
                n = c.INNER
            }
        if (n) {

            var i = t._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeWindowSillSide, [s, n]);
            t._cmdMgr.execute(i)
        }
}
},
options: d,
value: s.outerExtend + u,
onValueChange: function(e) {

    var n = t._cmdMgr.createCommand(HSFPConstants.CommandType.ChangeWindowSillExtend, [s, e.detail.value - u, !1]);
    t._cmdMgr.execute(n)
}
}
})
}
return n.push(a), n
}
}, {

key: "_refreshPopulateStatusBar",
value: function() {

    this._contextualToolsPlugin.update(this._getStatusBarItems(this.entity))
}
}, {

key: "_onPopulatePropertyBarV2",
value: function(e) {

    var t = e.data,
    n = HSApp.App.getApp().selectionManager.selected(!1);
    if (1   == =  n.length) {

        var i = n.map((function(e) {

            return e.entity
        }));
    if (!(i.length < 1)) {

        var a = i[0];
        if (a instanceof HSCore.Model.Face  &&  a.getUniqueParent() instanceof HSCore.Model.Window  &&  (a = a.getUniqueParent()), a instanceof HSCore.Model.Window  &&  a.canAddSill()) {

            var o = this._getPropertyBarV2Items(a);
            t.xInsertCollection(1, o)
        }
}
}
}
}])
}()
}
