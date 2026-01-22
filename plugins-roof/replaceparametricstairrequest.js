/**
 * Module: ReplaceParametricStairRequest
 * Original ID: 902064
 * Exports: ReplaceParametricStairRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ReplaceParametricStairRequest = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = a(n(126007)),
u = a(n(474653)),
c = a(n(713688)),
d = a(n(690294)),
p = n(635589);

function f(e, t, n) {

    return t = (0, u.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}

function h(e, t, n, a) {

    var r = (0, c.default)((0, u.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.ReplaceParametricStairRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, i.default)(this, t),
        (a = f(this, t))._meta = void 0,
        a.old = void 0,
        a.new = void 0,
        a.old = e,
        a._meta = n,
        a
    }
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "onCommit",
        value: (a = (0, o.default)(r.default.mark((function e() {

            var n;
            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.next = 1, this._createContent();
                    case 1:
                    return n = e.sent, h(t, "onCommit", this, 3)([]), e.abrupt("return", n);
                    case 2:
                    case "end":
                    return e.stop()
                }
        }), e, this)
}))), function() {

return a.apply(this, arguments)
})
}, {

key: "_createContent",
value: (n = (0, o.default)(r.default.mark((function e() {

    var t, n, a, o, i, s, l, u;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = {

                x: this.old.x,
                y: this.old.y,
                z: this.old.z
            }, n = {

            x: this.old.XRotation,
            y: this.old.YRotation,
            z: this.old.ZRotation
        }, a = this.old.getUniqueParent(), p.HSCore.Util.Content.removeCustomizedModel(this.old), (o = new p.HSCore.Model.NCustomizedParametricStairs).initByMeta(this._meta), (i = this._meta.userFreeData.parametricMeta)  ||  (i = JSON.stringify(this._meta.userFreeData)), e.prev = 1, s = JSON.parse(i), l = JSON.parse(s.doc), e.next = 2, HSApp.Util.NCustomizedFeatureModel.loadMetaRecursively(l);
    case 2:
    return o.initStairs(), p.HSCore.Util.Content.addContent({

        content: o,
        host: null,
        parent: a
    }), o.x = t.x, o.y = t.y, o.z = t.z, o.XRotation = n.x, o.YRotation = n.y, o.ZRotation = n.z, this.new = o, a instanceof p.HSCore.Model.Layer  &&  a.roomBuilder.build(), o.autoHeightByLayerHeight(), e.abrupt("return", o);
case 3:
return e.prev = 3, u = e.catch(1), console.error("Invalid JSON string in parametricMeta:", u), e.abrupt("return", void 0);
case 4:
case "end":
return e.stop()
}
}), e, this, [
[1, 3]
])
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "canTransactField",
value: function() {

    return !0
}
}]);
var n,
a
}(p.HSCore.Transaction.Common.StateRequest)
}
