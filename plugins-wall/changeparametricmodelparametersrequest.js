/**
 * Module: ChangeParametricModelParametersRequest
 * Original ID: 452106
 * Exports: ChangeParametricModelParametersRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeParametricModelParametersRequest = void 0;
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
t.ChangeParametricModelParametersRequest = function(e) {

    function t(e, n, i) {

        var o;
        return (0, a.default)(this, t),
        (o = u(this, t))._parametricModel = e,
        o._parameters = n,
        o._needUpdate = i,
        o
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this._parametricModel;
            if (e  &&  e.parameters) {

                var t = _.cloneDeep(e.parameters);
                _.extend(t, this._parameters), this._parameters = t, this._apply()
            }
    }
}, {

key: "onUndo",
value: function() {

    this._apply(), p(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    this._apply(), p(t, "onRedo", this, 3)([])
}
}, {

key: "_apply",
value: function() {

    var e = this._parametricModel,
    t = _.cloneDeep(e.parameters);
    e.parameters = this._parameters, this._parameters = t, this._needUpdate  &&  e.getUniqueParent().buildPartsInfo(), e.dirtyGeometry(), e.getUniqueParent().dirtyGeometry()
}
}])
}(HSCore.Transaction.Request)
}
