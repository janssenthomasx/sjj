/**
 * Module: module_660483
 * Original ID: 660483
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.molding = void 0;
var a = i(n(797560)),
r = n(635589),
o = n(230269),
s = n(82652),
l = n(903596);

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
t.molding = {

    name: "molding",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof r.HSCore.Model.Molding
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = t[0],
    i = HSApp.App.getApp(),
    a = i.cmdManager,
    u = [],
    d = n.parent,
    p = null  ==  d ? void 0 : d.getMaster();
    if (!r.HSCore.Util.Wall.isArcWall(p)  &&  (n instanceof r.HSCore.Model.Baseboard  ||  n instanceof r.HSCore.Model.Cornice)) {

        var f = (d.getMolding(n.type)  ||  []).filter((function(e) {

            return e.topoPathers.length > 0  &&  e.topoPathers[0].index   == =  n.topoPathers[0].index  &&  e.topoPathers[0].isAux   == =  n.topoPathers[0].isAux
        }));
    u.push({

        id: "splitMoldingButton",
        type: PropertyBarControlTypeEnum.imageButton,
        label: ResourceManager.getString("plugin_leftmenu_molding_cut"),
        src: s.SvgMap.splitMolding,
        order: 101,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        onClick: function() {

            i.is3DViewActive()  ||  i.switchPrimaryViewMode(HSApp.View.ViewModeEnum.OrbitView, {
            });
        var e = a.createCommand(HSFPConstants.CommandType.CutMolding, [n]);
        a.execute(e)
    }
}, {

id: "connectMoldingButton",
type: PropertyBarControlTypeEnum.imageButton,
label: ResourceManager.getString("plugin_leftmenu_molding_connect"),
src: s.SvgMap.connectMolding,
disable: f.length < 2,
order: 102,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
onClick: function() {

    i.is3DViewActive()  ||  i.switchPrimaryViewMode(HSApp.View.ViewModeEnum.OrbitView, {
    });
var e = a.createCommand(HSFPConstants.CommandType.ConnectMolding, [n]);
a.execute(e)
}
})
}
return [c(c({
    }, o.replace), {
}, {

onClick: function() {

    i.pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.changeWallMoldingType(n)
}
})].concat(u, [c(c({
}, o.duplicate), {
}, {

onClick: function() {

    l.Utils.showDuplicateTip(), i.pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.copyMolding(t[0])
}
}), (0, o.getDeleteItem)(e)])
}
}
}
