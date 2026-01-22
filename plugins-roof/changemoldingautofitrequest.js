/**
 * Module: ChangeMoldingAutofitRequest
 * Original ID: 937718
 * Exports: ChangeMoldingAutofitRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeMoldingAutofitRequest = void 0;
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

function f(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.ChangeMoldingAutofitRequest = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = d(this, t)).entity = void 0,
        n.entity = e,
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "changeAutoFit",
        value: function(e) {

            this.entity.autoFit = e, this.entity.dirtyNeighborMoldingsByFacetype()
        }
}, {

key: "onReceive",
value: function(e, n) {

    return "changeAutofit"  ! ==   e ? f(t, "onReceive", this, 3)([e, n]) : (this.changeAutoFit(n), !0)
}
}, {

key: "onUndo",
value: function() {

    f(t, "onUndo", this, 3)([]), this.entity.dirtyNeighborMoldingsByFacetype()
}
}, {

key: "onRedo",
value: function() {

    f(t, "onRedo", this, 3)([]), this.entity.dirtyNeighborMoldingsByFacetype()
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
