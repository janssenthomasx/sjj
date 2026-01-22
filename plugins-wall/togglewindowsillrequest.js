/**
 * Module: ToggleWindowSillRequest
 * Original ID: 920096
 * Exports: ToggleWindowSillRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ToggleWindowSillRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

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
t.ToggleWindowSillRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = c(this, t)).entity = e,
        i._show = n,
        i._beforeSill = i.entity.getWindowSill(),
        i
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            this._show ? this.entity.addSill() : this.entity.removeSill(), this._afterSill = this.entity.getWindowSill()
        }
}, {

key: "onUndo",
value: function() {

    this.updateSill(this._beforeSill)
}
}, {

key: "onRedo",
value: function() {

    this.updateSill(this._afterSill)
}
}, {

key: "updateSill",
value: function(e) {

    e ? this.entity.addChild(e) : this.entity.removeSill()
}
}])
}(HSCore.Transaction.Request)
}
