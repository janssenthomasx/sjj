/**
 * Module: DeleteSlabProfilePointRequest
 * Original ID: 836141
 * Exports: DeleteSlabProfilePointRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteSlabProfilePointRequest = void 0;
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
t.DeleteSlabProfilePointRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = d(this, t)).layer = n,
        i.vertex = e,
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, i, a, r;
            c.Util.tryMergeVertexOnLoop(this.vertex)  &&  (HSCore.Util.TgSlab.updateLayerSlabFaces(this.layer), (e = t, n = "onCommit", i = this, a = 3, r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

                return r.apply(i, e)
            } : r)([]))
    }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "删除楼板端点"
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

            id: "deleteSlabProfilePoint",
            name: "删除楼板端点"
        }
}
}
}])
}(HSCore.Transaction.Common.StateRequest)
}
