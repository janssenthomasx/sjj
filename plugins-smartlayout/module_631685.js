/**
 * Module: module_631685
 * Original ID: 631685
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(420799)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(302215)),
s = o(n(277017));
n(809409);
var c = n(428688),
u = o(n(12220)),
d = n(635589),
p = n(569899);

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var o = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return o  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[o++]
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
var i,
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
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}

function h(e) {

    var t = e ? "outdoortype" : "roomtype";
    return HSApp.Util.Room.getAvailableRoomTypes(e).map((function(e) {

        return {

            id: e,
            label: ResourceManager.getString("model_".concat(t, "_").concat(e))
        }
}))
}
t.default = function() {

    return (0, r.default)((function e(t, n) {

        var o = this;
        (0, i.default)(this, e), this._roomTypeChangeHandler = function(e, t, n) {

            var a = o._app.cmdManager,
            i = {

                roomType: e,
                otherRoom: t
            },
        r = a.createCommand(HSFPConstants.CommandType.ChangeRoomType, [n, i]);
        a.execute(r), a.complete()
    }, this._app = t.app, this._menuPlugin = n[HSFPConstants.PluginType.LeftMenu], this._contextualToolsPlugin = n[HSFPConstants.PluginType.ContextualTools], this._propertyBarPlugin = n[HSFPConstants.PluginType.PropertyBar], this.cmdMgr = t.app.cmdManager, this._signalHook = new d.HSCore.Util.SignalHook(this), this.WallWidthItem = [.1, .12, .2, .24, .3]
}), [{

    key: "init",
    value: function() {

        this._signalHook.listen(this._menuPlugin.signalPopulateCustomizedItems, this.onPopulateRightmenuCustomized).listen(this._propertyBarPlugin.signalPopulatePropertyBar, this.onPopulatePropertyBar).listen(this.cmdMgr.signalCommandStarted, this.createRoomCommandBegin).listen(this.cmdMgr.signalCommandTerminating, this.createRoomCommandEnd).listen(this._app.signalDocumentClosing, this.createRoomCommandEnd)
    }
}, {

key: "createRoomCommandBegin",
value: function(e) {

    if (this.isInCmdCreateRoom()) {

        this.createWallselector = $(".wallcontainer"), this.createWallselector.show();
        var t = this._initMinToolBarItems();
        ReactDOM.render(React.createElement(s.default, {

            menu: t
        }), document.querySelector(".wallcontainer"))
}
}
}, {

key: "createRoomCommandEnd",
value: function(e) {

    this.isInCmdCreateRoom()  &&  this.createWallselector.hide()
}
}, {

key: "isInCmdCreateRoom",
value: function() {

    var e = this._app.cmdManager.current;
    return !(!e  ||  e.type  ! ==   HSFPConstants.CommandType.CreateRectNGWalls)
}
}, {

key: "onPopulatePropertyBar",
value: function(e) {

    var t = e.data,
    n = this._app,
    o = n.selectionManager.selected(!1).map((function(e) {

        return e.entity
    }));
if (0  ! ==   o.length) {

    var a = this._entities = o.slice(0);
    if (a[0] instanceof d.HSCore.Model.Ceiling) a = [d.HSCore.Util.Ceiling.getCeilingFloor(a[0])];
    n.activeEnvironment;
    if (HSApp.Util.Entity.isTypeOf(d.HSCore.Model.Floor, a)) {

        var i;
        if (this._app.activeEnvironmentId   == =  this._app.defaultEnvironmentId  &&  this._app.primaryViewMode   == =  HSApp.View.ViewModeEnum.Plane  ||  (i = this._app.activeEnvironmentId, [HSFPConstants.Environment.TPZZ, HSFPConstants.Environment.TPZZCabinet].includes(i))) n.is2DViewActive()  &&  this._initPropertyBarV2ItemsForSVGView(t, a)
    }
}
}
}, {

key: "_uninit",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "_initMinToolBarItems",
value: function() {

    var e = this,
    t = this._app.cmdManager.current,
    n = HSApp.App.getApp().floorplan.globalWallWidth;
    t  &&  t.type   == =  HSFPConstants.CommandType.CreateRectNGWalls  &&  (n = t.getCurrentWallWidth());
    this._app.floorplan.global_wall_height3d;
    var o = [];
    this.WallWidthItem.forEach((function(t) {

        o.push(HSApp.Util.UnitFormater.toLengthDisplayString(t, e._app.floorplan.displayLengthUnit, e._app.floorplan.displayLengthPrecisionDigits, !1))
    }));
var a = {

    showTunningButtons: !1,
    rules: {

        range: {

            min: HSConstants.Constants.MIN_WALL_THICKNESS,
            max: HSConstants.Constants.MAX_WALL_THICKNESS
        },
    positiveOnly: !0,
    includeUnit: !0
},
readOnly: !1,
items: o
},
i = {

    className: "createwall",
    label: "",
    items: []
};
return appSettingsUtil.orthoModeOn  &&  " orthoModePropertyBarActive", i.items = [{

        id: "roomTypeDropdown",
        type: PropertyBarControlTypeEnum.dropDownEditList,
        order: 150,
        data: {

            title: ResourceManager.getString("plugin_wallproperty_width_title"),
            className: "wallWidthDropdown",
            options: a,
            value: n,
            onValueChange: function(t) {

                var n = e._app.is2DViewActive(),
                o = e._app.cmdManager.current;
                n  &&  o  &&  o.type   == =  HSFPConstants.CommandType.CreateRectNGWalls  &&  o.setCurrentWallWidth(t.value)
            },
        onValueValidation: function(t) {

            var n = e._app.is2DViewActive(),
            o = e._app.cmdManager.current;
            n  &&  o  &&  o.type   == =  HSFPConstants.CommandType.CreateRectNGWalls  &&  (GeLib.MathUtils.largerOrEqual(HSConstants.Constants.MIN_WALL_THICKNESS, t.value) ? o.setCurrentWallWidth(HSConstants.Constants.MIN_WALL_THICKNESS) : GeLib.MathUtils.largerOrEqual(t.value, HSConstants.Constants.MAX_WALL_THICKNESS)  &&  o.setCurrentWallWidth(HSConstants.Constants.MAX_WALL_THICKNESS))
        }
}
}], i
}
}, {

key: "onPopulateMinBar",
value: function(e) {

    var t = this._app.cmdManager.current;
    if (t  &&  t.type   == =  HSFPConstants.CommandType.CreateRectNGWalls) {

        this.minselector = document.querySelector(e.data.selector), $(e.data.selector).show();
        var n = this._initMinToolBarItems();
        ReactDOM.render(React.createElement(s.default, {

            menu: n
        }), this.minselector)
}
var o = this._entities = this._app.selectionManager.selected();
if (1   == =  o.length  &&  this._app.is2DViewActive()  &&  o[0] instanceof d.HSCore.Model.Floor) {

    this.minselector = document.querySelector(e.data.selector), $(e.data.selector).show();
    var a = this._RightMentMinBarItems(o);
    ReactDOM.render(React.createElement(l.default, {

        id: a.id,
        data: a.data
    }), this.minselector)
}
}
}, {

key: "_RightMentMinBarItems",
value: function(e) {

    var t = this,
    n = HSApp.Util.Face.isOutdoorSpace(e[0]),
    o = h(n),
    a = HSApp.Util.Entity.getEntitiesProperty(e, "roomType", "");
    a = void 0   == =  a ? "none" : a;
    var i = HSApp.Util.Entity.getEntitiesProperty(e, "roomTypeDisplayName", "");
    i = ""   == =  i ? HSApp.Util.Room.getRoomTypeDisplayNameByRoomType(a) : i;
    var r = [],
    l = o.find((function(e) {

        return e.id   == =  a
    })) ? a : d.HSCore.Model.RoomTypeEnum.none,
s = n ? "plugin_right_propertybar_outdoorspace_name" : "plugin_right_propertybar_room_name";
return {

    id: "roomTypeDropdownRightMenu",
    type: PropertyBarControlTypeEnum.dropDownRoomTypeList,
    order: 2,
    data: {

        options: o,
        title: "",
        defaultKey: l,
        defaultRoomName: i,
        defaultHolder: ResourceManager.getString(s),
        className: "roomTypeDropdownRightMenu",
        isSpread: !1,
        source: "leftmenu",
        onchange: function(n, a) {

            var i = o.find((function(e) {

                return e.id   == =  n
            }));
        if (n   == =  d.HSCore.Model.RoomTypeEnum.OtherRoom) {

            if (!i.label) return;
            var l = i.label.toLowerCase().trim();
            i = o.find((function(e) {

                return e.id.toLowerCase()   == =  l  ||  e.label.toLowerCase()   == =  l  ||  e.label.toLowerCase().replace("room", "").trim()   == =  l
            }))  ||  i
    }
if (i.id  ! ==   d.HSCore.Model.RoomTypeEnum.OtherRoom) {

    var s = r.find((function(e) {

        return e.id   == =  d.HSCore.Model.RoomTypeEnum.OtherRoom
    }));
s  &&  (s.label = "")
}
t._roomTypeChangeHandler("none"   == =  i.id ? void 0 : i.id, a, e);
var c = t._app.pluginManager.getPlugin(HSFPConstants.PluginType.RecommendModels);
c  &&  c.updateRecommend()
},
onchangeroomname: function(n, o) {

    t._roomTypeChangeHandler(n, o, e)
}
}
}
}
}, {

key: "onPopulateRightmenuCustomized",
value: function(e) {

    var t = e.data,
    n = this._app.is2DViewActive(),
    o = this._app.cmdManager.current;
    o  &&  o.type   == =  HSFPConstants.CommandType.CreateRectNGWalls ? this._getCreationRoomitems(t.customizedItems, t.defaultItems) : n  &&  this._isInCmdCreateOutdoorSpace()  &&  this._getOutdoorspaceItems(t.customizedItems, t.defaultItems);
    var a = this._app.selectionManager.selected();
    1   == =  a.length  &&  (o  &&  "hsw.cmd.layer.CmdDivideSpace"   == =  o.type  ||  n  &&  (a[0] instanceof d.HSCore.Model.Ceiling  ||  a[0] instanceof d.HSCore.Model.Floor)  &&  this._getRoomItems(t.customizedItems, a, t.mousePos))
}
}, {

key: "_getCreationRoomitems",
value: function(e, t) {

    e.length = 0;
    var n, o, a, i, r, l = [{

            id: "roomExitButton",
            type: PropertyBarControlTypeEnum.imageButton,
            label: ResourceManager.getString("room_contextmenu_exit"),
            src: "",
            disable: !0,
            onClick: function() {

                HSApp.App.getApp().cmdManager.cancel()
            }
    }],
s = this._app.cmdManager.current;
s  &&  s.type   == =  HSFPConstants.CommandType.CreateRectNGWalls  &&  (s.isPreview()  ||  (o = "roomExitButton", a = "disable", i = !0, (r = (n = l).findIndex((function(e) {

    return e.id   == =  o
})))  >=  0  &&  (n[r][a] = i))), e.push.apply(e, l), t.length = 0
}
}, {

key: "_isSameAsTargetCeiling",
value: function(e) {

    var t = e.getOuterLoopPolygon();
    if (!t) return !1;
    var n = e.getUniqueParent(),
    o = d.HSCore.Model.SlabFaceType.bottom;
    return !!Object.values(n.getFaces(o)).find((function(e) {

        if (e  &&  e instanceof d.HSCore.Model.Ceiling  &&  !e.isSplitCeiling) {

            var n = e.getOuterLoopPolygon();
            return n  &&  d.HSCore.Util.Math.isPolygonOnPolygon(t, n)  &&  d.HSCore.Util.Math.isPolygonOnPolygon(n, t)
        }
    return !1
}))
}
}, {

key: "_isPolygonsConnected",
value: function(e, t, n) {

    if (!e  ||  e.length < 3  ||  !t  ||  t.length < 3) return !1;
    var o = e.slice(0);
    o.push(o[0]);
    var a, i = !1,
    r = g(o);
    try {

        for (r.s(); !(a = r.n()).done;) {

            var l = a.value,
            s = d.HSCore.Util.Math.isPointOnPolygon(l, t, n);
            if (i  &&  s) return !0;
            i = s
        }
} catch (e) {

r.e(e)
} finally {

r.f()
}
return !1
}
}, {

key: "_getNeighbouringCeilings",
value: function(e, t) {

    var n, o = t.getUniqueParent(),
    a = d.HSCore.Util.Ceiling.getSplitCeilings(t, o),
    i = [],
    r = d.HSCore.Util.Ceiling.getFaceInnerPath(e),
    l = g(a);
    try {

        for (l.s(); !(n = l.n()).done;) {

            var s = n.value;
            if (s.id  ! ==   e.id) {

                var c = d.HSCore.Util.Ceiling.getFaceInnerPath(s);
                (this._isPolygonsConnected(r, c)  ||  this._isPolygonsConnected(c, r))  &&  i.push(s)
            }
    }
} catch (e) {

l.e(e)
} finally {

l.f()
}
return i
}
}, {

key: "_updatePlaneCeilingHeight",
value: function(e, t) {

    var n = [];
    e.forEach((function(e) {

        n.push.apply(n, (0, a.default)(HSApp.Util.Face.getRoomContents(e)))
    }));
for (var o = Number.MAX_VALUE, i = !1, r = 0, l = n; r < l.length; r++) {

    var s = l[r];
    s.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  s.metadata.parameters  &&  s.metadata.parameters.ceilingHeight > 0  &&  (o = Math.min(s.metadata.parameters.ceilingHeight, o), i = !0)
}
i  &&  (t.ceilingHeight = o)
}
}, {

key: "_createCeiling",
value: function(e, t, n) {

    var o = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel),
    a = o.getParametricCeilingPresets().getPreset(e),
    i = t;
    if (o  &&  (i = o.getTargetFace()), e   == =  d.HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.PlaneCeiling) {

        var r = this._getNeighbouringCeilings(t, i);
        this._updatePlaneCeilingHeight(r, a)
    }
var l = new d.HSCore.Util.CustomizedModel.ParametricCustomizedCeilingLoopBuilder(t, n).generateOutlinePolygon(),
s = new d.HSCore.Util.ParametricCeilingHelper.ParametricCeiling(l, a).createMold(),
c = HSApp.App.getApp().cmdManager;
c.cancel();
var u = d.HSCore.Util.Layer.getLayerHeight(t);
s.position.z = u - a.ceilingHeight, s.modelingData.ZLength = a.ceilingHeight;
var p = c.createCommand(HSFPConstants.CommandType.CreateParametricCeiling, [s, a, i]);
return c.execute(p)
}
}, {

key: "_getRoomItems",
value: function(e, t, n) {

    var o = this,
    a = this._app.viewMode2D,
    i = this._app.isUnderDefaultEnvironment()  &&  this._app.viewMode2D   == =  HSApp.View.ViewModeEnum.Plane,
    r = this._app.selectionManager.selected(),
    l = this._app;
    if (r.length > 0) {

        var s = r[0];
        if (a  ! ==   HSApp.View.ViewModeEnum.RCP) {

            if (0   == =  l.appSettings.svgColorModel) return void this.add2DColorModeItems(e, s);
            var c = this._RightMentMinBarItems(r);
            e.push(c)
        }!HSApp.Util.Face.isOutdoorSpace(s)  &&  HSApp.App.getApp().isMainViewActive() ? (e.push({

        id: "splitFloorBtn",
        type: PropertyBarControlTypeEnum.imageButton,
        label: ResourceManager.getString("floor_contextmenu_dividespace"),
        src: "dividespace",
        order: 5,
        disable: !i,
        onClick: function() {

            var e = "hsw.cmd.layer.CmdDivideSpace",
            t = l.cmdManager;
            t.current  &&  t.current.type   == =  e  &&  t.cancel();
            var n = t.createCommand(e, [l, s]);
            t.execute(n)
        }
}), (HSApp.Util.Face.canDeleteFloor(s)  ||  s instanceof d.HSCore.Model.Ceiling)  &&  e.push({

id: "deleteFloorBtn",
type: PropertyBarControlTypeEnum.imageButton,
label: ResourceManager.getString("floor_contextmenu_deletespace"),
src: "deletespace",
order: 5,
disable: !i,
onClick: function() {

    l.pluginManager.getPlugin(HSFPConstants.PluginType.UserInput).actions.deleteSelectedItems()
}
})) : HSApp.Util.Face.isOutdoorSpace(s)  &&  e.push({

id: "deleteOutdoorSpaceBtn",
type: PropertyBarControlTypeEnum.imageButton,
label: ResourceManager.getString("floor_contextmenu_deletespace"),
src: "deletespace",
order: 5,
disable: !i,
onClick: function() {

    l.pluginManager.getPlugin(HSFPConstants.PluginType.UserInput).actions.deleteSelectedItems()
}
}, {

id: "editOutdoorSpaceBtn",
type: PropertyBarControlTypeEnum.imageButton,
label: ResourceManager.getString("floor_contextmenu_editspace"),
src: "bianji",
order: "3",
disable: !i,
onClick: function() {

    o._onEditLayerSlabsProfile()
}
})
}
}
}, {

key: "enableAutoRecommend",
value: function(e) {

    return e instanceof d.HSCore.Model.Floor  &&  c.templateRoomTypes.includes(e.roomType)
}
}, {

key: "_importStylerTemplateForSingleRoom",
value: function(e, t, n) {

    var o = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Autostyler);
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.AutoStyler, "help_design_event", n);
    var a = [e.roomType];
    c.mergeBedroomRoomTypes.includes(a[0]) ? a = c.mergeBedroomRoomTypes : c.mergeBathroomTypes.includes(a[0])  &&  (a = c.mergeBathroomTypes), o.importStylerTemplateForSingleRoom(e, a, t)
}
}, {

key: "add2DColorModeItems",
value: function(e, t) {

    if ("fp"  ! ==   HSApp.Config.TENANT  &&  this.enableAutoRecommend(t)) {

        var n = this,
        o = [{

                code: "modern",
                label: ResourceManager.getString("plugin_auto_styler_design_type_modern")
            }, {

            code: "Nordic",
            label: ResourceManager.getString("plugin_auto_styler_design_type_nordic")
        }, {

        code: "chinese",
        label: ResourceManager.getString("plugin_auto_styler_design_type_chinese")
    }, {

    code: "random",
    label: ResourceManager.getString("plugin_auto_styler_design_type_random")
}],
a = [{

        label: ResourceManager.getString("content_contextmenu_auto_recommend"),
        id: "recommend",
        src: "bangwosheji",
        order: 0,
        children: [{

                id: "styleSettingBtn",
                label: ResourceManager.getString("content_contextmenu_auto_recommend_style_setting"),
                type: "",
                childrenItem: {

                    id: "selectedBtn",
                    label: ResourceManager.getString("content_contextmenu_style_setting_select"),
                    childrenType: u.default,
                    props: {

                        data: o,
                        onSubmit: function(e) {

                            var o = {

                                sRoomStyle: e.code,
                                sRoomType: t.roomType,
                                nIndex: 0
                            },
                        a = "random"   == =  e.code ? "" : e.code;
                        n._importStylerTemplateForSingleRoom(t, a, o)
                    },
                defaultValue: o[o.length - 1]
            }
    }
}],
onClick: function() {

    var e = {

        sRoomStyle: "random",
        sRoomType: t.roomType,
        nIndex: 0
    };
n._importStylerTemplateForSingleRoom(t, "", e)
}
}];
e.push.apply(e, a)
}
var i = [{

        id: "replacematerial",
        type: PropertyBarControlTypeEnum.imageButton,
        order: -99,
        src: "replace_material",
        label: ResourceManager.getString("mixpaint_change_floor_material"),
        onClick: function() {

            var e = HSApp.App.getApp(),
            t = e.activeEnvironmentId,
            n = HSApp.Util.EventTrack.instance(),
            o = e.is3DViewActive() ? "3D" : "2D";
            n.track(HSApp.Util.EventGroupEnum.Rightmenu, "mixpaint_replace_material_event", {

                IF_env: t,
                viewType: o
            }), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.handleWallPaper()
    }
}, {

id: "newFaceGroupButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 2,
src: "facegroup",
label: ResourceManager.getString("mixpaint_multiple_face_connect"),
onClick: function(e) {

    var t = HSApp.App.getApp(),
    n = t.cmdManager,
    o = t.selectionManager.selected(),
    a = n.createCommand(HSFPConstants.CommandType.MixPaint.CmdSelectFacesToConnect, [o, e]);
    n.execute(a)
}
}, {

id: "duplicateMaterial",
label: "".concat(ResourceManager.getString("toolBar_edit_copy")).concat(ResourceManager.getString("plugin_style_material_replace_label_material")),
order: 4,
src: "duplicate",
type: PropertyBarControlTypeEnum.imageButton,
onClick: function() {

    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UserInput).duplicateMaterialAndDraw()
}
}, {

id: "walldecorationAdvanced",
type: PropertyBarControlTypeEnum.imageButton,
order: 8,
src: "wall_decoration_advanced",
label: ResourceManager.getString("plugin_walldecoration_advanced"),
onClick: function(e) {

    var t = HSApp.Util.EventTrack.instance(),
    n = HSApp.App.getApp(),
    o = n.activeEnvironmentId,
    a = n.is3DViewActive() ? "3D" : "2D";
    t.track(HSApp.Util.EventGroupEnum.Rightmenu, "plugin_walldecoration_advanced_event", {

        entrance: "leftmenu",
        IF_env: o,
        viewType: a
    }), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.enterMixpaintEnv(), e.stopPropagation()
}
}];
if (t instanceof d.HSCore.Model.Floor  &&  t.getUniqueParent()  ! ==   this._app.floorplan.scene.outdoorLayer  &&  i.push({

    id: "duplicateFloorplan",
    label: ResourceManager.getString("toolBar_edit_copy_rooms"),
    order: 5,
    src: "hs_mian_fuzhihuxingtu",
    type: PropertyBarControlTypeEnum.imageButton,
    onClick: function() {

        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Leftmenu, "rooms_copy_event");
        var e = HSApp.App.getApp().selectionManager.selected().filter((function(e) {

            return e instanceof d.HSCore.Model.Floor
        })),
    t = HSApp.App.getApp().cmdManager.createCommand(HSFPConstants.CommandType.CopyPasteRooms, [e]);
    HSApp.App.getApp().cmdManager.execute(t)
}
}), t instanceof d.HSCore.Model.Floor) {

var r = t  &&  t.getUniqueParent();
r instanceof d.HSCore.Model.Layer  &&  r  ! ==   r.doc.scene.outdoorLayer  &&  new d.HSCore.Model.Geom.SplitHelper(r).canDelete(t) ? i.push({

    type: PropertyBarControlTypeEnum.imageButton,
    label: ResourceManager.getString("floor_contextmenu_space"),
    src: "region",
    order: 165,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    onClick: function() {

        return !1
    },
children: this.filpSubmenuItems(t),
childrenType: ""
}) : i.push(this._getDivideSpaceBtn(t, 165))
}
e.push.apply(e, i)
}
}, {

key: "_getDivideSpaceBtn",
value: function(e, t) {

    var n = this;
    return {

        id: "splitFloorBtn",
        type: PropertyBarControlTypeEnum.imageButton,
        label: ResourceManager.getString("floor_contextmenu_dividespace"),
        src: "dividespace",
        order: t,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        onClick: function() {

            var t = "hsw.cmd.layer.CmdDivideSpace",
            o = n._app.cmdManager;
            o.current  &&  o.current.type   == =  t  &&  o.cancel();
            var a = e.worldRawPath2d,
            i = e.getUniqueParent();
            if ((0, p.isRoomDataValid)(e.getUniqueParent(), (function() {

                var e;
                if (i.forEachFloor((function(t) {

                    e  ||  d.HSCore.Geometry.TgUtil.isPathPathOverlap(t.worldRawPath2d, a)  &&  (e = t)
                })), e) {

                HSApp.App.getApp().switchPrimaryViewMode(HSApp.View.ViewModeEnum.Plane);
                var r = o.createCommand(t, [n._app, e]);
                o.execute(r)
            }
    }))) {

    HSApp.App.getApp().switchPrimaryViewMode(HSApp.View.ViewModeEnum.Plane);
    var r = o.createCommand(t, [n._app, e]);
    o.execute(r)
}
}
}
}
}, {

key: "filpSubmenuItems",
value: function(e) {

    var t = this,
    n = [this._getDivideSpaceBtn(e)];
    return n.push({

        id: "deleteFloorBtn",
        type: PropertyBarControlTypeEnum.imageButton,
        label: ResourceManager.getString("floor_contextmenu_deletespace"),
        src: "deletespace",
        onClick: function() {

            (0, p.isRoomDataValid)(e.getUniqueParent())  &&  (HSApp.App.getApp().switchPrimaryViewMode(HSApp.View.ViewModeEnum.Plane), t._app.pluginManager.getPlugin(HSFPConstants.PluginType.UserInput).actions.deleteSelectedItems())
        }
}), n
}
}, {

key: "_isInCmdCreateOutdoorSpace",
value: function() {

    return !(!this._app.cmdManager  ||  !this._app.cmdManager.current  ||  this._app.cmdManager.current.type  ! ==   HSFPConstants.CommandType.CreateOutdoorSpace)
}
}, {

key: "_getCurrentCmdGizmo",
value: function() {

    var e = this._app.cmdManager.current,
    t = this._app.activeView.gizmoManager;
    if (e.type   == =  HSFPConstants.CommandType.CreateOutdoorSpace) return t._items.find((function(e) {

        return e.cmd  &&  e.cmd.type   == =  HSFPConstants.CommandType.CreateOutdoorSpace
    }))
}
}, {

key: "_getOutdoorspaceItems",
value: function(e, t) {

    e.length = 0;
    var n, o, a, i, r, l = [{

            id: "outdoorspaceExitButton",
            type: PropertyBarControlTypeEnum.imageButton,
            label: ResourceManager.getString("outdoorspace_contextmenu_exit"),
            src: "",
            disable: !0,
            onClick: function() {

                HSApp.App.getApp().cmdManager.cancel()
            }
    }];
if (this._isInCmdCreateOutdoorSpace()) {

    var s = this._getCurrentCmdGizmo();
    s  &&  !s.isPreview  &&  (o = "outdoorspaceExitButton", a = "disable", i = !0, (r = (n = l).findIndex((function(e) {

        return e.id   == =  o
    })))  >=  0  &&  (n[r][a] = i))
}
e.push.apply(e, l), t.length = 0
}
}, {

key: "_initStatusBarItemsForSVGView",
value: function(e) {

    var t = this,
    n = this.getRoomTypes(),
    o = HSApp.Util.Entity.getEntitiesProperty(e, "roomType", "");
    o = void 0   == =  o ? "none" : o;
    var a = HSApp.Util.Entity.getEntitiesProperty(e, "roomTypeDisplayName", "");
    a = ""   == =  a ? HSApp.Util.Room.getRoomTypeDisplayNameByRoomType(o) : a;
    var i = [],
    r = HSApp.Util.Entity.getEntitiesProperty(e, getRoomArea),
    l = n.find((function(e) {

        return e.id   == =  o
    })) ? o : d.HSCore.Model.RoomTypeEnum.none;
return [{

        id: "roomTypeImg",
        type: PropertyBarControlTypeEnum.image,
        data: {

            src: "plugin/contextualtools/res/icons/context_menu_roomtype.svg",
            tooltip: ResourceManager.getString("content_contextmenu_roomtype")
        }
}, {

id: "roomTypeDropdown",
type: PropertyBarControlTypeEnum.dropDownListEx,
data: {

    options: n,
    defaultKey: l,
    onchange: function(e) {

        var o = n.find((function(t) {

            return t.id   == =  e
        }));
    if (e   == =  d.HSCore.Model.RoomTypeEnum.OtherRoom) {

        if (!o.label) return;
        var a = o.label.toLowerCase().trim();
        o = n.find((function(e) {

            return e.id.toLowerCase()   == =  a  ||  e.label.toLowerCase()   == =  a  ||  e.label.toLowerCase().replace("room", "").trim()   == =  a
        }))  ||  o
}
if (o.id  ! ==   d.HSCore.Model.RoomTypeEnum.OtherRoom) {

    var r = i.find((function(e) {

        return e.id   == =  d.HSCore.Model.RoomTypeEnum.OtherRoom
    }));
r  &&  (r.label = "")
}
t._roomTypeChangeHandler("none"   == =  o.id ? void 0 : o.id, o.label)
}
}
}, {

id: "removeRoomCeiling",
type: PropertyBarControlTypeEnum.toggleBtn,
data: {

    label: ResourceManager.getString("content_contextmenu_ceiling"),
    onLabel: ResourceManager.getString("toolbar_toggleCeiling_yes"),
    offLabel: ResourceManager.getString("toolbar_toggleCeiling_no"),
    onValueChange: this._onRoomCeilStatusChangeHandler.bind(this),
    value: e[0].isFlagOff(d.HSCore.Model.RoomFlagEnum.ceilingOff)
}
}, {

type: PropertyBarControlTypeEnum.divider
}, {

id: "roomAreaInput",
type: PropertyBarControlTypeEnum.areaInput,
data: {

    label: ResourceManager.getString("room_area_label"),
    name: "roomAreaInput",
    value: r,
    options: {

        showTunningButtons: !1,
        rules: {

            positiveOnly: !0
        },
    readOnly: !0,
    includeUnit: !0
}
}
}, {

id: "deleteRoomBtn",
type: PropertyBarControlTypeEnum.imageButton,
data: {

    src: "plugin/contextualtools/res/icons/seperatedIcons/delete.svg",
    tooltip: ResourceManager.getString("room_contextmenu_delete_title"),
    onclick: function() {

        t._deleteBtnClkHandler()
    }
}
}, {

type: PropertyBarControlTypeEnum.divider
}]
}
}, {

key: "_initPropertyBarItemsForSVGView",
value: function(e) {

    return HSApp.Util.Face.isOutdoorSpace(e[0]) ? this._initPropertyBarItemsForOutdoorSVGView(e) : this._initPropertyBarItemsForRoomSVGView(e)
}
}, {

key: "_initPropertyBarV2ItemsForSVGView",
value: function(e, t) {

    e.push({

        type: HSFPConstants.PropertyBarType.PropertyBar
    }), e.xInsertCollection(0, [{

        id: "parameter-setting-first-level",
        label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
        type: HSFPConstants.PropertyBarType.FirstLevelNode,
        items: [],
        order: 10,
        className: "parameter-setting-first-level"
    }]);
var n = HSApp.Util.Face.isOutdoorSpace(t[0]);
this._initPropertyBarV2ItemsForRoomSVGView(e, t), n  &&  this._initPropertyBarV2ItemsForOutdoorSVGView(e, t)
}
}, {

key: "_initPropertyBarV2ItemsForRoomSVGView",
value: function(e, t) {

    var n = this;
    if (0  ! ==   t.length) {

        t = t.slice(0, 1);
        var o = HSApp.Util.Face.isOutdoorSpace(t[0]),
        a = h(o),
        i = HSApp.Util.Entity.getEntitiesProperty(t, "roomType", "");
        i = void 0   == =  i ? "none" : i;
        var r = HSApp.Util.Entity.getEntitiesProperty(t, "roomTypeDisplayName", "");
        r = ""   == =  r ? HSApp.Util.Room.getRoomTypeDisplayNameByRoomType(i) : r;
        var l = [],
        s = (HSApp.Util.Entity.getEntitiesProperty(t, d.HSCore.Util.Room.getArea), a.find((function(e) {

            return e.id   == =  i
        })) ? i : d.HSCore.Model.RoomTypeEnum.none),
    c = o ? "plugin_right_propertybar_outdoorspace_type" : "plugin_propertybar_room_setting",
    u = o ? "plugin_right_propertybar_outdoorspace_name" : "plugin_right_propertybar_room_name",
    p = {

        id: "room-base-property",
        parentId: "parameter-setting-first-level",
        label: ResourceManager.getString("plugin_propertybar_base_property"),
        type: HSFPConstants.PropertyBarType.SecondLevelNode,
        items: [],
        order: 10
    };
e.push(p);
var g = {

    id: "room-type",
    parentId: "room-base-property",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    order: 10,
    label: ResourceManager.getString(c),
    items: [{

            id: "roomTypeDropdown",
            type: HSFPConstants.PropertyBarType.Dropdownroomtypelist,
            order: 100,
            data: {

                options: a,
                title: ResourceManager.getString("plugin_propertybar_room_type"),
                roomNameTitle: ResourceManager.getString("plugin_propertybar_room_name"),
                defaultKey: s,
                defaultRoomName: r,
                defaultHolder: ResourceManager.getString(u),
                className: "roomTypeDropdown",
                isSpread: !1,
                source: "propertybar",
                onchange: function(e, t) {

                    var o = a.find((function(t) {

                        return t.id   == =  e
                    }));
                if (e   == =  d.HSCore.Model.RoomTypeEnum.OtherRoom) {

                    if (!o.label) return;
                    var i = o.label.toLowerCase().trim();
                    o = a.find((function(e) {

                        return e.id.toLowerCase()   == =  i  ||  e.label.toLowerCase()   == =  i  ||  e.label.toLowerCase().replace("room", "").trim()   == =  i
                    }))  ||  o
            }
        if (o.id  ! ==   d.HSCore.Model.RoomTypeEnum.OtherRoom) {

            var r = l.find((function(e) {

                return e.id   == =  d.HSCore.Model.RoomTypeEnum.OtherRoom
            }));
        r  &&  (r.label = "")
    }
n._roomTypeChangeHandler("none"   == =  o.id ? void 0 : o.id, t, n._entities);
var s = n._app.pluginManager.getPlugin(HSFPConstants.PluginType.RecommendModels);
s  &&  s.updateRecommend()
},
onchangeroomname: function(e, t) {

    n._roomTypeChangeHandler(e, t, n._entities)
}
}
}]
};
e.push(g);
var m = d.HSCore.Util.Floor.getFloorCeiling(t[0]);
if (m  &&  function(e) {

    if (!e) return !1;
    var t = e.getUniqueParent();
    return !!t  &&  d.HSCore.Util.Layer.isTopLayer(t)
}(t[0])) {

var f = {

    id: "ceiling-switch",
    parentId: "room-base-property",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    order: 20,
    label: ResourceManager.getString("toggle_ceiling"),
    items: [{

            id: "toggle_ceiling",
            type: HSFPConstants.PropertyBarType.Switch,
            order: 10,
            disable: !1,
            data: {

                className: "toggle-ceiling",
                label: ResourceManager.getString("plugin_switch_lockceiling"),
                checked: m.isFlagOff(d.HSCore.Model.EntityFlagEnum.hidden),
                onChange: this._onRoomCeilStatusChangeHandler.bind(this)
            }
    }]
};
e.push(f)
} else if (!HSApp.Util.Face.isOutdoorFloor(t[0])) {

var v = {

    id: "ceiling-tips",
    parentId: "room-base-property",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    order: 20,
    label: React.createElement("div", {

        className: "ceiling-tips"
    }, ResourceManager.getString("toggle_ceiling_tips"))
};
e.push(v)
}
var y, b = {

    id: "editSlab-imageTextButton",
    parentId: "slab-setting",
    type: HSFPConstants.PropertyBarType.Button,
    order: 30,
    data: {

        className: "edit-slab btn-enter-env",
        label: ResourceManager.getString("setting_edit_slab"),
        type: "icon",
        labelPosition: "left",
        icon: "hs_xiao_danjiantou_you",
        onClick: function() {

            n.onEditLayerSlabsProfile()
        }
}
},
_ = "parameter-setting-first-level",
S = "outdoorspace_slab_thickness";
if (!(y = t[0])  ||  y.getUniqueParent()  ! ==   HSApp.App.getApp().floorplan.scene.outdoorLayer) {

    var w = {

        id: "slab-setting",
        parentId: "parameter-setting-first-level",
        label: ResourceManager.getString("setting_nav_slab"),
        type: HSFPConstants.PropertyBarType.SecondLevelNode,
        items: [],
        order: 20
    };
_ = "slab-setting", S = "setting_slab_thickness", e.push(w), e.push(b)
}
var C = this._entities[0],
k = C.parent instanceof d.HSCore.Model.Layer ? C.parent : this._app.floorplan.scene.activeLayer,
x = k   == =  this._app.floorplan.scene.outdoorLayer,
P = {

    id: "slabSize",
    parentId: _,
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    order: 10,
    label: ResourceManager.getString("catalog_product_item_size"),
    items: [{

            id: "setSlabThickness",
            type: HSFPConstants.PropertyBarType.LengthInput,
            order: 10,
            data: {

                label: "".concat(ResourceManager.getString(S)),
                className: "slab-thickness-input-control",
                value: k.slabThickness,
                options: {

                    displayDigits: this._app.floorplan.displayLengthPrecisionDigits,
                    rules: {

                        range: {

                            min: HSConstants.Constants.MIN_WALL_THICKNESS,
                            max: HSConstants.Constants.MAX_WALL_THICKNESS
                        },
                    positiveOnly: !0
                },
            includeUnit: !0,
            readOnly: !1
        },
    onValueChange: function(e) {

        var t, n, o, a, i, r, l, s = e.detail.value;
        r = s, l = k.slabThickness, ("number"  ==  typeof r  &&  "number"  ==  typeof l ? d.HSCore.Util.Math.nearlyEquals(r, l) : r   == =  l)  ||  (t = k, n = s, o = HSApp.App.getApp(), a = o.cmdManager, i = a.createCommand(HSFPConstants.CommandType.ChangeLayerThickness, [o, t, n]), a.execute(i), a.complete(), x  &&  d.HSCore.Util.Slab.buildOutDoorSlabAndFaces([], [], !0))
    }
}
}]
};
e.push(P)
}
}
}, {

key: "onEditLayerSlabsProfile",
value: function() {

    var e = this,
    t = this._app.floorplan.scene.activeLayer;
    if (Object.values(t.floorSlabs).length < 1) LiveHint.show(ResourceManager.getString("ngwall_defineroomfirst"), 3e3, void 0, {

        canclose: !0
    });
else {

    var n = function() {

        e._app.switchTo2DView(), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.MultiLayer, "edit_floor_event"), e._app.pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit).enterSlabEdit()
    };
(0, p.isRoomDataValid)(t, n)  &&  n()
}
}
}, {

key: "_initPropertyBarV2ItemsForOutdoorSVGView",
value: function(e, t) {

    var n = t[0],
    o = HSApp.Util.Face.getSlab(n),
    a = {

        showTunningButtons: !1,
        rules: {

            range: {

                min: HSConstants.Constants.MIN_SLAB_THICKNESS,
                max: HSConstants.Constants.MAX_SLAB_THICKNESS
            },
        positiveOnly: !0,
        includeUnit: !0
    },
readOnly: !1
},
i = {

    id: "slabSize",
    parentId: "room-base-property",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    order: 30,
    label: ResourceManager.getString("catalog_product_item_size"),
    items: [{

            id: "widthInput",
            type: HSFPConstants.PropertyBarType.LengthInput,
            order: 10,
            data: {

                label: ResourceManager.getString("outdoorspace_slab_thickness"),
                className: "outdoorspace-slab-thickness",
                name: "outdoorspaceSlabThickness",
                options: a,
                value: o.thickness,
                labelPosition: "left",
                onValueChange: function(e) {

                    var t = e.detail.value,
                    n = HSApp.App.getApp(),
                    a = n.cmdManager,
                    i = a.createCommand("hsw.cmd.layer.CmdChangeSlabThickness", [n, o, t]);
                    a.execute(i), a.complete()
                }
        }
}]
};
e.push(i)
}
}, {

key: "_initPropertyBarItemsForOutdoorSVGView",
value: function(e) {

    var t = this._initPropertyBarItemsForRoomSVGView(e),
    n = e[0],
    o = HSApp.Util.Face.getSlab(n),
    a = {

        showTunningButtons: !1,
        rules: {

            range: {

                min: HSConstants.Constants.MIN_SLAB_THICKNESS,
                max: HSConstants.Constants.MAX_SLAB_THICKNESS
            },
        positiveOnly: !0,
        includeUnit: !0
    },
readOnly: !1
},
i = [{

        id: "widthInput",
        type: PropertyBarControlTypeEnum.lengthInput,
        order: 300,
        data: {

            label: ResourceManager.getString("outdoorspace_slab_thickness"),
            className: "outdoorspace-slab-thickness",
            name: "outdoorspaceSlabThickness",
            options: a,
            value: o.thickness,
            labelPosition: "left",
            onValueChange: function(e) {

                var t = e.detail.value,
                n = HSApp.App.getApp(),
                a = n.cmdManager,
                i = a.createCommand("hsw.cmd.layer.CmdChangeSlabThickness", [n, o, t]);
                a.execute(i), a.complete()
            }
    }
}, {

type: PropertyBarControlTypeEnum.divider,
order: 305
}, {

type: PropertyBarControlTypeEnum.divider,
order: 320,
data: {

    className: "roomproperty_secondRowhdivider"
}
}];
return t.concat(i)
}
}, {

key: "_onEditLayerSlabsProfile",
value: function() {

    var e = HSApp.App.getApp();
    e.switchTo2DView();
    var t, n = void 0,
    o = g(e.selectionManager.selected());
    try {

        for (o.s(); !(t = o.n()).done;) {

            var a = t.value;
            if (a.instanceOf(HSConstants.ModelClass.NgFloor)) {

                var i = a.getUniqueParent();
                if (i.instanceOf(HSConstants.ModelClass.Slab)  &&  (n = i.getBaseLayer()).instanceOf(HSConstants.ModelClass.Layer)) break
            }
    }
} catch (e) {

o.e(e)
} finally {

o.f()
}
e.pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit).enterSlabEdit(n)
}
}, {

key: "_initPropertyBarItemsForRoomSVGView",
value: function(e) {

    var t = this;
    if (0  ! ==   e.length) {

        e = e.slice(0, 1);
        var n = HSApp.Util.Face.isOutdoorSpace(e[0]),
        o = h(n),
        a = HSApp.Util.Entity.getEntitiesProperty(e, "roomType", "");
        a = void 0   == =  a ? "none" : a;
        var i = HSApp.Util.Entity.getEntitiesProperty(e, "roomTypeDisplayName", "");
        i = ""   == =  i ? HSApp.Util.Room.getRoomTypeDisplayNameByRoomType(a) : i;
        var r = [],
        l = HSApp.Util.Entity.getEntitiesProperty(e, d.HSCore.Util.Room.getArea),
        s = o.find((function(e) {

            return e.id   == =  a
        })) ? a : d.HSCore.Model.RoomTypeEnum.none,
    c = n ? "plugin_right_propertybar_outdoorspace_type" : "plugin_right_propertybar_room_type",
    u = n ? "plugin_right_propertybar_outdoorspace_name" : "plugin_right_propertybar_room_name",
    p = [{

            id: "roomTypeDropdown",
            type: PropertyBarControlTypeEnum.dropDownRoomTypeList,
            order: 100,
            data: {

                options: o,
                title: ResourceManager.getString(c),
                defaultKey: s,
                defaultRoomName: i,
                defaultHolder: ResourceManager.getString(u),
                className: "roomTypeDropdown",
                isSpread: !1,
                source: "propertybar",
                onchange: function(e, n) {

                    var a = o.find((function(t) {

                        return t.id   == =  e
                    }));
                if (e   == =  d.HSCore.Model.RoomTypeEnum.OtherRoom) {

                    if (!a.label) return;
                    var i = a.label.toLowerCase().trim();
                    a = o.find((function(e) {

                        return e.id.toLowerCase()   == =  i  ||  e.label.toLowerCase()   == =  i  ||  e.label.toLowerCase().replace("room", "").trim()   == =  i
                    }))  ||  a
            }
        if (a.id  ! ==   d.HSCore.Model.RoomTypeEnum.OtherRoom) {

            var l = r.find((function(e) {

                return e.id   == =  d.HSCore.Model.RoomTypeEnum.OtherRoom
            }));
        l  &&  (l.label = "")
    }
t._roomTypeChangeHandler("none"   == =  a.id ? void 0 : a.id, n, t._entities);
var s = t._app.pluginManager.getPlugin(HSFPConstants.PluginType.RecommendModels);
s  &&  s.updateRecommend()
},
onchangeroomname: function(e, n) {

    t._roomTypeChangeHandler(e, n, t._entities)
}
}
}],
g = d.HSCore.Util.Floor.getFloorCeiling(e[0]),
m = g  &&  function(e) {

    if (!e) return !1;
    var t = e.getUniqueParent();
    return !!t  &&  d.HSCore.Util.Layer.isTopLayer(t)
}(e[0]) ? [{

    type: PropertyBarControlTypeEnum.divider,
    order: 150,
    data: {

        className: "toggle-ceiling-divider"
    }
}, {

id: "toggle_ceiling",
type: PropertyBarControlTypeEnum.toggleButton,
order: 160,
disable: !1,
data: {

    className: "toggle-ceiling",
    label: ResourceManager.getString("toggle_ceiling"),
    checkedChildren: ResourceManager.getString("toolbar_toggleCeiling_yes"),
    unCheckedChildren: ResourceManager.getString("toolbar_toggleCeiling_no"),
    value: g.isFlagOff(d.HSCore.Model.EntityFlagEnum.hidden),
    onValueChange: this._onRoomCeilStatusChangeHandler.bind(this)
}
}] : [],
f = [{

        id: "roomAreaInput",
        type: PropertyBarControlTypeEnum.areaInput,
        order: 120,
        data: {

            label: ResourceManager.getString("room_area_label"),
            name: "roomAreaInput",
            value: l,
            options: {

                showTunningButtons: !1,
                rules: {

                    positiveOnly: !0
                },
            readOnly: !0,
            includeUnit: !0
        }
}
}],
v = [];
return 1   == =  this._app.appSettings.svgColorModel  &&  (v = v.concat(f)), this._app.activeEnvironmentId   == =  this._app.defaultEnvironmentId  &&  this._app.primaryViewMode   == =  HSApp.View.ViewModeEnum.Plane  &&  (g  &&  (v = v.concat(m)), v = v.concat(p)), v
}
}
}, {

key: "_onRoomCeilStatusChangeHandler",
value: function(e) {

    var t = this._app.cmdManager,
    n = HSApp.App.getApp().selectionManager.selected()[0],
    o = n instanceof d.HSCore.Model.Ceiling ? n : d.HSCore.Util.Floor.getFloorCeiling(n);
    t.cancel();
    var a = t.createCommand(HSFPConstants.CommandType.ToggleCeilingVisibility, [o, e]);
    t.execute(a), t.complete()
}
}])
}()
}
