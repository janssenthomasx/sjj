/**
 * Module: ApplyGeometryMaterialToSillRequest
 * Original ID: 81172
 * Exports: ApplyGeometryMaterialToSillRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ApplyGeometryMaterialToSillRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.ApplyGeometryMaterialToSillRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = c(this, t)).templateEntity = e,
        a.entities = n,
        a.savedSillMap = new Map,
        a.restoredSillMap = new Map,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            this.entities.forEach((function(t) {

                e.savedSillMap.set(t.ID, t.getWindowSill());
                var n = e.templateEntity.getWindowSill();
                n ? e._addSill(t, n) : t.removeSill(), e.restoredSillMap.set(t.ID, t.getWindowSill())
            }))
    }
}, {

key: "onUndo",
value: function() {

    var e = this;
    this.entities.forEach((function(t) {

        var n = e.savedSillMap.get(t.ID);
        n ? e._addSill(t, n) : t.removeSill()
    }))
}
}, {

key: "onRedo",
value: function() {

    var e = this;
    this.entities.forEach((function(t) {

        var n = e.restoredSillMap.get(t.ID);
        n  &&  e._addSill(t, n)
    }))
}
}, {

key: "_addSill",
value: function(e, t) {

    e.addSill();
    var n = e.getWindowSill();
    n  &&  (n.initByParameters(t.parameters), e.buildPartsInfo())
}
}])
}(HSCore.Transaction.Request)
}
