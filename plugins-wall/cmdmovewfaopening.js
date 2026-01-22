/**
 * Module: CmdMoveWFAOpening
 * Original ID: 744834
 * Exports: CmdMoveWFAOpening
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveWFAOpening = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = i(n(544707));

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
t.CmdMoveWFAOpening = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = u(this, t, [e, void 0, n]))._moveRequest = HSApp.App.getApp().transManager.createRequest(HSFPConstants.RequestType.MoveWFAOpening, [e, n.hostFace]),
        i
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "_updateMouseTipsMsg",
        value: function(e, t) {
        }
}])
}(c.default)
}
