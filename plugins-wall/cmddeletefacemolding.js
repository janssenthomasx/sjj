/**
 * Module: CmdDeleteFaceMolding
 * Original ID: 465817
 * Exports: CmdDeleteFaceMolding
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDeleteFaceMolding = void 0;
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
t.CmdDeleteFaceMolding = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t)).moldings = void 0,
        n.face = void 0,
        n.face = e[0].parent,
        n.moldings = e,
        n
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this,
            t = this.context.transManager,
            n = t.startSession();
            this.moldings.forEach((function(n) {

                var i = t.createRequest(HSFPConstants.RequestType.DeleteWallFaceMolding, [e.face, n]);
                e.context.transManager.commit(i)
            })), n.commit()
    }
}, {

key: "getDescription",
value: function() {

    return "删除线条"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(HSApp.Cmd.Command)
}
