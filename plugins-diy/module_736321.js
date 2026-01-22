/**
 * Module: module_736321
 * Original ID: 736321
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
d = n(635589);

function u(e, t, n) {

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

function g(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t)).entities = void 0,
        a.material = void 0,
        a.entities = e,
        a.material = n,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            this.entities.forEach((function(t) {

                t.doorStoneMaterialEnabled = !0, t.setBottomFaceMaterial(e.material.clone());
                var n = t.getBottomFace();
                d.HSCore.Paint.PaintsUtil.updateFaceMixpaint(n), null  ==  n  ||  n.dirtyMaterial()
            })), g(t, "onCommit", this, 3)([])
    }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "onUndo",
value: function() {

    g(t, "onUndo", this, 3)([]), this.dirtyMaterial()
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([]), this.dirtyMaterial()
}
}, {

key: "dirtyMaterial",
value: function() {

    this.entities.forEach((function(e) {

        var t = e.getBottomFace();
        d.HSCore.Paint.PaintsUtil.updateFaceMixpaint(t), null  ==  t  ||  t.dirtyMaterial()
    }))
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
