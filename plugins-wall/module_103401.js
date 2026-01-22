/**
 * Module: module_103401
 * Original ID: 103401
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}

function p(e, t, n, i) {

    var a = (0, s.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.default = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = u(this, t)).fp = HSApp.App.getApp().floorplan,
        e
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            this.fp.scene.forEachLayer((function(e) {

                e.underlay  &&  (e.underlay.reset(), e.underlay = void 0)
            })), p(t, "onCommit", this, 3)([])
    }
}, {

key: "onUndo",
value: function() {

    p(t, "onUndo", this, 3)([]), this.fp.signalUnderlayChanged.dispatch(this.fp.scene.activeLayer.underlay)
}
}, {

key: "onRedo",
value: function() {

    p(t, "onRedo", this, 3)([]), this.fp.signalUnderlayChanged.dispatch(this.fp.scene.activeLayer.underlay)
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(HSCore.Transaction.Common.StateRequest)
}
