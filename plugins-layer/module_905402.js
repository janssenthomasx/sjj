/**
 * Module: module_905402
 * Original ID: 905402
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.face = void 0;
var a = i(n(420799)),
r = n(230269),
o = n(82652),
s = n(635589);
t.face = {

    name: "face",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof s.HSCore.Model.Face
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = e.is3D,
    i = e.app,
    l = [];
    t.length > 1  &&  t.some((function(e) {

        return e instanceof s.HSCore.Model.Floor
    }))  &&  l.push.apply(l, (0, a.default)(function(e) {

    var t = e.entities,
    n = e.app,
    i = e.is3D,
    a = [],
    r = HSApp.Util.Face.isSameFaceGroup(t);
    return a.push({

        id: "newFaceGroupButton",
        type: PropertyBarControlTypeEnum.imageButton,
        order: -99,
        src: o.SvgMap.facegroup,
        disable: !r  ||  i,
        label: ResourceManager.getString("mixpaint_multiple_face_connect"),
        onClick: function(e) {

            var i = n.cmdManager,
            a = i.createCommand(HSFPConstants.CommandType.MixPaint.CmdSelectFacesToConnect, [t, e]);
            i.execute(a)
        }
}, {

id: "walldecorationAdvanced",
type: PropertyBarControlTypeEnum.imageButton,
order: 102,
src: o.SvgMap.wallDecorationAdvanced,
disable: !r  ||  i,
label: ResourceManager.getString("plugin_walldecoration_advanced"),
onClick: function(e) {

    var t = n.environmentManager.activeEnvironmentId,
    i = HSApp.Util.EventTrack.instance(),
    a = n.is3DViewActive() ? "3D" : "2D";
    i.track(HSApp.Util.EventGroupEnum.Rightmenu, "plugin_walldecoration_advanced_event", {

        entrance: "leftmenu",
        IF_env: t,
        viewType: a
    }), n.pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.enterMixpaintEnv(), e.stopPropagation()
}
}, {

id: "faceGroupButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 103,
src: o.SvgMap.facegroup,
disable: r  ||  i,
label: ResourceManager.getString("mixpaint_multiple_face_connect"),
onClick: function() {

    var e = n.cmdManager,
    i = e.createCommand(HSFPConstants.CommandType.MixPaint.CmdConnectFaces, [t.slice()]);
    e.execute(i), e.complete(i)
}
}, {

id: "faceunGroupButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 104,
src: o.SvgMap.facegroup,
disable: !r  ||  i,
label: ResourceManager.getString("mixpaint_multiple_face_disconnect"),
onClick: function() {

    var e = n.cmdManager,
    i = n.selectionManager,
    a = e.createCommand(HSFPConstants.CommandType.MixPaint.CmdDisConnectFaces, [t.slice()]);
    e.execute(a), e.complete(a), i.unselectAll()
}
}), a
}(e)));
var u = HSApp.Util.Face.getValidSelectedWallFace(),
c = HSApp.App.getApp().floorplan.active_camera;
if (n  &&  u  &&  c  &&  c.type  ! ==   s.HSCore.Model.CameraTypeEnum.OrthView) {

    var d = u.getMaster(),
    p = d  &&  d instanceof s.HSCore.Model.Wall  &&  !d.isArcWall(),
    f = d  &&  d instanceof s.HSCore.Model.NCustomizedSquareColumn  ||  d instanceof s.HSCore.Model.NCustomizedFlue  ||  d instanceof s.HSCore.Model.NCustomizedRiser;
    (p  ||  f)  &&  l.push({

        id: "elevation",
        type: PropertyBarControlTypeEnum.imageButton,
        order: 999,
        src: o.SvgMap.limian,
        disable: HSApp.Util.Face.isFaceGroup(u),
        label: ResourceManager.getString("contextmenu_viewmode_elevation"),
        onClick: function(e) {

            HSApp.App.getApp().switchPrimaryViewMode(HSApp.View.ViewModeEnum.Elevation, {
            })
    }
})
}
if (t.length > 1) return l;
if (t[0] instanceof s.HSCore.Model.Ceiling) {

    var h = t[0].getUniqueParent();
    h instanceof s.HSCore.Model.Layer  &&  !h.next  &&  l.push((0, r.getHideItem)(e))
}
if (!n  &&  t[0] instanceof s.HSCore.Model.Floor) {

    var g = i.pluginManager.getPlugin(HSFPConstants.PluginType.OutdoorDrawing);
    t[0].parent   == =  i.floorplan.scene.outdoorLayer  &&  g.couldDeleteOutdoorFace(t[0])  &&  l.push((0, r.getDeleteItem)(e))
}
var y = i.cmdManager.current;
if (n  ||  i.isUnderDefaultEnvironment()  &&  i.viewMode2D   == =  HSApp.View.ViewModeEnum.Plane  &&  0   == =  i.appSettings.svgColorModel  &&  (!y  ||  y  &&  "hsw.cmd.layer.CmdDivideSpace"  ! ==   y.type)  &&  !(t[0] instanceof s.HSCore.Model.Floor)) {

    var v = i.selectionManager.selected(!1)[0];
    v.extOption = "";
    var m,
    S = i.pluginManager.getPlugin(HSFPConstants.PluginType.MaterialBrush);
    if (S) {

        var C = S.suckMaterialFromMesh(v).materialData;
        C  &&  (m = C.seekId, C.categoryId)
    }
var _ = s.HSCore.Material.Manager.instance().getMetaData(m);
_  &&  !_.isUserProduct  &&  l.push((0, r.getFavoriteItem)({

    seekId: m
})),
l.push({

    id: "clearmaterial",
    type: PropertyBarControlTypeEnum.imageButton,
    label: ResourceManager.getString("mixpaint_clearshape_material"),
    src: o.SvgMap.clearmaterial,
    order: 165,
    onClick: function() {

        HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.clearMaterial()
    }
})
}
if (t[0] instanceof s.HSCore.Model.Floor) {

    var M = i.environmentManager.activeEnvironmentId,
    P = t[0].getUniqueParent();
    P instanceof s.HSCore.Model.Layer  &&  P   == =  P.doc.scene.outdoorLayer  &&  M   == =  HSFPConstants.Environment.Default  &&  l.push({

        id: "outdoorDrawing",
        type: PropertyBarControlTypeEnum.imageButton,
        label: ResourceManager.getString("category_draw_area"),
        src: "hs_mian_waibuquyu",
        order: -100,
        onClick: function() {

            HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Outdoor, "enter_draw_env_event", {

                src: "leftMenu"
            });
        var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.OutdoorDrawing);
        null  ==  e  ||  e.enterOutdoorDrawing()
    }
})
}
return l
}
}
}
