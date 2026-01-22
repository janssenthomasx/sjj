/**
 * Module: CmdDeleteSpace
 * Original ID: 508019
 * Exports: CmdDeleteSpace
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDeleteSpace = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.CmdDeleteSpace = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t)).floor = e,
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.floor.getMaster(),
            t = this.context.transManager,
            n = t.createRequest(HSFPConstants.RequestType.DeleteSpace, [e, this.floor]);
            t.commit(n), this.mgr.complete()
        }
}, {

key: "onCleanup",
value: function() {

    var e, n, i, a, r;
    (e = t, n = "onCleanup", i = this, a = 3, r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(i, e)
    } : r)([])
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}])
}(HSApp.Cmd.Command)
}
