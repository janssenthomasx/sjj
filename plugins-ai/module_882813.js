/**
 * Module: module_882813
 * Original ID: 882813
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
u = n(635589);

function p(e, t, n) {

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
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = p(this, t)).templateEntity = void 0,
        a.entities = void 0,
        a.templateEntity = e,
        a.entities = n,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, a, o, i;
            this._apply(), (e = t, n = "onCommit", a = this, o = 3, i = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(a, e)
            } : i)([])
    }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "_apply",
value: function() {

    var e = this.templateEntity.z;
    if (this.entities.length) {

        var t = this.entities[0].getUniqueParent();
        t instanceof u.HSCore.Model.Layer  &&  (this.entities.forEach((function(t) {

            t.z = e
        })), t.holeBuilder.buildHole(this.entities.map((function(e) {

        return e.id
    }))))
}
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
