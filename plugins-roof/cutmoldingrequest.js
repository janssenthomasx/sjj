/**
 * Module: CutMoldingRequest
 * Original ID: 400460
 * Exports: CutMoldingRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CutMoldingRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.CutMoldingRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = d(this, t)).molding = void 0,
        a.position = void 0,
        a.newMoldings = void 0,
        a.molding = e,
        a.position = n,
        a.newMoldings = [],
        a
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "cutMolding",
        value: function() {

            this.newMoldings = this.molding.split(this.position);
            var e = this.molding.parent;
            e.removeMolding(this.molding), this.newMoldings.forEach((function(t) {

                t.host = e, e.addMolding(t)
            }))
    }
}, {

key: "onCommit",
value: function() {

    var e, n, a, r, o;
    this.cutMolding(), (e = t, n = "onCommit", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? e.prototype : e), n, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(a, e)
    } : o)([])
}
}, {

key: "getNewMoldings",
value: function() {

    return this.newMoldings
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "拆分线"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
