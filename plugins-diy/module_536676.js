/**
 * Module: module_536676
 * Original ID: 536676
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));

function c(e, t, n) {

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
var u = ["XLength",
    "YLength",
    "ZLength"],
p = ["XScale",
    "YScale",
    "ZScale"];
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = c(this, t))._content = e,
        a._resizeSpec = a._getResizeSpec(e, n),
        a.MaterialBrushUtil = HSApp.PaintPluginHelper.Util.MaterialBrushUtil,
        a._content instanceof HSCore.Model.CustomizedModel  &&  (a._diyBefores = a.MaterialBrushUtil.getDiyFaceMaterialDump(a._content)),
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            return this._applyResizeSpec(), this._content instanceof HSCore.Model.CustomizedModel  &&  (this._content.refreshFaceMaterial(), this._diyAfters = this.MaterialBrushUtil.getDiyFaceMaterialDump(this._content)), this._content
        }
}, {

key: "onUndo",
value: function() {

    this._applyResizeSpec(), this._diyBefores  &&  this.MaterialBrushUtil.setDiyFaceMaterialDump(this._content, this._diyBefores)
}
}, {

key: "onRedo",
value: function() {

    this._applyResizeSpec(), this._diyAfters  &&  this.MaterialBrushUtil.setDiyFaceMaterialDump(this._content, this._diyAfters)
}
}, {

key: "onCompose",
value: function(e) {

    if (e.type  ! ==   HSFPConstants.RequestType.ResizeCustomizedModel) return !1;
    var t = e.data[0];
    return this._content   == =  t
}
}, {

key: "_getResizeSpec",
value: function(e, t) {

    var n = Object.assign({

        XScale: e.XScale,
        YScale: e.YScale,
        ZScale: e.ZScale
    }, t);
return {

    XLength: e.XLength * n[p[0]],
    YLength: e.YLength * n[p[1]],
    ZLength: e.ZLength * n[p[2]]
}
}
}, {

key: "_applyResizeSpec",
value: function() {

    var e = this._applyResizeSpecForContent(this._content, this._resizeSpec);
    e  &&  (this._resizeSpec = e)
}
}, {

key: "_applyResizeSpecForContent",
value: function(e, t) {

    if (e instanceof HSCore.Model.CustomizedModel) {

        var n = {
        };
    return u.forEach((function(t) {

        n[t] = e[t]
    })), p.forEach((function(t) {

    e[t] = 1
})), e.applyLengths(t[u[0]], t[u[1]], t[u[2]]), n
}
}
}])
}(HSCore.Transaction.Request)
}
