/**
 * Module: DeleteSpaceRequest
 * Original ID: 193830
 * Exports: DeleteSpaceRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteSpaceRequest = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(635589);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.DeleteSpaceRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = d(this, t))._slab = e,
        i._floor = n,
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            HSApp.App.getApp().selectionManager.unselectAll();
            var e, n, i, a, r, o = this._slab.getBaseLayer();
            o   == =  HSApp.App.getApp().floorplan.scene.outdoorLayer ? c.HSCore.Util.Slab.deleteOutdoorRegion([this._floor]) : new c.HSCore.Model.Geom.SplitHelper(o).deleteRegion(this._floor), (e = t, n = "onCommit", i = this, a = 3, r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

                return r.apply(i, e)
            } : r)([])
    }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "删除空间数据"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SpaceOperation
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
