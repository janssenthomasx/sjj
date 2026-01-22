/**
 * Module: AcceptEntity
 * Original ID: 306931
 * Exports: AcceptEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AcceptEntity = void 0,
t.wrapPromiseEntities = function(e) {

    var t = e.map(f);
    return t.some((function(e) {

        return e instanceof Promise
    })) ? Promise.all(t.map((function(e) {

    return e instanceof s.Entity ? Promise.resolve(e) : e
}))) : e
},
t.wrapPromiseEntity = f;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(321465);

function u(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
var p = t.AcceptEntity = function(e) {

    function t() {

        var e;
        (0, r.default)(this, t);
        for (var a = arguments.length, n = new Array(a), o = 0; o < a; o++) n[o] = arguments[o];
        return (e = u(this, t, [].concat(n)))._buildResult = void 0,
        e.source = void 0,
        e
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "getBuildResult",
        value: function() {

            return this._buildResult
        }
}, {

key: "accept",
value: function(e, t) {

    try {

        this.source = e, this._buildResult = this.buildEntityData(e, t), this.buildChildren(e, t)
    } catch (t) {

    this.legal = !1, this.errorMsg = t.toString(), console.warn("build entity error: ", e), console.warn(t)
}
return this
}
}])
}(s.Entity);

function f(e) {

    var t = [];
    return e.traverse((function(e) {

        if (e instanceof p) {

            var a = e.getBuildResult();
            a instanceof Promise  &&  t.push(a)
        }
    return !0
})),
t.length ? Promise.all(t).then((function(t) {

    return e
})) : e
}
}
