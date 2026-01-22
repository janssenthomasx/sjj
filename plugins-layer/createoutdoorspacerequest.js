/**
 * Module: CreateOutdoorSpaceRequest
 * Original ID: 957
 * Exports: CreateOutdoorSpaceRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreateOutdoorSpaceRequest = void 0;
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

function f(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.CreateOutdoorSpaceRequest = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t)).tempEdges = e,
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            c.HSCore.Util.Slab.updateOutdoorLayerSlabs(this.tempEdges), f(t, "onCommit", this, 3)([])
        }
}, {

key: "onUndo",
value: function() {

    f(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    f(t, "onRedo", this, 3)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
