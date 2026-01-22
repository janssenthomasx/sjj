/**
 * Module: module_481281
 * Original ID: 481281
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(416996)),
o = i(n(420799)),
r = i(n(684190)),
l = i(n(999944)),
s = i(n(252274)),
c = n(221938),
u = n(6231),
d = n(718998),
p = n(348720),
g = i(n(396742)),
h = n(518193),
f = n(635589);

function m(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return v(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? v(e, t) : void 0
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

function v(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
n(466472);
var y = n(741826),
A = "x",
C = "z";
t.default = function() {

    return (0, l.default)((function e(t, n) {

        (0, r.default)(this, e), this.app = t, this.signalHook = new f.HSCore.Util.SignalHook(this), this.propertyBarHandler = new s.default, this.catalogPlugin = n[HSFPConstants.PluginType.Catalog], this.contextualToolsPlugin = n[HSFPConstants.PluginType.ContextualTools], this.menuPlugin = n[HSFPConstants.PluginType.LeftMenu], this.wallMoldingPlugin = n["hsw.plugin.WallMolding.Plugin"], this.materialImagePlugin = n[HSFPConstants.PluginType.MaterialImage], this.mixpaintPlugin = n[HSFPConstants.PluginType.Ngmmixpaint], this.propertyBarPlugin = n[HSFPConstants.PluginType.PropertyBar], this.cmdMgr = t.cmdManager, this.transManager = t.transManager, this.catalogMgr = t.catalogManager, this.imgType = {

            baseboardType: "baseboardType",
            baseboardTexture: "baseboardTexture",
            waistLineType: "waistLineType",
            waistLineTexture: "waistLineTexture"
        }
}), [{

    key: "init",
    value: function() {

        this.signalHook.listen(this.propertyBarPlugin.signalPopulatePropertyBar, this._onPopulatePropertyBar), this.signalHook.listen(this.catalogPlugin.signalItemClicked, this.onCatalogItemClick);
        var e = HSFPConstants.CommandType;
        this.cmdMgr.register(e.ApplyToWholeWall, c.CmdApplyToWholeWall), this.cmdMgr.register(e.ApplyToEntireRoom, u.CmdApplyToEntireRoom), this.cmdMgr.register(e.ResizeWallBoard, p.CmdResizeWallBoard), this.transManager.register(HSFPConstants.RequestType.ApplyWallBoard, d.ApplytoWholeWallBoardRequest), this.transManager.register(HSFPConstants.RequestType.ApplyMaterialToWallBoardRequest, g.default), this._catalogItemClickHandler = void 0, this._3dUtil = h.HSApp.View.T3d.Util, this.CustomizedModelUtil = h.HSApp.PaintPluginHelper.Util.CustomizedModelUtil
    }
}, {

key: "_uninit",
value: function() {

    this.signalHook.unlistenAll()
}
}, {

key: "_onPopulatePropertyBar",
value: function(e) {

    var t = e.data,
    n = this.app.selectionManager.selected(!1).map((function(e) {

        return e.entity
    }));
if (this.entity = n[0], this.app.activeEnvironmentId  ! ==   HSFPConstants.Environment.ContentMaterialReplace  &&  this.entity  &&  this.entity.contentType  &&  this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) {

    var i = this.entity.getHost(),
    a = i instanceof f.HSCore.Model.Face ? i.getMaster() : void 0;
    if (i instanceof f.HSCore.Model.Face ? this.face = i : this.face = void 0, this.faceType = a ? a.getFaceType(i) : void 0, this.moldingParam = this.getMoldingParam(this.face, this.faceType), t.push({

        id: "parameter-setting-first-level",
        type: HSFPConstants.PropertyBarType.FirstLevelNode,
        disableShow: !0,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode]
    }), t.push({

    id: "wallboard-first-level-parameter",
    label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
    type: HSFPConstants.PropertyBarType.FirstLevelNode,
    items: [{

            id: "wallboard-base-property",
            parentId: "wallboard-first-level-parameter",
            label: ResourceManager.getString("plugin_propertybar_base_property"),
            type: HSFPConstants.PropertyBarType.SecondLevelNode,
            items: [],
            order: 1,
            uiMode: [HSFPConstants.UIMode.layoutDesignMode]
        }],
order: 1,
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}), this.app.is3DViewActive()  &&  (t.push({

id: "wallboard-first-level-style",
label: ResourceManager.getString("plugin_propertybar_style_setting"),
type: HSFPConstants.PropertyBarType.FirstLevelNode,
items: [{

        id: "wallboard-base-style",
        parentId: "wallboard-first-level-style",
        label: ResourceManager.getString("plugin_propertybar_base_style"),
        type: HSFPConstants.PropertyBarType.SecondLevelNode,
        items: [],
        order: 1
    }],
order: 2
}), this.face)) {

var r = this.getMoldingItemsV2();
t.push.apply(t, (0, o.default)(r)), this._udateFaceMolding()
}
var l = this.getWallBoardItemsV2(this.entity);
t.push.apply(t, (0, o.default)(l))
}
}
}, {

key: "getWallBoardItemsV2",
value: function(e) {

    var t = this,
    n = [],
    i = this.getSizeProps([e]),
    a = this.entity instanceof f.HSCore.Model.CustomizedModel ? e.getMaterialData().values().next().value  ||  new f.HSCore.Material.Material : {

        iconSmallURI: this.entity.metadata.iconSmallURI
    };
return this.contextualToolsPlugin.willShowPropertyBarItemsForWeb()  &&  (this.app.is3DViewActive()  &&  n.push({

    id: "wallboard-base-property-material",
    parentId: "wallboard-base-style",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    label: ResourceManager.getString("plugin_right_propertybar_material"),
    items: [{

            id: "wallboard-base-property-material-imageButton",
            parentId: "wallboard-base-property-material",
            type: HSFPConstants.PropertyBarType.ImageButton,
            order: 1,
            data: {

                src: a  &&  a.iconSmallURI ? h.HSApp.Util.Url.getCNameURL(a.iconSmallURI) : "",
                color: a.color,
                disabled: !(this.entity instanceof f.HSCore.Model.CustomizedModel  ||  this.entity.instanceOf(HSConstants.ModelClass.NgGroup)),
                disableIcon: !1,
                icon: "hs_shuxingmianban_xuanzhuan45",
                onClick: function() {

                    (t.entity instanceof f.HSCore.Model.CustomizedModel  ||  t.entity.instanceOf(HSConstants.ModelClass.NgGroup))  &&  t.onWallboardMaterialClicked()
                },
            onIconClick: function() {

                if (t.entity instanceof f.HSCore.Model.CustomizedModel) {

                    var e = t.getRotateValue(),
                    n = (h.HSApp.Util.Material.divideRotationAngle(e).major + 1) % 4,
                    i = h.HSApp.Util.Material.divideRotationAngle(e).minor;
                    t.updateRotationValue({

                        major: n,
                        minor: i
                    })
            }
    }
}
}],
order: 1
}), n.push({

id: "wallboard-base-property-size",
parentId: "wallboard-base-property",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_propertybar_size_setting"),
items: [{

        id: "wallboardbase-property-size-width",
        type: HSFPConstants.PropertyBarType.LengthInput,
        order: 1,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        data: {

            label: ResourceManager.getString("plugin_customizedModeling_input_width"),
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
value: i.x,
onValueChange: function(t) {

    this.propertyBarHandler  &&  this.propertyBarHandler._resizeContents(t.detail.value, A, [e], this.cmdMgr)
}.bind(this)
}
}, {

id: "wallboardbase-property-size-height",
type: HSFPConstants.PropertyBarType.LengthInput,
order: 2,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
data: {

    label: ResourceManager.getString("plugin_customizedModeling_input_height"),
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
value: i.z,
onValueChange: function(t) {

    this.propertyBarHandler  &&  this.propertyBarHandler._resizeContents(t.detail.value, C, [e], this.cmdMgr)
}.bind(this)
}
}, {

id: "wallboardbase-property-size-thick",
type: HSFPConstants.PropertyBarType.LengthInput,
order: 3,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
data: {

    label: ResourceManager.getString("plugin_wallproperty_width"),
    options: {

        rules: {

            range: {

                min: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                max: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
            },
        positiveOnly: !0
    },
includeUnit: !0,
readOnly: !0
},
value: i.y
}
}, {

id: "wallboardbase-property-size-elevation",
type: HSFPConstants.PropertyBarType.LengthInput,
order: 4,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
data: {

    label: ResourceManager.getString("plugin_elevation"),
    options: {

        showTunningButtons: !1,
        rules: {

            range: {

                min: 0,
                max: 1
            },
        positiveOnly: !0
    },
includeUnit: !0
},
value: e.__z,
onValueChange: function(t) {

    var n = t.detail.value;
    this.propertyBarHandler  &&  this.propertyBarHandler._moveContent(n, [e], this.cmdMgr)
}.bind(this)
}
}],
order: 1,
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}), n.push({

id: "wallboardApplyToWall",
parentId: "wallboard-base-property",
order: 2,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
type: HSFPConstants.PropertyBarType.Button,
data: {

    text: ResourceManager.getString("ecommerce_addTo_wall"),
    onClick: function() {

        t._onApplyToWholeWallHandler(), h.HSApp.Util.EventTrack.instance().track(h.HSApp.Util.EventGroupEnum.Propertybar, "wallboard_apply_to_wall_event")
    }
}
}, {

id: "wallboardApplyToRoom",
parentId: "wallboard-base-property",
order: 3,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
type: HSFPConstants.PropertyBarType.Button,
data: {

    text: ResourceManager.getString("ecommerce_addTo_room"),
    onClick: function() {

        t._onApplyToEntireRoomHandler(), h.HSApp.Util.EventTrack.instance().track(h.HSApp.Util.EventGroupEnum.Propertybar, "wallboard_apply_to_room_event")
    }
}
}, {

id: "wallboardClearInRoom",
parentId: "wallboard-base-property",
order: 4,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
type: HSFPConstants.PropertyBarType.Button,
data: {

    text: ResourceManager.getString("ecommerce_addTo_room_clear"),
    onClick: function() {

        t._onClearAllWallBoardsInRoom()
    }
}
})), n
}
}, {

key: "getMoldingItemsV2",
value: function() {

    var e = this;
    if (this.app.activeEnvironmentId   == =  HSFPConstants.Environment.ContentMaterialReplace) return [];
    var t = [];
    return this.updateMoldingEnableStatus(), t.push({

        id: "wallboard-waistline",
        parentId: "wallboard-first-level-style",
        label: ResourceManager.getString("waistline"),
        type: HSFPConstants.PropertyBarType.SecondLevelNode,
        items: [],
        status: !!this.waistlineEnabled,
        onStatusChange: function(t) {

            var n = !0;
            t ? e._onCheckboxHandler("add_waistline") : (n = !1, e._onCheckboxHandler("remove_waistline")), e.waistlineEnabled = n
        },
    order: 2
}), t.push({

id: "wallboard-baseboard",
parentId: "wallboard-first-level-style",
label: ResourceManager.getString("baseboard"),
type: HSFPConstants.PropertyBarType.SecondLevelNode,
items: [],
status: !!this.baseboardEnabled,
onStatusChange: function(t) {

    var n = !0;
    t ? e._onCheckboxHandler("add_baseboard") : (n = !1, e._onCheckboxHandler("remove_baseboard")), e.baseboardEnabled = n
},
order: 3
}), t.push({

id: "wallboard-waistline-style",
parentId: "wallboard-waistline",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_customizedcabinet_style"),
order: 1,
items: [{

        id: "wallboard-waistline-style-imageButton",
        parentId: "wallboard-waistline-style",
        type: HSFPConstants.PropertyBarType.ImageButton,
        order: 1,
        data: {

            src: this.moldingParam ? this.moldingParam.waistLineType : "",
            onClick: function() {

                e.onWaistLineTypeHandler()
            }
    }
}]
}), t.push({

id: "wallboard-waistline-material",
parentId: "wallboard-waistline",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_customizedcabinet_material"),
order: 2,
items: [{

        id: "wallboard-wallboard-waistline-material-imageButton",
        parentId: "wallboard-waistline-material",
        type: HSFPConstants.PropertyBarType.ImageButton,
        order: 1,
        data: {

            asyncParam: this.moldingParam.waistLineTexture ? this.moldingParam.waistLineTexture : "",
            className: "wallboardWaistlineColor",
            onClick: function() {

                e.onWaistLineTextureHandler()
            },
        disableIcon: !1,
        icon: "hs_shuxingmianban_xuanzhuan45",
        onIconClick: function() {

            if (e.face) {

                var t = e.face.getMolding(f.HSCore.Model.MoldingTypeEnum.WallBoardWaistLine);
                if (!t  ||  0   == =  t.length) return;
                var n, i = m(t);
                try {

                    for (i.s(); !(n = i.n()).done;) {

                        var a = n.value,
                        o = a.getMaterial();
                        o.rotation = (o.rotation + 45) % 360, a.dirtyMaterial()
                    }
            } catch (e) {

            i.e(e)
        } finally {

        i.f()
    }
}
}
}
}]
}), t.push({

id: "wallboard-baseboard-style",
parentId: "wallboard-baseboard",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_customizedcabinet_style"),
order: 1,
items: [{

        id: "wallboard-waistline-style-imageButton",
        parentId: "wallboard-baseboard-style",
        type: HSFPConstants.PropertyBarType.ImageButton,
        order: 1,
        data: {

            src: this.moldingParam ? this.moldingParam.baseboardType : "",
            onClick: function() {

                e.onBaseboardTypeHandler()
            }
    }
}]
}), t.push({

id: "wallboard-baseboard-material",
parentId: "wallboard-baseboard",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_customizedcabinet_material"),
order: 2,
items: [{

        id: "wallboard-baseboard-material-imageButton",
        parentId: "wallboard-baseboard-material",
        type: HSFPConstants.PropertyBarType.ImageButton,
        order: 1,
        data: {

            asyncParam: this.moldingParam.baseboardTexture ? this.moldingParam.baseboardTexture : "",
            onClick: function() {

                e.onBaseboardTextureHandler()
            },
        disableIcon: !1,
        icon: "hs_shuxingmianban_xuanzhuan45",
        onIconClick: function() {

            if (e.face) {

                var t = e.face.getMolding(f.HSCore.Model.MoldingTypeEnum.WallBoardBaseboard);
                if (!t  ||  0   == =  t.length) return;
                var n, i = m(t);
                try {

                    for (i.s(); !(n = i.n()).done;) {

                        var a = n.value,
                        o = a.getMaterial();
                        o.rotation = (o.rotation + 45) % 360, a.dirtyMaterial()
                    }
            } catch (e) {

            i.e(e)
        } finally {

        i.f()
    }
}
}
}
}]
}), t
}
}, {

key: "_udateFaceMolding",
value: function() {

    if (this.face) {

        if (this.waistlineEnabled) {

            var e = this.face.getMolding(f.HSCore.Model.MoldingTypeEnum.WallBoardWaistLine);
            e  &&  e.length > 0  &&  e.forEach((function(e) {

                return e.dirty()
            }))
    }
if (this.baseboardEnabled) {

    var t = this.face.getMolding(f.HSCore.Model.MoldingTypeEnum.WallBoardBaseboard);
    t  &&  t.length > 0  &&  t.forEach((function(e) {

        return e.dirty()
    }))
}
}
}
}, {

key: "updateMoldingEnableStatus",
value: function() {

    if (this.face) {

        var e = this.face.getMolding(f.HSCore.Model.MoldingTypeEnum.WallBoardBaseboard);
        e  &&  e.length > 0 ? this.baseboardEnabled = e[0] instanceof f.HSCore.Model.Molding : this.baseboardEnabled = !1, (e = this.face.getMolding(f.HSCore.Model.MoldingTypeEnum.WallBoardWaistLine))  &&  e.length > 0 ? this.waistlineEnabled = e[0] instanceof f.HSCore.Model.Molding : this.waistlineEnabled = !1
    }
}
}, {

key: "getRotateValue",
value: function() {

    var e = 0;
    if (this.entity) {

        var t = this.app.getActive3DView().displayList[this.entity.ID];
        if (t)
        if (t.getMaterialsArea().size > 0) e = t.getMaterialsArea().values().next().value.material.rotation
    }
return e
}
}, {

key: "updateRotationValue",
value: function(e) {

    var t = h.HSApp.Util.Material.combineRotationAngle(e);
    this.onRotateValueChangedForPropertyBar(t)
}
}, {

key: "onRotateValueChangedForPropertyBar",
value: function(e) {

    var t = this;
    this.app.selectionManager.selected().filter((function(e) {

        return e  &&  e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedWainscot)
    })).forEach((function(n) {

    var i = t.app.getActive3DView().displayList[n.ID];
    t.selectMeshes(i);
    var a = h.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getCustomizedModelRequest(n, h.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getEntityMaterialUpdateData(n, n.faceIds, {

        rotation: e
    }));
t.app.transManager.commit(a)
}))
}
}, {

key: "selectMeshes",
value: function(e) {

    var t = this._3dUtil,
    n = t.getMeshName,
    i = t.isMeshNode,
    a = t.getMeshId,
    o = t.traverseNode;
    e.selectMesh(void 0);
    var r = [];
    void 0  ! ==   e.moldingMeshMap  &&  e.moldingMeshMap.forEach((function(e, t) {

        e.meshes.forEach((function(e) {

            r.push(n(e))
        }))
})), o(e.node, (function(t) {

i(t)  &&  r.indexOf(n(t)) < 0  &&  e.selectMesh(a(t), !0)
}))
}
}, {

key: "_onApplyToWholeWallHandler",
value: function() {

    var e = this.app.selectionManager.selected(),
    t = this.cmdMgr.createCommand(HSFPConstants.CommandType.ApplyToWholeWall, [{

            app: this.app,
            curContents: e,
            transManager: this.transManager
        }]),
n = this.app.transManager.startSession();
this.cmdMgr.execute(t), this.cmdMgr.complete(), this.waistlineEnabled  &&  this._onCheckboxHandler("add_waistline"), this.baseboardEnabled  &&  this._onCheckboxHandler("add_baseboard"), n.commit({

    mergeRequest: !0
})
}
}, {

key: "_onApplyToEntireRoomHandler",
value: function() {

    var e = this.app.selectionManager.selected(),
    t = this.cmdMgr.createCommand(HSFPConstants.CommandType.ApplyToEntireRoom, [{

            app: this.app,
            curContents: e,
            transManager: this.transManager
        }]),
n = this.app.transManager.startSession();
this.cmdMgr.execute(t), this.cmdMgr.complete(), this.waistlineEnabled  &&  this._onCheckboxHandler("add_waistline"), this.baseboardEnabled  &&  this._onCheckboxHandler("add_baseboard"), n.commit({

    mergeRequest: !0
})
}
}, {

key: "_onClearAllWallBoardsInRoom",
value: function() {

    var e = this.app.selectionManager.selected()[0],
    t = y.getContentHostOriginRooms(e);
    t  &&  0  ! ==   t.length  &&  !t.some((function(e) {

        return !(e instanceof f.HSCore.Model.Floor)
    }))  &&  t.forEach((function(e) {

    return y.clearAllWallBoardsInRoom(e)
}))
}
}, {

key: "_onCheckboxHandler",
value: function(e) {

    var t = this.app.selectionManager.selected()[0];
    if (t  &&  t instanceof f.HSCore.Model.Content) {

        var n = y.getContentHostRoom(t);
        n  &&  n instanceof f.HSCore.Model.Floor  &&  ("add_waistline"   == =  e  &&  this.applyWaistlineForAllWallboardInRoom(n), "remove_waistline"   == =  e  &&  this.clearAllWaistlineForWallboardInRoom(n), "add_baseboard"   == =  e  &&  this.applyBaseboardForAllWallboardInRoom(n), "remove_baseboard"   == =  e  &&  this.clearAllBaseboardForWallboardInRoom(n))
    }
}
}, {

key: "_commitAddWallMoldingRequest",
value: function(e) {

    var t = (0, a.default)(e, 4),
    n = t[0],
    i = t[1],
    o = t[2],
    r = t[3],
    l = this.transManager.createRequest(HSFPConstants.RequestType.AddWallMolding, [n, i, o]);
    this.transManager.commit(l, r)
}
}, {

key: "applyWaistlineForAllWallboardInRoom",
value: function(e) {

    var t = this,
    n = f.HSCore.Model.MoldingTypeEnum.WallBoardWaistLine,
    i = e.roomInfo;
    if (i) {

        var a = i.faces,
        o = f.HSCore.Util.Molding.getRoomMoldingData(a, n),
        r = this;
        a.forEach((function(e) {

            if (e instanceof f.HSCore.Model.Face)
            if (o) {

                r._commitAddWallMoldingRequest([o, e, n, true]), r.contextualToolsPlugin.refresh(void 0, {

                    refreshStatusBar: !1
                });
            var i = t.app.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
            i  &&  i.update()
        } else r.wallMoldingPlugin.getDefaultWallBoardWaistLine().then(function(t) {

        r._commitAddWallMoldingRequest([t, e, n, true]), r.contextualToolsPlugin.refresh(void 0, {

            refreshStatusBar: !1
        });
    var i = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
    i  &&  i.update()
}.bind(t))
}))
}
}
}, {

key: "clearAllWaistlineForWallboardInRoom",
value: function(e) {

    var t = this,
    n = f.HSCore.Model.MoldingTypeEnum.WallBoardWaistLine,
    i = e.roomInfo;
    i  &&  i.faces.forEach((function(e) {

        if (e instanceof f.HSCore.Model.Face) {

            var i = t.cmdMgr.createCommand(HSFPConstants.CommandType.AddWallMolding, [void 0, e, n]);
            t.cmdMgr.execute(i)
        }
}))
}
}, {

key: "applyBaseboardForAllWallboardInRoom",
value: function(e) {

    var t = this,
    n = f.HSCore.Model.MoldingTypeEnum.WallBoardBaseboard,
    i = e.roomInfo;
    if (i) {

        var a = i.faces,
        o = f.HSCore.Util.Molding.getRoomMoldingData(a, n);
        a.forEach((function(e) {

            if (e instanceof f.HSCore.Model.Face)
            if (o) {

                t._commitAddWallMoldingRequest([o, e, n, true]), t.contextualToolsPlugin.refresh(void 0, {

                    refreshStatusBar: !1
                });
            var i = t.app.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
            i  &&  i.update()
        } else t.wallMoldingPlugin.getDefaultBaseboard().then(function(t) {

        var i = _.cloneDeep(t);
        t  &&  t.profile  &&  0  !=  this.entity.__z  &&  (i.profile.profileSizeY = this.entity.__z), this._commitAddWallMoldingRequest([i, e, n, true]), this.contextualToolsPlugin.refresh(void 0, {

            refreshStatusBar: !1
        });
    var a = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
    a  &&  a.update()
}.bind(t))
}))
}
}
}, {

key: "clearAllBaseboardForWallboardInRoom",
value: function(e) {

    var t = this,
    n = e.roomInfo;
    if (n) {

        var i = n.faces,
        a = f.HSCore.Model.MoldingTypeEnum.WallBoardBaseboard;
        i.forEach((function(e) {

            if (e instanceof f.HSCore.Model.Face) {

                var n = t.cmdMgr.createCommand(HSFPConstants.CommandType.AddWallMolding, [void 0, e, a]);
                t.cmdMgr.execute(n)
            }
    }))
}
}
}, {

key: "getMoldingParam",
value: function(e, t) {

    var n = this,
    i = function(e, t, i, a) {

        var o = e.getMolding(i);
        if (!o  ||  0   == =  o.length) return "";
        switch (a) {

            case n.imgType.baseboardType:
            case n.imgType.waistLineType:
            return o[0].metadata.thumbnail;
            case n.imgType.baseboardTexture:
            case n.imgType.waistLineTexture:
            var r = o[0].material;
            return r ? n.catalogMgr.getProductBySeekId(r.seekId).then((function(e) {

                return {

                    imgSrc: e.thumbnail
                }
        })) : "";
    default:
    return ""
}
},
a = "left"  ! ==   t  &&  "right"  ! ==   t;
return {

    disabled: a,
    baseboardType: a ? void 0 : i(e, 0, f.HSCore.Model.MoldingTypeEnum.WallBoardBaseboard, this.imgType.baseboardType),
    baseboardTexture: a ? void 0 : i(e, 0, f.HSCore.Model.MoldingTypeEnum.WallBoardBaseboard, this.imgType.baseboardTexture),
    waistLineType: a ? void 0 : i(e, 0, f.HSCore.Model.MoldingTypeEnum.WallBoardWaistLine, this.imgType.waistLineType),
    waistLineTexture: a ? void 0 : i(e, 0, f.HSCore.Model.MoldingTypeEnum.WallBoardWaistLine, this.imgType.waistLineTexture)
}
}
}, {

key: "getSizeProps",
value: function(e) {

    return {

        x: h.HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

            return e.XSize
        })),
    y: h.HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

        return e.YSize
    })),
z: h.HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

    return e.ZSize
})),
isScalable: h.HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

    return e.metadata.isScalable
}))
}
}
}, {

key: "onBaseboardTypeHandler",
value: function() {

    this._updateMolding(f.HSCore.Model.MoldingTypeEnum.WallBoardBaseboard, HSFPConstants.CommandType.ChangeMoldingType)
}
}, {

key: "onBaseboardTextureHandler",
value: function() {

    this._updateMolding(f.HSCore.Model.MoldingTypeEnum.WallBoardBaseboard, HSFPConstants.CommandType.ChangeMoldingTexture)
}
}, {

key: "onWaistLineTypeHandler",
value: function() {

    this._updateMolding(f.HSCore.Model.MoldingTypeEnum.WallBoardWaistLine, HSFPConstants.CommandType.ChangeMoldingType)
}
}, {

key: "onWaistLineTextureHandler",
value: function() {

    this._updateMolding(f.HSCore.Model.MoldingTypeEnum.WallBoardWaistLine, HSFPConstants.CommandType.ChangeMoldingTexture)
}
}, {

key: "willShowIndependentPanel",
value: function() {

    this.cmdMgr.cancel(), this.catalogPlugin.closeIndependent()
}
}, {

key: "_updateMolding",
value: function(e, t) {

    this.willShowIndependentPanel();
    var n = this._getWallsFromSelection();
    if (!(n.length < 1)) {

        var i = this.cmdMgr.createCommand(t, [n, e]);
        this.cmdMgr.execute(i)
    }
}
}, {

key: "_getWallsFromSelection",
value: function() {

    var e = [],
    t = this.app.selectionManager.selected();
    if (t.length < 1) return e;
    var n = t[0],
    i = y.getContentHostRoom(n);
    if (!(i  &&  i instanceof f.HSCore.Model.Floor)) return e;
    var a = i.roomInfo;
    return a ? (a.faces.forEach((function(t) {

        t instanceof f.HSCore.Model.Face  &&  e.push(t)
    })), e) : void 0
}
}, {

key: "_onIndependentHidden",
value: function(e) {

    e.data  &&  e.data.keepOpening  ||  (this.catalogPlugin.signalIndependentHidden.unlisten(this._onIndependentHidden, this), this._catalogItemClickHandler = void 0);
    var t = this.contextualToolsPlugin.getStatusBarControlById("wallboardMaterial");
    t  &&  t.update({

        isActive: !1
    })
}
}, {

key: "onCatalogItemClick",
value: function(e) {

    var t = e.data;
    this._catalogItemClickHandler  &&  (this._temphandler = this._catalogItemClickHandler, this._entities = this.app.selectionManager.selected().filter((function(e) {

        return e  &&  e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)
    })), this._entities.length > 0  &&  this._temphandler(t))
}
}, {

key: "onWallboardMaterialClicked",
value: function() {

    var e, t = this,
    n = HSCatalog.CategoryTypeEnum.ext_wainscot;
    h.HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID  &&  ((e = [{

            categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
            filters: {
            }
    }])[0].filters[h.HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = h.HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE), this.catalogPlugin.closeIndependent();
var i = this.entity.getMaterialData(),
a = Array.from(i);
if (a  &&  a.length  &&  a[0].length) {

    var o = a[0][1];
    this.app.catalogManager.getProductBySeekId(o.seekId).then((function(i) {

        var a = {

            seekId: o  &&  o.seekId ? o.seekId : "",
            categoryId: i  &&  i.categories  &&  i.categories.length ? i.categories[0] : ""
        };
    t.catalogPlugin.openIndependentPanel({

        types: n,
        optionFilters: e,
        query: a,
        sceneType: h.HSApp.Catalog.DataConfig.SceneType.Material,
        mydata: {

            modelSearchFilter: {

                sceneType: h.HSApp.Catalog.DataConfig.SceneType.Material
            }
    }
})
})).catch((function(i) {

t.catalogPlugin.openIndependentPanel({

    types: n,
    optionFilters: e,
    sceneType: h.HSApp.Catalog.DataConfig.SceneType.Material,
    mydata: {

        modelSearchFilter: {

            sceneType: h.HSApp.Catalog.DataConfig.SceneType.Material
        }
}
})
}))
} else this.catalogPlugin.openIndependentPanel({

types: n,
optionFilters: e,
sceneType: h.HSApp.Catalog.DataConfig.SceneType.Material,
mydata: {

    modelSearchFilter: {

        sceneType: h.HSApp.Catalog.DataConfig.SceneType.Material
    }
}
});
this.catalogPlugin.signalIndependentHidden.listen(this._onIndependentHidden, this), this._catalogItemClickHandler = this.onWallboardMaterialSelected
}
}, {

key: "onWallboardMaterialSelected",
value: function(e) {

    var t = this;
    if (e.productType   == =  HSCatalog.ProductTypeEnum.Material  &&  (this.app.switchTo3DView(), this.app.getActive3DView())) {

        var n = [],
        i = function(e) {

            e.forEach((function(e) {

                e.instanceOf(HSConstants.ModelClass.NgGroup) ? i(e.members) : e instanceof f.HSCore.Model.CustomizedModel  &&  n.push(e)
            }))
    };
this._entities.forEach((function(e) {

    e.instanceOf(HSConstants.ModelClass.NgGroup) ? i(e.members) : e instanceof f.HSCore.Model.CustomizedModel  &&  n.push(e)
})), n.forEach((function(n) {

var i = new Map,
a = f.HSCore.Material.Util.getDefaultCustomizedModelMaterialData(),
o = f.HSCore.Material.Util.getMaterialDataObjectFromCatalogMeta(e),
r = function() {

    a.setMaterialData(o), n.getGraphicsData().faces.forEach((function(e) {

        n.isMoldingData(e)  ||  i.set(e.meshKey, a)
    }));
var e = n.getMaterialData();
if (!f.HSCore.Util.Object.isSameMap(e, i, (function(e, t) {

    return e  &&  t ? "function"  ==  typeof e.equals  ||  "function"  ==  typeof t.equals ? e.equals(t) : JSON.stringify(e)   == =  JSON.stringify(t) : e   == =  t
}))) {

var t = this.transManager.createRequest(HSFPConstants.RequestType.ApplyMaterialToWallBoardRequest, [n, e, i]);
this.transManager.commit(t)
}
}.bind(t);
if (o.seamFillerSupported) {

    var l = o.tileSize_x / o.tileSize_y;
    t.materialImagePlugin.getMaterialUrlWithSeamFiller(o.defaultTextureURI  ||  o.textureURI, o.seamWidth, o.seamColor, l).then((function(e) {

        void 0   == =  o.defaultTextureURI  &&  (o.defaultTextureURI = o.textureURI), o.textureURI = e, r()
    }))
} else r()
}))
}
}
}])
}()
}
