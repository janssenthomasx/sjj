/**
 * Module: ChangeParametricStairPropertyRequest
 * Original ID: 693131
 * Exports: ChangeParametricStairPropertyRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeParametricStairPropertyRequest = void 0;
var r = a(n(797560)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(635589);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}

function g(e, t, n, a) {

    var r = (0, u.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.ChangeParametricStairPropertyRequest = function(e) {

    function t(e, n, a) {

        var r;
        return (0, o.default)(this, t),
        (r = p(this, t))._content = void 0,
        r._propertyName = void 0,
        r._propertyValue = void 0,
        r._prePropertyValue = void 0,
        r._content = e,
        r._propertyName = n,
        r._propertyValue = a,
        r._prePropertyValue = e.getPropertyMap().get(n).value,
        r
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_setParamsToStairs",
        value: function(e) {

            this._content.setParamsToStairs((0, r.default)({
            }, this._propertyName, e))
    }
}, {

key: "onCommit",
value: function() {

    return g(t, "onCommit", this, 3)([]), this._setParamsToStairs(this._propertyValue), this._content
}
}, {

key: "onUndo",
value: function() {

    g(t, "onUndo", this, 3)([]), this._setParamsToStairs(this._prePropertyValue)
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([]), this._setParamsToStairs(this._propertyValue)
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "设置楼梯参数"
}
}])
}(d.HSCore.Transaction.Request)
}
