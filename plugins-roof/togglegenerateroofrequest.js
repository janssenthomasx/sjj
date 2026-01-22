/**
 * Module: ToggleGenerateRoofRequest
 * Original ID: 903847
 * Exports: ToggleGenerateRoofRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ToggleGenerateRoofRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.ToggleGenerateRoofRequest = function(e) {

    function t(e, n, a, o, i, s) {

        var l;
        return (0, r.default)(this, t),
        (l = d(this, t))._meta = void 0,
        l._layer = void 0,
        l._loopInfo = void 0,
        l._roomHeight = void 0,
        l._linkWallIds = void 0,
        l.oldRoof = void 0,
        l.roof = void 0,
        l._meta = n,
        l._layer = a,
        l._loopInfo = o,
        l._roomHeight = i,
        l._linkWallIds = s,
        l.oldRoof = e,
        l
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            this.oldRoof.openings.forEach((function(e) {

                c.HSCore.Util.Content.removeContent(e)
            })), this.oldRoof.parametricOpenings.forEach((function(e) {

            c.HSCore.Util.Content.removeCustomizedModel(e)
        })), c.HSCore.Util.Content.removeCustomizedModel(this.oldRoof);
    var e, n, a, r, o, i = this._createContent();
    return (e = t, n = "onCommit", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? e.prototype : e), n, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(a, e)
    } : o)([]), i
}
}, {

key: "_createContent",
value: function() {

    var e = new c.HSCore.Model.NCustomizedParametricRoof;
    e.initByMeta(this._meta, void 0, void 0, void 0, {

        roomHeight: this._roomHeight,
        linkWallIds: this._linkWallIds
    }), e.previewParams = {
}, e.initRoof(this._loopInfo.loop.loop);
var t = this._layer;
return c.HSCore.Util.Content.addContent({

    content: e,
    host: null,
    parent: t
}), this.roof = e, e
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
