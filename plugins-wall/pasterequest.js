/**
 * Module: PasteRequest
 * Original ID: 163845
 * Exports: PasteRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PasteRequest = void 0;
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
var d = HSApp.Util.Core.define("".concat("hsw.plugin.walldecoration", ".req")),
p = t.PasteRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = c(this, t))._materialData = void 0,
        i._faces = void 0,
        i._PaintService = void 0,
        i._materialData = e,
        i._faces = n,
        i._PaintService = HSApp.PaintPluginHelper.Util.PaintService,
        i
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            this._faces.forEach((function(t) {

                e._PaintService.normalPaint(t, e._materialData, {

                    face: void 0
                }), t.dirtyMaterial()
        }))
}
}])
}(HSCore.Transaction.Common.StateRequest);
d.PasteRequest = p
}
