/**
 * Module: CmdRotateMoldingTexture
 * Original ID: 170897
 * Exports: CmdRotateMoldingTexture
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdRotateMoldingTexture = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = n(518193);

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
t.CmdRotateMoldingTexture = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t)).entities = void 0,
        n.entities = Array.isArray(e) ? e : [e],
        n
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "canUndoRedo",
        value: function() {

            return !1
        }
}, {

key: "onExecute",
value: function() {

    var e = this.context.transManager,
    t = e.startSession();
    this.entities.forEach((function(t) {

        var n = e.createRequest(HSFPConstants.RequestType.RotateMoldingTexture, [t]);
        e.commit(n)
    })), t.commit()
}
}, {

key: "getDescription",
value: function() {

    return "旋转石膏线/踢脚线材质"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(c.HSApp.Cmd.Command)
}
