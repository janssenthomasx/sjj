/**
 * Module: module_31839
 * Original ID: 31839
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
s = a(n(690294)),
c = n(635589);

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
t.default = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = u(this, t)).entity = void 0,
        i.conponmentName = void 0,
        i.materialData = void 0,
        i.entity = e,
        i.conponmentName = n,
        i.materialData = a,
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "changeData",
        value: function() {

            var e = this.entity.getMaterial(this.conponmentName);
            if (e) {

                var t = e.getMaterialData();
                e.set(this.materialData), this.materialData = t
            }
    }
}, {

key: "onCommit",
value: function() {

    this.changeData()
}
}, {

key: "onUndo",
value: function() {

    this.changeData()
}
}, {

key: "onRedo",
value: function() {

    this.changeData()
}
}])
}(c.HSCore.Transaction.Request)
}
