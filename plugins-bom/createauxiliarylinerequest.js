/**
 * Module: CreateAuxiliaryLineRequest
 * Original ID: 755084
 * Exports: CreateAuxiliaryLineRequest
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreateAuxiliaryLineRequest = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294)),
u = a(635589);

function d(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.CreateAuxiliaryLineRequest = function(e) {

    function t(e) {

        var a;
        return (0, r.default)(this, t),
        (a = d(this, t))._line = e,
        a
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, a, n, r, o, i = HSApp.App.getApp().floorplan.scene.activeLayer,
            s = u.HSCore.Model.AuxiliaryLine.create(this._line);
            i.addChild(s), (e = t, a = "onCommit", n = this, r = 3, o = (0, c.default)((0, l.default)(1 & r ? e.prototype : e), a, n), 2 & r  &&  "function"  ==  typeof o ? function(e) {

                return o.apply(n, e)
            } : o)([])
    }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "绘制户型辅助线操作"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
