/**
 * Module: SplitSlabProfileEdgeRequest
 * Original ID: 562007
 * Exports: SplitSlabProfileEdgeRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SplitSlabProfileEdgeRequest = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(81274);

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
t.SplitSlabProfileEdgeRequest = function(e) {

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        (r = d(this, t)).coedge = e,
        r.layer = n,
        r.lerp = i,
        r
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "splitByLerpNumber",
        value: function(e, t) {

            var n = this.coedge;
            if (!(n.length < .3  ||  e < 0  ||  e > 1)) {

                var i = HSCore.Model.Vertex.create(HSCore.Util.Math.lerp(n.from.x, n.to.x, e), HSCore.Util.Math.lerp(n.from.y, n.to.y, e)),
                a = c.Util.splitEdgeByPoints(this.coedge.edge, [i], t);
                if (!(a.length > 1)) return {

                    point: i,
                    edges: a
                }
        }
}
}, {

key: "onCommit",
value: function() {

    var e, n, i, a, r;
    this.splitByLerpNumber(this.lerp, !1) ? (HSCore.Util.TgSlab.updateLayerSlabFaces(this.layer), (e = t, n = "onCommit", i = this, a = 3, r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(i, e)
    } : r)([])) : this.mgr.cancel()
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "添加楼板端点"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SlabOperation
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.SlabOperation,
        clicksRatio: {

            id: "splitSlabProfileEdge",
            name: "添加楼板端点"
        }
}
}
}])
}(HSCore.Transaction.Common.StateRequest)
}
