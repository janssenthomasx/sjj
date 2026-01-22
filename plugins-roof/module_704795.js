/**
 * Module: module_704795
 * Original ID: 704795
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, c() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function c() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (c = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = u(this, t)).productMetas = e,
        o.face = n,
        o.moldingType = a,
        o
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager.createRequest(HSFPConstants.RequestType.AddWallMolding, [this.productMetas, this.face, this.moldingType]);
            this.context.transManager.commit(e), this.mgr  &&  this.mgr.complete(this)
        }
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}])
}(HSApp.Cmd.Command)
}
