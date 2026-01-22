/**
 * Module: module_136737
 * Original ID: 136737
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(420799)),
l = a(n(684190)),
s = a(n(999944)),
c = a(n(943576)),
u = n(635589),
p = n(898651);
t.default = function() {

    return (0, s.default)((function e(t) {

        var n = this;
        (0, l.default)(this, e), this.lock = void 0, this.handler = void 0, this.cmdMgr = void 0, this.entity = void 0, this.catalogPlugin = void 0, this.rightPropertyBarPlugin = void 0, this.signalHook = void 0, this.buildScaleData = void 0, this.createEditMaterialCmd = void 0, this.cmd = void 0, this.resetAll = function(e, t) {

            var a = e.scalingTileSize_x,
            o = e.scalingTileSize_y,
            i = e.rotation,
            r = e.percentOffsetX,
            l = e.percentOffsetY;
            !n.entity.getMaterial(t)  ||  (n.createEditMaterialCmd(), n.cmdMgr.receive({

                msg: "changeUV",
                data: {

                    rotation: i,
                    percentOffsetX: r,
                    percentOffsetY: l,
                    scalingTileSize_x: a,
                    scalingTileSize_y: o
                }
        }), n.endEditMaterialCmd())
}, this.lock = !1, this.handler = t.handler, this.catalogPlugin = t.catalogPlugin, this.cmdMgr = HSApp.App.getApp().cmdManager, this.rightPropertyBarPlugin = t.rightPropertyBarPlugin, this.signalHook = new u.HSCore.Util.SignalHook(this), this.buildScaleData = this.buildScaleDataFunc.bind(this), this.createEditMaterialCmd = this.createEditMaterialCmdFunc.bind(this)
}), [{

    key: "init",
    value: function(e) {

        this.entity = e, this.signalHook.listen(this.rightPropertyBarPlugin.signalPopulatePropertyBar, this.onPopulateRightPropertyBarV2.bind(this))
    }
}, {

key: "onPopulateRightPropertyBarV2",
value: function(e) {

    var t, n, a;
    if (HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.ContentPartMaterialReplace) {

        var o = HSApp.App.getApp().selectionManager.selected(!1),
        i = (null  ==  o  ||  null   == =  (t = o[0])  ||  void 0   == =  t ? void 0 : t.meshName)  ||  this.handler.getSelectMeshName(),
        l = this.handler.getContentPartIds();
        if (!i  ||  !l.includes(i)) return e.data.push({

            type: HSFPConstants.PropertyBarType.PropertyBar,
            label: ResourceManager.getString("plugin_right_propertybar_attribute_bar"),
            enableDetailsInfo: !0
        }), void this.setNoChoiceItems(e.data);
    e.data.length = 0, this.handler.setSelectMeshName(i);
    var s = this.entity.getMaterial(i);
    (n = e.data).push.apply(n, [{

            type: HSFPConstants.PropertyBarType.PropertyBar,
            label: s  &&  s.name  ||  ResourceManager.getString("plugin_right_propertybar_attribute_bar"),
            enableDetailsInfo: !0
        }, {

        id: "face-style-setting",
        label: ResourceManager.getString("plugin_propertybar_style_setting"),
        type: HSFPConstants.PropertyBarType.FirstLevelNode,
        items: [],
        order: 20,
        className: "face-style-setting"
    }]);
var c = this.getPartPropertyItems();
e.data.push(c);
var u = this.initPropertyBarSizeCardItemsV2(i);
u.length  &&  (a = e.data).push.apply(a, (0, r.default)(u))
}
}
}, {

key: "getPartPropertyItems",
value: function() {

    var e = this,
    t = this.handler.getContentPartsData(),
    n = t  &&  t.map((function(e) {

        return {

            id: null  ==  e ? void 0 : e.modelPartId,
            label: null  ==  e ? void 0 : e.modelPartName
        }
}));
return {

    id: "partreplace",
    type: HSFPConstants.PropertyBarType.DropdownList,
    parentId: "face-style-setting",
    order: 190,
    data: {

        options: n,
        defaultKey: this.handler.getSelectMeshName(),
        title: ResourceManager.getString("content_partreplace_select"),
        onChange: function(n) {

            var a = t.find((function(e) {

                return n   == =  e.modelPartId
            }));
        e.handler.changeSelectPart(null  ==  a ? void 0 : a.modelPartId)
    }
}
}
}
}, {

key: "setNoChoiceItems",
value: function(e) {

    var t = {

        id: "parameter-setting-first-level",
        label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
        type: HSFPConstants.PropertyBarType.FirstLevelNode,
        items: [],
        order: 1,
        className: "parameter-setting-first-level"
    };
e.push(t);
var n = ResourceManager.getString("plugin_right_propertybar_none_select"),
a = {

    id: "noneChoice",
    parentId: "parameter-setting-first-level",
    type: HSFPConstants.PropertyBarType.NoChoice,
    order: 10,
    data: {

        src: p,
        hint: n,
        className: "noneChoice"
    }
};
e.push(a)
}
}, {

key: "createEditMaterialCmdFunc",
value: function() {

    if (this.cmdMgr.current) {

        if (this.cmdMgr.current.type   == =  HSFPConstants.CommandType.CmdContentMaterialChangeUV) return;
        this.cmdMgr.cancel()
    }
var e = this.handler.getSelectMeshName();
this.cmd = this.cmdMgr.createCommand(HSFPConstants.CommandType.CmdContentMaterialChangeUV, [this.entity, e]), this.cmd.showGizmo = !1, this.cmdMgr.execute(this.cmd)
}
}, {

key: "endEditMaterialCmd",
value: function() {

    this.cmdMgr.complete(this.cmd)
}
}, {

key: "toggleLock",
value: function() {

    this.lock = !this.lock, HSApp.App.getApp().signalContextualtoolRefresh.dispatch()
}
}, {

key: "buildScaleDataFunc",
value: function(e, t) {

    if (!this.lock) return e;
    var n = this.entity.getMaterial(t),
    a = n.scalingTileSize_x / n.scalingTileSize_y,
    o = e.data,
    i = o.scalingTileSize_x,
    r = o.scalingTileSize_y;
    if (i) {

        var l = i,
        s = i / a;
        s > 10 ? l = (s = 10) * a : s  <=  .1  &&  (l = (s = .1) * a), e.data.scalingTileSize_x = l, e.data.scalingTileSize_y = s
    } else {

    var c = r,
    u = r * a;
    u > 10 ? c = (u = 10) / a : u  <=  .1  &&  (c = (u = .1) / a), e.data.scalingTileSize_x = u, e.data.scalingTileSize_y = c
}
return e
}
}, {

key: "initPropertyBarSizeCardItemsV2",
value: function(e) {

    var t = this,
    n = {

        id: "sizecard",
        label: "",
        items: []
    },
a = this.entity,
r = a.getMaterial(e);
r  ||  ((r = new u.HSCore.Material.Material).textureURI = c.default);
var l, s = HSApp.App.getApp(),
p = function(n) {

    var o = t.cmdMgr.createCommand(HSFPConstants.CommandType.ContentMaterialReplace, [a, e, n]);
    o  &&  (t.cmdMgr.execute(o), t.cmdMgr.complete(), s.signalContextualtoolRefresh.dispatch({

        forceUpdate: !0
    }), HSApp.App.getApp().signalPropertyBarRefresh.dispatch())
},
d = {

    blendRadioOnCheck: function(e) {

        var t = HSApp.Util.ColorModeUtil.getColorModeCheckBoxValue(e),
        n = r.clone();
        n.colorMode = t, p(n)
    },
wallpaperOnClick: (l = (0, i.default)(o.default.mark((function e() {

    var n, a, i;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, t.handler.getMaterialList({
            });
        case 1:
        n = t.handler.getCurrMaterialList(), a = t.handler.getFolderTreeList(), i = {

            mydata: {

                modelSearchFilter: {

                    sceneType: HSApp.Catalog.DataConfig.SceneType.Material
                },
            types: u.HSCatalog.CategoryTypeEnum.SC_Cornice_Material
        },
    isKeepCategory: !1,
    notFilter: !0,
    uiControl: {

        type: "pickMaterial"
    },
supportEnterpriseCategory: !0,
excludeType: u.HSCatalog.CategoryTypeEnum.ext_mixpaint_material_exclude,
sceneType: HSApp.Catalog.DataConfig.SceneType.Material,
isSimplify: !0,
isShowSearchBox: !0,
contentData: n,
searchBoxFunc: function(e) {

    return t.handler.getMaterialList(e)
},
folderTreeList: a,
showFolder: !0
}, t.catalogPlugin.closeIndependent(), t.catalogPlugin.openIndependentPanel(i, "20a3b3c7-e75c-4b34-ba02-aa9c0446d2dd");
case 2:
case "end":
return e.stop()
}
}), e)
}))), function() {

return l.apply(this, arguments)
}),
colorModeOnClick: function() {

    var e = u.HSCore.Material.Util.isUseBlendOfMaterial(r) ? u.HSCore.Material.ColorModeEnum.texture : u.HSCore.Material.ColorModeEnum.blend,
    t = r.clone();
    t.colorMode = e, p(t)
},
colorOnValueChange: function(e) {

    var t = u.HSCore.Material.ColorModeEnum.blend,
    n = r.clone();
    n.colorMode = t, n.blendColor = e, p(n)
}
},
g = {

    entity: a,
    material: r,
    secondNodeId: "face-style-setting-color-con",
    propertyParam: {

        material: d
    }
},
f = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getFaceMaterialPropertyBarItems(g),
m = {

    id: "face-style-setting-color-con",
    parentId: "face-style-setting",
    label: ResourceManager.getString("plugin_right_propertybar_material"),
    order: 200,
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    items: f
};
return n.items.push(m), n.items
}
}])
}()
}
