/**
 * Module: ChangeRoofParamRequest
 * Original ID: 898949
 * Exports: ChangeRoofParamRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeRoofParamRequest = void 0;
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
t.ChangeRoofParamRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = d(this, t))._roof = void 0,
        a._infos = void 0,
        a._roof = e,
        a._infos = n,
        a
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "_refreshBuilder",
        value: function() {

            var e = this._roof.getUniqueParent();
            e instanceof c.HSCore.Model.Layer  &&  e.roomBuilder.build()
        }
}, {

key: "onCommit",
value: function() {

    var e, n, a, r, o, i = {
    };
return this._infos.forEach((function(e) {

    i[e.name] = e.value
})), this._roof.setParamsToRoof(i), this._refreshBuilder(), (e = t, n = "onCommit", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? e.prototype : e), n, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

return o.apply(a, e)
} : o)([]), this._roof
}
}, {

key: "onUndo",
value: function() {

    var e = {
    };
this._infos.forEach((function(t) {

    e[t.name] = t.oldValue
})), this._roof.setParamsToRoof(e), this._refreshBuilder()
}
}, {

key: "onRedo",
value: function() {

    var e = {
    };
this._infos.forEach((function(t) {

    e[t.name] = t.value
})), this._roof.setParamsToRoof(e), this._refreshBuilder()
}
}])
}(c.HSCore.Transaction.Request)
}
