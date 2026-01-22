/**
 * Module: ReplaceRoofRequest
 * Original ID: 966086
 * Exports: ReplaceRoofRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ReplaceRoofRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589),
d = n(30296);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.ReplaceRoofRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = p(this, t))._meta = void 0,
        a.oldRoof = void 0,
        a.roof = void 0,
        a.oldRoof = e,
        a._meta = n,
        a
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, a, r, o, i = this._createContent();
            return (e = t, n = "onCommit", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? e.prototype : e), n, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

                return o.apply(a, e)
            } : o)([]), i
    }
}, {

key: "_createContent",
value: function() {

    var e = this.oldRoof.previewParams,
    t = this.oldRoof.parameters.roomHeight,
    n = this.oldRoof.parameters.linkWallIds,
    a = this.oldRoof.parameters.roomLoop.clone().scale(.001),
    r = this.oldRoof.getUniqueParent();
    this.oldRoof.openings.forEach((function(e) {

        c.HSCore.Util.Content.removeContent(e)
    })), this.oldRoof.parametricOpenings.forEach((function(e) {

    c.HSCore.Util.Content.removeCustomizedModel(e)
})), c.HSCore.Util.Content.removeCustomizedModel(this.oldRoof);
var o = new c.HSCore.Model.NCustomizedParametricRoof;
o.initByMeta(this._meta, void 0, void 0, void 0, {

    roomHeight: t,
    linkWallIds: n
});
var i = d.Utils.sortLoopByType(a, o.parameters.roofType);
return o.previewParams = e, o.initRoof(i), c.HSCore.Util.Content.addContent({

    content: o,
    host: null,
    parent: r
}), this.roof = o, r instanceof c.HSCore.Model.Layer  &&  r.roomBuilder.build(), o
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
