/**
 * Module: module_610526
 * Original ID: 610526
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
        (a = u(this, t)).templateEntity = void 0,
        a.entities = void 0,
        a._elevation = void 0,
        a.templateEntity = e,
        a.entities = n,
        a._elevation = 0,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this._elevation = this.templateEntity.parameters.elevation, this._apply()
        }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "onUndo",
value: function() {

    this._apply(), g(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    this._apply(), g(t, "onRedo", this, 3)([])
}
}, {

key: "_apply",
value: function() {

    var e = this;
    this.entities.forEach((function(t) {

        var n = e.templateEntity,
        a = n.x,
        o = n.y,
        i = {

            elevation: e._elevation,
            x: a,
            y: o
        },
    r = _.cloneDeep(t.parameters),
    l = _.extend(r, i);
    t.parameters = l
}))
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
