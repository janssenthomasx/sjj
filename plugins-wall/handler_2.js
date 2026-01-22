/**
 * Module: Handler
 * Original ID: 168681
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
o = i(n(999944));
n(559528);
t.Handler = function() {

    return (0, o.default)((function e() {

        (0, a.default)(this, e)
    }), [{

        key: "init",
        value: function(e) {

            this.app = e, this._signalHook = new HSCore.Util.SignalHook(this), this._initDefaultMolding(e)
        }
}, {

key: "uninit",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "_initDefaultMolding",
value: function(e) {

    var t = function(t) {

        return e.catalogManager.getDefaultItem(t)
    },
n = HSCatalog.DefaultItemTypeEnum.Baseboard,
i = HSCatalog.DefaultItemTypeEnum.BaseboardMaterial;
this._defaultBaseboard = Promise.all([t(n), t(i)]).then((function(e) {

    return {

        profile: e[0],
        material: e[1]
    }
}));
var a = HSCatalog.DefaultItemTypeEnum.Cornice,
o = HSCatalog.DefaultItemTypeEnum.PaintMaterial;
this._defaultCornice = Promise.all([t(a), t(o)]).then((function(e) {

    return {

        profile: e[0],
        material: e[1]
    }
}));
var r = HSCatalog.DefaultItemTypeEnum.TopRail,
l = HSCatalog.DefaultItemTypeEnum.TopRailMaterial;
this._defaultWallBoardWaistLine = Promise.all([t(r), t(l)]).then((function(e) {

    return {

        profile: e[0],
        material: e[1]
    }
}));
var s = HSCatalog.DefaultItemTypeEnum.Mitre  ||  "mitre",
c = HSCatalog.DefaultItemTypeEnum.MitreMaterial  ||  "mitreMaterial";
this._defaultMitre = Promise.all([t(s), t(c)]).then((function(e) {

    return {

        profile: e[0],
        material: e[1]
    }
}))
}
}, {

key: "getDefaultBaseboard",
value: function() {

    return this._defaultBaseboard
}
}, {

key: "getDefaultBaseboardMaterial",
value: function() {

    return this._defaultBaseboard.then((function(e) {

        return e.material
    }))
}
}, {

key: "getDefaultCornice",
value: function() {

    return this._defaultCornice
}
}, {

key: "getDefaultCorniceMaterial",
value: function() {

    return this._defaultCornice.then((function(e) {

        return e.material
    }))
}
}, {

key: "getDefaultWallBoardWaistLine",
value: function() {

    return this._defaultWallBoardWaistLine
}
}, {

key: "getDefaultWallBoardWaistLineMaterial",
value: function() {

    return this._defaultWallBoardWaistLine.then((function(e) {

        return e.material
    }))
}
}, {

key: "getDefaultMitre",
value: function() {

    return this._defaultMitre
}
}, {

key: "getDefaultMitreMaterial",
value: function() {

    return this._defaultMitre.then((function(e) {

        return e.material
    }))
}
}])
}()
}
