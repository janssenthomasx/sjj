/**
 * Module: module_607790
 * Original ID: 607790
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(690294)),
    c = a(n(92613)),
    d = n(46122),
    u = a(n(335995)),
    p = n(927744),
    g = a(n(977543)),
    f = a(n(693540)),
    h = n(276027),
    m = n(88730),
    y = n(686654),
    _ = n(394771),
    v = n(294543),
    C = n(344776),
    b = n(546172),
    S = n(464408),
    w = n(700300);

    function I(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, M() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function M() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (M = function() {

    return !!e
})()
}
var A = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = I(this, t, [{

                name: "Customized Cabinet Service plugin",
                description: "Customized Cabinet Service Plugin",
                dependencies: []
            }]))._activeRoom = void 0,
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this.handler = new c.default(e, t)
        }
}, {

key: "onDeactive",
value: function() {

    this.handler = null
}
}, {

key: "createCabinetByTypeAndSize",
value: function(e, t, n, a, o, i, r) {

    return (0, d.createCabinetByTypeAndSize)(e, t, n, a, o, i, r)
}
}, {

key: "createCabinetByDetailType",
value: function(e, t, n, a, o, i) {

    return (0, d.createCabinetByDetailType)(e, t, n, a, o, i)
}
}, {

key: "createCountertop",
value: function(e, t) {

    return (0, u.default)(e, void 0, t  ||  this._activeRoom)
}
}, {

key: "createToekick",
value: function(e, t) {

    return (0, p.generateToekick)(e, t  ||  this._activeRoom)
}
}, {

key: "createWrapToekick",
value: function(e) {

    return (0, p.generateWrapToekick)(e, void 0, this._activeRoom)
}
}, {

key: "createTopline",
value: function(e, t) {

    return (0, g.default)(e, t  ||  this._activeRoom)
}
}, {

key: "createLightline",
value: function(e, t, n) {

    return (0, f.default)(e, t, n, this.activeRoom)
}
}, {

key: "loadStyleFromDesign",
value: function(e, t) {

    return (0, h.loadCabinetStyleFromDesign)(e, t)
}
}, {

key: "loadCabinetStyle",
value: function(e) {

    return (0, h.loadCabinetStyle)(e)
}
}, {

key: "loadDefaultStyle",
value: function() {

    return (0, h.loadDefaultStyle)()
}
}, {

key: "cabinetType",
value: function() {

    return d.CabinetType
}
}, {

key: "cabinetDetailType",
value: function() {

    return d.CabinetDetailType
}
}, {

key: "adjustGrid",
value: function() {

    return y.adjustGrid
}
}, {

key: "adjustRod",
value: function() {

    return _.adjustRod
}
}, {

key: "getCabinetStyleToPlain",
value: function(e) {

    return (0, v.getDesignStyles)(e)
}
}, {

key: "collectCabinetStylesMap",
value: function(e) {

    return (0, v.getStylesMetaMap)(e)
}
}, {

key: "placeAccessoriesInKitchen",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : void 0,
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
    a = (0, C.placeAccessoriesInKitchen)(e, t, n).then((function() {
    })),
o = (0, b.placeAccessoriesInCabinets)(e, !1, n).then((function() {
}));
return Promise.all([a, o]).then((function() {

    var e = HSApp.App.getApp();
    e.selectionManager  &&  e.selectionManager.unselectAll()
}))
}
}, {

key: "placeAccessoriesInWardrobes",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : void 0,
    t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1],
    n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2];
    return (0, S.placeAccessoriesInWardrobes)(e, t, n)
}
}, {

key: "placeAccessoriesInCabinets",
value: function(e) {

    return (0, b.placeAccessoriesInCabinets)(e, !0)
}
}, {

key: "refreshPAssemblyThumbnail",
value: function(e) {

    return (0, m.refreshThumbnail)(e)
}
}, {

key: "getHandleOnTopDoors",
value: function() {

    return (0, w.handleOnTopDoors)()
}
}, {

key: "getHandleOnBottomDoors",
value: function() {

    return (0, w.handleOnBottomDoors)()
}
}, {

key: "activeRoom",
get: function() {

    return this._activeRoom
},
set: function(e) {

    this._activeRoom = e
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.customizedcabinetservice.Plugin", A)
}
