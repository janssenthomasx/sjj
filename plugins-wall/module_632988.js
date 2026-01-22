/**
 * Module: module_632988
 * Original ID: 632988
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(416996)),
r = i(n(684190)),
l = i(n(999944));
n(481454);
var s = n(635589),
c = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? i : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? o(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(336612)),
u = i(n(942270)),
d = i(n(51788)),
p = i(n(918802)),
g = i(n(729656)),
h = n(185445),
f = n(313424);
var m = t.default = function() {

    return (0, l.default)((function e(t, n) {

        (0, r.default)(this, e), this.app = void 0, this.plugin = void 0, this._signalHook = void 0, this.cmdMgr = void 0, this.istyping = void 0, this.type = void 0, this.MixPaintUtil = void 0, this.wallTypeOptionsForPropertyBar = void 0, this.wallTypes = void 0, this.wallTypeOptions = void 0, this.menuPlugin = void 0, this.contextualToolsPlugin = void 0, this.propertyBarPlugin = void 0, this.mixpaintPlugin = void 0, this.app = t.app, this.cmdMgr = t.app.cmdManager, this.menuPlugin = n[HSFPConstants.PluginType.LeftMenu], this.contextualToolsPlugin = n[HSFPConstants.PluginType.ContextualTools], this.mixpaintPlugin = n[HSFPConstants.PluginType.Ngmmixpaint], this.propertyBarPlugin = n[HSFPConstants.PluginType.PropertyBar], this.MixPaintUtil = HSApp.PaintPluginHelper.Util.MixPaintUtil, this._signalHook = new s.HSCore.Util.SignalHook(this)
    }), [{

        key: "init",
        value: function() {

            this._signalHook.listen(this.menuPlugin.signalPopulateCustomizedItems, this.onPopulateRightmenuCustomized).listen(this.propertyBarPlugin.signalPopulatePropertyBar, this.onPopulateStatusBarV2), this._initWallTypeOptions()
        }
}, {

key: "onPopulateRightmenuCustomized",
value: function(e) {

    var t = e.data,
    n = [],
    i = this.app.is3DViewActive(),
    a = this.app.selectionManager.selected(!1).map((function(e) {

        return e.entity
    })),
o = a.slice(0);
if (!(o.length < 1)) {

    var r = o[0];
    if (r instanceof s.HSCore.Model.Vertex) s.HSCore.Util.Point.canMergeWall(r)  &&  this._getNGPointitems(t.customizedItems, r);
    else if (r instanceof s.HSCore.Model.Wall) 1   == =  a.length  &&  this._get2DNGWallitems(t.customizedItems, r);
    else if (i  &&  r instanceof s.HSCore.Model.Face) {

        var l = r.getMaster(),
        c = null  ==  l ? void 0 : l.getFaceType(r);
        if (n.push("autostyler_importRoomDesignBtn"), l instanceof s.HSCore.Model.Wall) {

            var u = s.HSCore.Model.WallFaceType;
            [u.top, u.bottom].includes(c) ? n.push("editUnit", "appliedToRoom", "materialBrush") : n.push("editUnit", "materialBrush")
        }
    l instanceof s.HSCore.Model.Slab  &&  n.push("editUnit", "appliedToRoom", "materialBrush"), this._get3DWallitems(t.customizedItems, c, o, n)
}
}
}
}, {

key: "_getNGPointitems",
value: function(e, t) {

    var n = this;
    e.push({

        id: "mergeWallJoint",
        type: PropertyBarControlTypeEnum.imageButton,
        src: "merge_wall_joint1",
        label: ResourceManager.getString("point_contextmenu_mergewalljoint_title"),
        onClick: function() {

            var e = n.app.cmdManager,
            i = e.createCommand(HSFPConstants.CommandType.MergeNGWallOnPoint, [t]);
            e.execute(i)
        }
})
}
}, {

key: "_get2DNGWallitems",
value: function(e, t) {

    var n = this,
    i = s.HSCore.Util.Wall.isArcWall(t),
    a = i ? ResourceManager.getString("wall_contextmenu_to_line_wall_title") : ResourceManager.getString("wall_contextmenu_to_arc_wall_title"),
    o = i ? "curvedToLinewall1" : "lineToCurvedwall1",
    r = this;
    !i  &&  e.push({

        id: "splitButton",
        type: PropertyBarControlTypeEnum.imageButton,
        label: ResourceManager.getString("wall_contextmenu_split_wall_title"),
        src: "splitWall",
        order: 10,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        onClick: function() {

            var e = function(e) {

                var t = n.app.cmdManager,
                i = t.createCommand(HSFPConstants.CommandType.CutWall, e);
                t.execute(i)
            },
        t = n.app.selectionManager.selected();
        r.MixPaintUtil.disconnectFaceGroupWithPrompt(t, void 0, e.bind(n), t)  ||  e(t)
    }
}), e.push({

id: "toArcWallButton",
type: PropertyBarControlTypeEnum.imageButton,
src: o,
disable: !i  &&  Object.values(t.contents).some((function(e) {

    return e instanceof s.HSCore.Model.CustomizedModel  &&  !e instanceof s.HSCore.Model.CustomizedBackgroundWall
})),
label: a,
order: 20,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
onClick: function() {

    var e = HSApp.App.getApp().transManager,
    n = e.commit(e.createRequest(HSFPConstants.RequestType.SwitchArcWall, [t, !i]));
    n  &&  f.WallEditHook.getInstance().onWallEditComplete({

        changedWalls: n
    })
}
}), !i  &&  e.push({

id: "mergeButton",
type: PropertyBarControlTypeEnum.imageButton,
label: ResourceManager.getString("wall_contextmenu_merge_wall_title"),
src: "merge_wall_joint1",
order: 10,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
onClick: function() {

    var e = n.app.cmdManager,
    t = n.app.selectionManager.selected(),
    i = e.createCommand(HSFPConstants.CommandType.MergeWall, t);
    e.execute(i)
}
}), e.push({

id: "alignButton",
type: PropertyBarControlTypeEnum.imageButton,
label: ResourceManager.getString("wall_contextmenu_align_wall_title"),
src: "hs_mian_duiqiqiang",
order: 10,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
onClick: function() {

    if (t instanceof s.HSCore.Model.Wall) {

        var e = t.curve.isLine()  &&  t.curve.getDirection();
        if (e  &&  s.HSCore.Util.Math.nearlyEquals(e.x * e.y, 0)  &&  !t.isArcWall()) {

            var i = n.app.cmdManager,
            a = i.createCommand(HSFPConstants.CommandType.AlignWall, [t]);
            i.execute(a)
        } else {

        var o = ResourceManager.getString("livehint_align_wall_warning"),
        r = {

            status: LiveHint.statusEnum.warning,
            canclose: !0
        };
    LiveHint.show(o, 4500, void 0, r)
}
}
}
})
}
}, {

key: "_get3DWallitems",
value: function(e, t, n, i) {

    var a = this,
    o = this.app.selectionManager.selected(!1),
    r = void 0,
    l = !!(n.length > 1  &&  n.every((function(e) {

        return e instanceof s.HSCore.Model.Face
    }))),
c = !1,
u = n[0];
if (u instanceof s.HSCore.Model.Face) {

    r = u.material;
    var d = HSApp.PaintPluginHelper.Pave.FaceGroupHelper.getFacesCanAutoFaceGroup(u),
    p = HSApp.Util.Face.isFaceGroup(u);
    c = d.length > 1  &&  !p
} else r = o[0].entity.getMaterial(t);
if (l  &&  !(u instanceof s.HSCore.Model.Face)) return [];
var g = HSApp.Util.Face.isSameFaceGroup(n),
h = (HSApp.PaintPluginHelper.Pave.FaceGroupHelper.isSameLineConnectedFaces(n), u.getMaster()),
f = h instanceof s.HSCore.Model.NCustomizedBeam  ||  h instanceof s.HSCore.Model.NCustomizedStructure,
m = h instanceof s.HSCore.Model.Opening  ||  h instanceof s.HSCore.Model.ParametricOpening;
!h  ||  s.HSCore.Util.Wall.isArcWall(h);
var v = [{

        id: "replacematerial",
        type: PropertyBarControlTypeEnum.imageButton,
        order: -99,
        src: "replace_material",
        disable: l,
        label: this._getReplaceMaterialMenuTitle(u, h),
        onClick: function() {

            var e = HSApp.App.getApp(),
            t = e.activeEnvironmentId,
            n = HSApp.Util.EventTrack.instance(),
            i = e.is3DViewActive() ? "3D" : "2D";
            n.track(HSApp.Util.EventGroupEnum.Rightmenu, "mixpaint_replace_material_event", {

                IF_env: t,
                viewType: i
            }), a.app.pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.handleWallPaper()
    }
}, {

id: "newFaceGroupButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 14,
src: "facegroup",
disable: l  &&  !g,
label: ResourceManager.getString("mixpaint_multiple_face_connect"),
onClick: function(e) {

    var t = HSApp.App.getApp(),
    n = t.cmdManager,
    i = t.selectionManager.selected(),
    a = n.createCommand(HSFPConstants.CommandType.MixPaint.CmdSelectFacesToConnect, [i, e]);
    n.execute(a)
}
}, {

id: "duplicateMaterial",
type: PropertyBarControlTypeEnum.imageButton,
order: 15,
src: "duplicate",
label: ResourceManager.getString("toolBar_edit_copy"),
onClick: function() {

    a.app.pluginManager.getPlugin(HSFPConstants.PluginType.UserInput).duplicateMaterialAndDraw()
}
}, {

id: "editUnit",
type: PropertyBarControlTypeEnum.imageButton,
order: 20,
src: "edit_cell",
label: ResourceManager.getString("mixpaint_editUnit"),
onClick: function() {

    a.app.pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.editMaterial(u, t)
}
}, {

id: "appliedToRoom",
type: PropertyBarControlTypeEnum.imageButton,
order: 30,
src: "applied_to_room1",
label: ResourceManager.getString("wall_rightmenu_apply_to_room"),
disable: m,
onClick: function(e) {

    a.app.pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.applyToAll(), e.stopPropagation()
}
}, {

id: "walldecorationAdvanced",
type: PropertyBarControlTypeEnum.imageButton,
order: 40,
src: "wall_decoration_advanced",
disable: l  &&  !g,
label: ResourceManager.getString("plugin_walldecoration_advanced"),
onClick: function(e) {

    if (c) return !1;
    a._enterMixpaintEnv(), e.stopPropagation()
},
children: c ? this.decorationSubmenuItems() : void 0
}, {

id: "faceGroupButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 41,
src: "facegroup",
disable: !l  ||  g,
label: ResourceManager.getString("mixpaint_multiple_face_connect"),
onClick: function() {

    var e = HSApp.App.getApp(),
    t = e.cmdManager,
    n = e.selectionManager.selected();
    if (!(n.length  <=  1)) {

        var i = t.createCommand(HSFPConstants.CommandType.MixPaint.CmdConnectFaces, [n.slice()]);
        t.execute(i), t.complete(i)
    }
}
}, {

id: "faceUnGroupButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 42,
src: "facegroup",
disable: !l  ||  !g,
label: ResourceManager.getString("mixpaint_multiple_face_disconnect"),
onClick: function() {

    var e = HSApp.App.getApp(),
    t = e.cmdManager,
    n = e.selectionManager,
    i = n.selected();
    if (!(i.length  <=  1)) {

        var a = t.createCommand(HSFPConstants.CommandType.MixPaint.CmdDisConnectFaces, [i.slice()]);
        t.execute(a), t.complete(a), n.unselectAll()
    }
}
}, {

id: "materialBrush",
type: PropertyBarControlTypeEnum.imageButton,
order: 50,
src: "material_brush",
disable: f,
label: ResourceManager.getString("material_brush"),
onClick: function() {

    a.app.pluginManager.getPlugin(HSFPConstants.PluginType.MaterialBrush).execute(a)
}
}];
v.forEach((function(e) {

    var t, n;
    i.forEach((function(t) {

        e.id   == =  t  &&  (e.disable = !0)
    })), "editUnit"  ! ==   e.id  ||  (t = r, n = !1, s.HSCore.Util.PaintMaterial.isCustomizedTilesMaterial(t)  &&  (n = "editsize"  ! ==   s.HSCore.Util.PaintMaterial.parseCustomizedTilePaintData(t).type), n)  ||  (e.disable = !0), "materialBrush"   == =  e.id  &&  a.app.activeEnvironmentId   == =  HSFPConstants.Environment.ConcealedWorkV2  &&  (e.disable = !0), "replacematerial"   == =  e.id  &&  o[0].entity instanceof s.HSCore.Model.Ceiling  &&  (a.app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedCeilingModel  ||  a.app.activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedCeilingModel)  &&  a.app.isAuxView(a.app.activeView)  &&  (e.disable = !0);
l  &&  !["walldecorationAdvanced", "faceGroupButton", "faceUnGroupButton", "newFaceGroupButton"].includes(e.id)  &&  (e.disable = !0)
})), e.push.apply(e, v)
}
}, {

key: "_getReplaceMaterialMenuTitle",
value: function(e, t) {

    var n = "mixpaint_replace_face_material";
    return e instanceof s.HSCore.Model.Floor ? n = "mixpaint_change_floor_material" : e instanceof s.HSCore.Model.Ceiling ? n = "mixpaint_change_ceiling_material" : t instanceof s.HSCore.Model.Wall  &&  (n = "mixpaint_change_wall_material"), ResourceManager.getString(n)
}
}, {

key: "_enterMixpaintEnv",
value: function(e) {

    var t = HSApp.App.getApp(),
    n = t.environmentManager.activeEnvironmentId,
    i = HSApp.Util.EventTrack.instance(),
    a = t.is3DViewActive() ? "3D" : "2D";
    i.track(HSApp.Util.EventGroupEnum.Rightmenu, "plugin_walldecoration_advanced_event", {

        entrance: "leftmenu",
        IF_env: n,
        viewType: a
    });
var o = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarkingSystem);
o  &&  o.addMarkingHistory(ResourceManager.getString("marking_system_customize_brick")), this.app.pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.enterMixpaintEnv(void 0, void 0, e)
}
}, {

key: "decorationSubmenuItems",
value: function() {

    var e = this,
    t = HSApp.Util.EventTrack.instance();
    return [{

            id: "walldecorationAdvancedFacegroup",
            label: ResourceManager.getString("plugin_walldecoration_advanced_facegroup"),
            onClick: function(n) {

                e._enterMixpaintEnv(), t.track(HSApp.Util.EventGroupEnum.Leftmenu, "plugin_mixpaint_auto_face_group_env_entry", {

                    mode: "group"
                }), n.stopPropagation()
        }
}, {

id: "walldecorationAdvancedSingleFace",
label: ResourceManager.getString("plugin_walldecoration_advanced_singleFace"),
onClick: function(n) {

    e._enterMixpaintEnv({

        isSingleFace: !0
    }), t.track(HSApp.Util.EventGroupEnum.Leftmenu, "plugin_mixpaint_auto_face_group_env_entry", {

    mode: "single"
}), n.stopPropagation()
}
}]
}
}, {

key: "onPopulateStatusBarV2",
value: function(e) {

    var t = e.data,
    n = this.app.selectionManager.selected(!1),
    i = n.map((function(e) {

        return e.entity
    })).filter((function(e) {

    return e instanceof s.HSCore.Model.Entity
}));
if (0  ! ==   n.length  &&  !i.some((function(e) {

    return !e.isValid()
}))  &&  (HSApp.Util.Entity.isTypeOf(s.HSCore.Model.Wall, i)  ||  HSApp.Util.Entity.isTypeOf(s.HSCore.Model.Wall, i))  &&  HSApp.App.getApp().is2DView(this.app.activeView)) {

var a = i.slice(0),
o = "plugin_wallproperty_walls";
1   == =  a.length  &&  (o = s.HSCore.Util.Wall.isArcWall(a[0]) ? "plugin_wallproperty_arcWall" : "plugin_wallproperty_lineWall"), t.push({

    type: HSFPConstants.PropertyBarType.PropertyBar,
    label: ResourceManager.getString(o),
    enableDetailsInfo: !1,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode]
});
var r = {

    id: "parameter-setting-first-level",
    label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
    type: HSFPConstants.PropertyBarType.FirstLevelNode,
    items: [],
    order: 1,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    className: "parameter-setting-first-level"
},
l = {

    id: "content-second-level",
    parentId: "parameter-setting-first-level",
    label: ResourceManager.getString("plugin_propertybar_base_property"),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    items: [],
    order: 1,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    className: "content-second-level"
},
c = {

    id: "content-thrid-level-size",
    parentId: "content-second-level",
    label: ResourceManager.getString("plugin_propertybar_size_setting"),
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    items: [],
    order: 3,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    className: "content-second-level content-thrid-level-size"
},
u = {

    id: "content-thrid-level-property",
    parentId: "content-second-level",
    label: ResourceManager.getString("common_attribute"),
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    items: [],
    order: 4,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    className: "content-second-level content-thrid-level-property"
};
t.push(r), t.push(l), t.push(c), t.push(u);
var d = this._initPropertyBarItemsV2(a);
Array.isArray(d)  &&  d.forEach((function(e) {

    t.push(e)
}))
}
}
}, {

key: "getWallLength",
value: function(e) {

    var t, n = HSApp.App.getApp().geometryManager.getGeometry(e),
    i = n.geometry,
    a = n.indices;
    if (i  &&  i.length > 0  &&  a  &&  a.length > 0) {

        var o = a[0],
        r = a[1];
        t = (new c.Vector2).subVectors(i[r], i[o]).length()
    }
return t
}
}, {

key: "_initPropertyBarItemsV2",
value: function(e) {

    var t = this;
    if (!(e.length < 1)) {

        var n = this.cmdMgr,
        i = HSApp.Util.Entity.getEntitiesProperty(e, s.HSCore.Util.Layer.getEntityLayer.bind(s.HSCore.Util.Layer)),
        a = i ? i.height : this.app.floorplan.global_wall_height3d,
        r = this,
        l = [],
        c = (0, h.getUnitParam)(),
        u = (s.HSConstants.Constants.MAX_WALL_THICKNESS * c).toFixed(2),
        d = (s.HSConstants.Constants.MIN_WALL_THICKNESS * c).toFixed(2),
        p = HSApp.Util.Entity.getEntitiesProperty(e, "width");
        l.push({

            id: "widthInput",
            type: HSFPConstants.PropertyBarType.DropdownInput,
            parentId: "content-thrid-level-size",
            order: 130,
            uiMode: [HSFPConstants.UIMode.layoutDesignMode],
            data: {

                title: ResourceManager.getString("plugin_wallproperty_width"),
                defaultValue: p ? (p * c).toFixed(2) : "",
                editable: !0,
                options: (0, h.getWidthOptions)(c),
                suffix: HSApp.App.getApp().floorplan.displayLengthUnit,
                validOptions: {

                    checkValid: function(e) {

                        return e  >=  d  &&  e  <=  u
                    },
                errorTip: "".concat(d, " ~ ").concat(u)
            },
        onChange: function(t) {

            var i = t / c;
            r.MixPaintUtil.disconnectFaceGroupWithPrompt(e)  ||  e.every((function(e) {

                return e.width   == =  i
            }))  ||  (n.executeCommand(HSFPConstants.CommandType.ChangeWallsWidth, [e]), n.receive("sliderdragmove", {

            name: "width",
            value: i
        }), n.receive("sliderdragend"))
}
}
});
var g = function(e) {

    return {

        showTunningButtons: !1,
        includeUnit: !0,
        rules: {

            range: {

                min: e.min,
                max: e.max
            },
        positiveOnly: !0
    },
readOnly: e.readOnly
}
},
f = function(t, i, a) {

    var o = a.multiplied(i);
    n.executeCommand(HSFPConstants.CommandType.MoveNGWallPoint, [{

            wall: e[0],
            pointType: t,
            showGizmo: !1
        }]), n.receive("gizmo.mousemove", {

    offset: o
}), n.receive("gizmo.mouseup")
};
if (1   == =  e.length  &&  !e[0].isArcWall()) {

    var m = [s.HSCore.Model.JointPointType.from, s.HSCore.Model.JointPointType.to].map((function(t) {

        return HSApp.App.getApp().floorplan.wallJointManager.getWallEndJoint(e[0], t)
    })),
v = (0, o.default)(m, 2),
y = v[0],
A = v[1];
l.push({

    id: "lengthInput",
    type: HSFPConstants.PropertyBarType.LengthInput,
    parentId: "content-thrid-level-size",
    order: 160,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    data: {

        label: ResourceManager.getString("plugin_wallproperty_length"),
        value: e[0].length,
        options: g({

            min: 1 / c,
            max: 99999 / c,
            readOnly: void 0  ! ==   y  &&  void 0  ! ==   A
        }),
    onValueChange: function(t) {

        f(A ? s.HSCore.Model.JointPointType.from : s.HSCore.Model.JointPointType.to, t.detail.value - e[0].length, e[0].curve.getDirection().multiply(A ? -1 : 1))
    }
}
})
}
if (1   == =  e.length  &&  e[0].isArcWall()) {

    var C = [s.HSCore.Model.JointPointType.from, s.HSCore.Model.JointPointType.to].map((function(t) {

        return HSApp.App.getApp().floorplan.wallJointManager.getWallEndJoint(e[0], t)
    })),
S = (0, o.default)(C, 2),
w = S[0],
_ = S[1],
M = e[0].positionCurve,
b = M.getStartPt().added(M.getEndPt()).multiply(.5);
l.push({

    id: "arcHeightInput",
    type: HSFPConstants.PropertyBarType.LengthInput,
    parentId: "content-thrid-level-size",
    order: 160,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    data: {

        label: ResourceManager.getString("plugin_wallproperty_arcHeight"),
        value: M.getMidPt().distanceTo(b),
        options: g({

            min: 1 / c,
            max: 99999 / c
        }),
    onValueChange: function(e) {

        f(s.HSCore.Model.JointPointType.between, e.detail.value - M.getMidPt().distanceTo(b), M.getMidPt().subtracted(b).normalize())
    }
}
}), l.push({

id: "arcLengthInput",
type: HSFPConstants.PropertyBarType.LengthInput,
parentId: "content-thrid-level-size",
order: 170,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
data: {

    label: ResourceManager.getString("plugin_wallproperty_arcLength"),
    value: M.getEndPt().distanceTo(M.getStartPt()),
    options: g({

        min: 1 / c,
        max: 99999 / c,
        readOnly: void 0  ! ==   w  &&  void 0  ! ==   _
    }),
onValueChange: function(e) {

    f(_ ? s.HSCore.Model.JointPointType.from : s.HSCore.Model.JointPointType.to, e.detail.value - M.getEndPt().distanceTo(M.getStartPt()), M.getEndPt().subtracted(M.getStartPt()).normalize().multiply(_ ? -1 : 1))
}
}
})
}
1   == =  e.length  &&  l.push({

    id: "heightInput",
    type: HSFPConstants.PropertyBarType.LengthInput,
    parentId: "content-thrid-level-size",
    order: 190,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    data: {

        label: ResourceManager.getString("plugin_wallproperty_height"),
        name: "heightInput",
        options: g({

            min: .1,
            max: a
        }),
    value: HSApp.Util.Entity.getEntitiesProperty(e, "height3d"),
    onValueChange: function(t) {

        n.executeCommand(HSFPConstants.CommandType.ResizeWalls, [e]), n.receive("sliderdragmove", {

            name: "height",
            value: t.detail.value
        }), n.receive("sliderdragend");
    var i = r.app.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
    i  &&  i.update()
}
}
});
var P = {

    id: "wallTypeDropdown",
    type: HSFPConstants.PropertyBarType.DropdownList,
    parentId: "content-second-level",
    order: 230,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    data: {

        prompt: ResourceManager.getString("plugin_wallproperty_wallType"),
        options: this.wallTypeOptionsForPropertyBar,
        defaultKey: HSApp.Util.Entity.getEntitiesProperty(e, "wallType", ""),
        className: "wallTypeDropdown",
        title: ResourceManager.getString("plugin_right_propertybar_wall_type"),
        onChange: function(i) {

            var a = function() {

                var t = HSFPConstants.CommandType.ChangeNGWallType,
                a = HSApp.App.getApp().cmdManager.createCommandsForEntities(e, t),
                o = n.createCommand(HSFPConstants.CommandType.Composite, [a]);
                n.execute(o, {

                    wallType: i
                }), n.complete(), HSApp.App.getApp().signalContextualtoolRefresh.dispatch()
        };
    r.MixPaintUtil.disconnectFaceGroupWithPrompt(e, {

        type: "",
        includeWallFaceGroup: !0,
        includeFloorGroup: !1
    }, a.bind(t))  ||  (a(), HSApp.App.getApp().userTrackLogger.push("wall.type", {

    description: "墙体类型设置",
    activeSection: HSFPConstants.LogGroupTypes.WallOperation,
    activeSectionName: "墙体操作",
    clicksRatio: {

        id: "wall.type",
        name: "墙体类型设置"
    }
}, {
}))
}
}
};
l.push(P);
var x = HSApp.Util.Entity.getEntitiesProperty(e, "isLoadBearing"),
E = HSApp.Util.Entity.getEntitiesProperty(e, "isFullHeight"),
k = "plugin_wallproperty_wallLoadBearing_title",
H = "plugin_wallproperty_wallUnLoadBearing_title";
return l.push({

    id: "wallLoadBearingCheckBox",
    type: HSFPConstants.PropertyBarType.RadioButton,
    parentId: "content-second-level",
    order: 240,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    data: {

        label: ResourceManager.getString("plugin_wallproperty_wallLoadBearing_label"),
        selectedValue: x ? k : H,
        values: [H, k],
        tooltip: E ? "" : ResourceManager.getString("plugin_wallproperty_wallLoadBearing_disabled_tooltip"),
        disabled: !E  ||  e.some((function(e) {

            return e.isLoadBearing
        }))  &&  e.some((function(e) {

        return !e.isLoadBearing
    })),
onChange: function(t) {

    var i = t.detail.value   == =  k,
    a = function() {

        var t = HSFPConstants.CommandType.ChangeNGWallType,
        a = HSApp.App.getApp().cmdManager.createCommandsForEntities(e, t),
        o = n.createCommand(HSFPConstants.CommandType.Composite, [a]);
        n.execute(o, {

            isLoadBearing: i
        }), n.complete()
};
r.MixPaintUtil.disconnectFaceGroupWithPrompt(e, {

    type: "",
    includeWallFaceGroup: !0,
    includeFloorGroup: !1
}, a.bind(r))  ||  (a(), HSApp.App.getApp().userTrackLogger.push("wall.loadBearing", {

description: "墙体种类设置",
activeSection: HSFPConstants.LogGroupTypes.WallOperation,
activeSectionName: "墙体操作",
clicksRatio: {

    id: "wall.loadBearing",
    name: "墙体种类设置"
}
}, {
}))
}
}
}), l.push({

id: "wallIsAutoConnectSwitch",
type: HSFPConstants.PropertyBarType.Switch,
parentId: "content-second-level",
order: 250,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
label: ResourceManager.getString("plugin_wallproperty_isAutoConnect_label"),
data: {

    label: ResourceManager.getString("plugin_wallproperty_isAutoConnect_label"),
    checked: e.every((function(e) {

        return !e.isFlagOn(s.HSCore.Model.WallFlagEnum.disableAutoConnect)
    })),
icon: {

    tooltip: ResourceManager.getString("plugin_wallproperty_isAutoConnect_tooltip")
},
onChange: function(t) {

    var i = n.createCommand(HSFPConstants.CommandType.ChangeWallAutoConnect, [e, t]);
    n.execute(i), n.complete()
},
disabled: !1
}
}), l
}
}
}, {

key: "_initWallTypeOptions",
value: function() {

    var e = Object.keys(s.HSCore.Model.WallTypeEnum),
    t = e.map((function(e) {

        var t = "model_walltype_" + e,
        n = "plugin/wallproperty/res/ImgWallProperty/walltype_#type.svg".replace("#type", e);
        return {

            id: e,
            label: ResourceManager.getString(t),
            icon: n
        }
})),
n = {

    model_walltype_generic: g.default,
    model_walltype_concrete: d.default,
    model_walltype_gypsum_generic: p.default,
    model_walltype_brick_generic: u.default
},
i = e.map((function(e) {

    var t = "model_walltype_" + e,
    i = n[t];
    return {

        id: e,
        label: ResourceManager.getString(t),
        icon: i
    }
}));
this.wallTypes = e, this.wallTypeOptions = t, this.wallTypeOptionsForPropertyBar = i
}
}])
}();
m.init = void 0,
m.onPopulateRightmenuCustomized = void 0
}
