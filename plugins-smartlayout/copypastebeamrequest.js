/**
 * Module: CopyPasteBeamRequest
 * Original ID: 623402
 * Exports: CopyPasteBeamRequest
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CopyPasteBeamRequest = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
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
t.CopyPasteBeamRequest = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t)).from = void 0,
        n._newBeam = void 0,
        n.from = e,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, o, a, i, r = this.from.parent;
            return this._newBeam = this.from.copy(), r.addChild(this._newBeam), (e = t, n = "onCommit", o = this, a = 3, i = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, o), 2 & a  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(o, e)
            } : i)([]), this._newBeam
    }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "粘贴物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
