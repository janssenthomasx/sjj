/**
 * Module: CmdDecorationEx
 * Original ID: 230145
 * Exports: CmdDecorationEx
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDecorationEx = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = n(476056),
u = n(10448);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var g = HSApp.Util.Core.define("".concat("hsw.plugin.walldecoration", ".cmd")),
h = t.CmdDecorationEx = function(e) {

    function t(e, n, i) {

        var o;
        return (0, a.default)(this, t),
        (o = d(this, t, [n[0].material, i]))._multifaceMaterial = e,
        o._multifaceMaterial.textureUrl = o._multifaceMaterial.textureURI,
        o._selectedFaces = n,
        o
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "currentMaterial",
        get: function() {

            return this._multifaceMaterial
        },
    set: function(e) {

        this._multifaceMaterial = e
    }
}, {

key: "_onReceiveMessageContent",
value: function() {

    return !1
}
}, {

key: "_executeImpl",
value: function(e, t) {

    var n = HSApp.App.getApp(),
    i = [this._selectedFaces[0], e, t],
    a = n.transManager.createRequest(HSFPConstants.RequestType.ApplyToAllWallFacePaper, i);
    this.context.transManager.commit(a)
}
}, {

key: "updateCursorStatus",
value: function(e, t) {

    if (this._mouseStateChangedHandler)
    if (this.canPaint(e, t)) {

        var n = u.MouseStateEnum.Paint;
        this._mouseStateChangedHandler(n)
    } else this._mouseStateChangedHandler(u.MouseStateEnum.Disabled)
}
}, {

key: "canPaint",
value: function(e) {

    return e instanceof HSCore.Model.Face
}
}])
}(c.CmdDecoration);
g.CmdDecorationEx = h
}
