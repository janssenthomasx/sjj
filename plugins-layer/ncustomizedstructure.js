/**
 * Module: NCustomizedStructure
 * Original ID: 822618
 * Exports: NCustomizedStructure
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.wall = t.parametricOpening = t.opening = t.hole = t.NCustomizedStructure = void 0;
var a = i(n(797560)),
r = n(230269),
o = n(82652),
s = n(635589),
l = n(160760);

function u(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function c(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? u(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var d = {

    id: "replacematerial",
    type: PropertyBarControlTypeEnum.imageButton,
    order: 103,
    src: o.SvgMap.replaceMaterial,
    label: ResourceManager.getString("mixpaint_replace_material"),
    onClick: function() {

        var e = HSApp.App.getApp(),
        t = e.activeEnvironmentId,
        n = HSApp.Util.EventTrack.instance(),
        i = e.is3DViewActive() ? "3D" : "2D";
        n.track(HSApp.Util.EventGroupEnum.Rightmenu, "mixpaint_replace_material_event", {

            IF_env: t,
            viewType: i
        }),
    e.pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.handleWallPaper()
}
};
t.wall = {

    name: "wall",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof s.HSCore.Model.Wall
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = e.app,
    i = [(0, r.getDeleteItem)(e)];
    return t.length > 1  ||  i.push(c(c({
    }, (0, r.getHideItem)(e)), {
}, {

onClick: function() {

    var e = [];
    t.forEach((function(t) {

        HSApp.Util.Content.canHide(t) ? (HSApp.Util.Content.getHideWallEntitys(t).forEach((function(t) {

            return e.push(t)
        })), e.push(t)) : LiveHint.show(ResourceManager.getString("plugin_leftmenu_hide_wall"), 3e3, null, {

        status: LiveHint.statusEnum.warning,
        canclose: !0
    })
}));
var i = n.cmdManager,
a = i.createCommand(HSFPConstants.CommandType.DisplayContents, [e, !1]);
i.execute(a), i.complete(a)
}
})),
i
}
},
t.opening = {

    name: "opening",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof s.HSCore.Model.Opening
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = e.is3D,
    i = e.app,
    a = [(0, r.getDeleteItem)(e),
        (0, r.getLockItem)(e)];
    if (t.length > 1) return a;
    var l = t[0];
    if (a.push((0, r.getReplaceItem)(e), (0, r.getDuplicateItem)(e), c(c({
    }, r.flip), {
}, {

onClick: function() {

    var e = i.cmdManager,
    t = e.createCommand(HSFPConstants.CommandType.FlipOpening, [l]);
    e.execute(t)
}
}), (0, r.getFavoriteItem)(e)), a.push({

label: ResourceManager.getString("plugin_contentstyler_attibutes"),
id: "applystyle",
src: o.SvgMap.copy_attribute,
order: 141,
onClick: function() {

    var e = i.pluginManager.getPlugin(HSFPConstants.PluginType.ContentStyler);
    e  &&  e.startStyler(l)
}
}), n  &&  (a.push(d), l instanceof s.HSCore.Model.Door  &&  l.metadata.extension  &&  l.metadata.extension.objInfo  &&  l.metadata.extension.objInfo.axis)) {

var u = l.isOpened,
p = ResourceManager.getString("plugin_opendoor_open");
u  &&  (p = ResourceManager.getString("plugin_opendoor_close")),
a.push({

    label: p,
    id: "openDoor",
    src: u ? o.SvgMap.door_close : o.SvgMap.door_open,
    order: 106,
    hideAfterClick: !1,
    stateReducer: function(e) {

        var t = u ? ResourceManager.getString("plugin_opendoor_close") : ResourceManager.getString("plugin_opendoor_open"),
        n = u ? o.SvgMap.door_close : o.SvgMap.door_open;
        return c(c({
        }, e), {
    }, {

    label: t,
    src: n
})
},
onClick: function() {

    var e = i.pluginManager.getPlugin(HSFPConstants.PluginType.OpenDoor);
    e  &&  (u ? (e.onCloseDoor(l), u = !1) : (e.onOpenDoor(l), u = !0))
}
})
}
return a
}
},
t.hole = {

    name: "hole",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof s.HSCore.Model.Hole
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = e.is3D,
    i = [(0, r.getDeleteItem)(e),
        (0, r.getLockItem)(e)];
    return t.length > 1  ||  (i.push((0, r.getDuplicateItem)(e), (0, r.getReplaceItem)(e)), n  &&  i.push(d)),
    i
}
},
t.parametricOpening = {

    name: "parametricOpening",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof s.HSCore.Model.ParametricOpening
        }))
},
getItems: function(e) {

    var t,
    n = e.entities,
    i = e.is3D,
    a = e.app,
    o = [(0, r.getDuplicateItem)(e),
        (0, r.getLockItem)(e)];
    if (n.length > 1) return o;
    o.push(c(c({
    }, (0, r.getReplaceItem)(e)), {
}, {

onClick: function() {

    var t = e.entities,
    n = e.app,
    i = t[0],
    a = {
    };
i.metadata.isFromEnterprise  &&  Object.assign(a, {

    parentModelId: i.metadata.aliModelId,
    eId: i.eId,
    sceneType: "hardcover_params_backdrop_product",
    categoryIds: [i.metadata.categories[0]],
    customizedTabs: l.MenuBuilder.getInstance().getEnterpriseTabData(i)
});
var r = n.cmdManager;
if (!HSApp.PaintPluginHelper.Util.MixPaintUtil.disconnectFaceGroupWithPrompt([i], void 0, function() {

    var e = n.cmdMgr.createCommand(HSFPConstants.CommandType.SmartReplaceContent, [i, a]);
    n.cmdMgr.execute(e)
}.bind(undefined))) {

var o = r.createCommand(HSFPConstants.CommandType.SmartReplaceContent, [i, a]);
r.execute(o)
}
}
}), (0, r.getDeleteItem)(e), (0, r.getFavoriteItem)(e));
var u = n[0];
return n[0] instanceof s.HSCore.Model.ParametricDoor  &&  !s.HSCore.Util.Content.isParametricWindow(null   == =  (t = n[0])  ||  void 0   == =  t ? void 0 : t.metadata)  &&  o.push(c(c({
}, r.flip), {
}, {

onClick: function() {

    var e = a.cmdManager,
    t = e.createCommand(HSFPConstants.CommandType.FlipOpening, [u]);
    e.execute(t)
}
})),
i  &&  (o.push(d), n[0].getUniqueParent() instanceof s.HSCore.Model.ParametricOpening  &&  (o = [])),
o
}
},
t.NCustomizedStructure = {

    name: "NCustomizedStructure",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof s.HSCore.Model.NCustomizedBeam  ||  e instanceof s.HSCore.Model.NCustomizedStructure
        }))
},
getItems: function(e) {

    var t = e.is3D,
    n = e.app,
    i = e.entities,
    a = [(0, r.getLockItem)(e),
        (0, r.getDeleteItem)(e)];
    if ([HSFPConstants.Environment.NCustomizedCeilingModel, HSFPConstants.Environment.NCustomizedBackgroundWall, HSFPConstants.Environment.NCustomizedPlatform].includes(n.activeEnvironmentId)  ||  a.unshift(c(c({
    }, r.duplicate), {
}, {

onClick: function() {

    i.every((function(e) {

        return e instanceof s.HSCore.Model.NCustomizedBeam
    })) ? HSApp.App.getApp().switchPrimaryViewMode(HSApp.View.ViewModeEnum.RCP, {
}) : HSApp.App.getApp().switchPrimaryViewMode(HSApp.View.ViewModeEnum.Plane, {
});
var e = n.cmdManager,
t = e.createCommand(HSFPConstants.CommandType.Duplicate, [{
    }]);
e.execute(t)
}
})), t) {

if (i.some((function(e) {

    return e instanceof s.HSCore.Model.NCustomizedOutlet
}))) return a;
a.push(d)
}
return a
}
}
}
