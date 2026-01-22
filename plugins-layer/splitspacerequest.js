/**
 * Module: SplitSpaceRequest
 * Original ID: 337139
 * Exports: SplitSpaceRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SplitSpaceRequest = void 0;
var a = i(n(420799)),
r = i(n(684190)),
o = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
u = i(n(713688)),
c = i(n(690294)),
d = n(635589);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.SplitSpaceRequest = function(e) {

    function t(e, n, i) {

        var a;
        return (0, r.default)(this, t),
        (a = p(this, t))._layer = e,
        a._lines = n,
        a._floor = i,
        a
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            if (this._layer   == =  HSApp.App.getApp().floorplan.scene.outdoorLayer) {

                var e = Object.values(d.HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer.faces).filter((function(e) {

                    return e instanceof d.HSCore.Model.Floor
                })).map((function(e) {

                return e.worldRawPath2d
            }));
        d.HSCore.Util.Slab.updateOutdoorLayerSlabsByCurves([].concat((0, a.default)(e), [{

                outer: this._lines,
                holes: []
            }]), !1)
} else new d.HSCore.Model.Geom.SplitHelper(this._layer).splitRegion(this._floor, this._lines);
var n, i, r, o, s;
(n = t, i = "onCommit", r = this, o = 3, s = (0, u.default)((0, l.default)(1 & o ? n.prototype : n), i, r), 2 & o  &&  "function"  ==  typeof s ? function(e) {

    return s.apply(r, e)
} : s)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "划分空间数据"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SpaceOperation
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
