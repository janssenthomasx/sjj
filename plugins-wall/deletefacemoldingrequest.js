/**
 * Module: DeleteFaceMoldingRequest
 * Original ID: 749328
 * Exports: DeleteFaceMoldingRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteFaceMoldingRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(635589);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.DeleteFaceMoldingRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = d(this, t)).molding = void 0,
        i.face = void 0,
        i.face = e,
        i.molding = n,
        i
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, i, a, o;
            this.molding instanceof u.HSCore.Model.Baseboard  &&  Math.abs(this.molding.offset) > 1e-6  &&  u.HSCore.Util.Face.removeHoleForMolding(this.molding), this.face.removeMolding(this.molding), (e = t, n = "onCommit", i = this, a = 3, o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

                return o.apply(i, e)
            } : o)([])
    }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "删除线条"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
