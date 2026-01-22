/**
 * Module: OptionTypeEnum
 * Original ID: 934901
 * Exports: TransformInHardDecorationRequest, OptionTypeEnum
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TransformInHardDecorationRequest = t.OptionTypeEnum = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(815362),
p = n(635589);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}

function f(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var m = t.OptionTypeEnum = function(e) {

    return e.Translate = "translate",
    e.TransformAlone = "transformAlone",
    e.MultipleScale = "multipleScale",
    e.ReplaceParent = "replaceParent",
    e.ReplaceHost = "replaceHost",
    e
}({
});
t.TransformInHardDecorationRequest = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t))._moveEntities = void 0,
        n._moveEntities = e,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            return this._updateContent(), f(t, "onCommit", this, 3)([])
        }
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case m.Translate:
        return n.offset  &&  this._moveContent(n.offset), !0;
        case m.TransformAlone:
        return n.trans  &&  this._transFormContent(n.trans), !0;
        case m.MultipleScale:
        return n.center  &&  n.scale  &&  this._scaleMultiContents(n.center, n.scale), !0;
        case m.ReplaceParent:
        return n.parentLayer  &&  this._replaceParent(n.parentLayer), !0;
        case m.ReplaceHost:
        return n.host  &&  this._replaceHost(n.host), !0;
        default:
        return f(t, "onReceive", this, 3)([e, n])
    }
}
}, {

key: "_moveContent",
value: function(e) {

    var t = this;
    this._moveEntities.forEach((function(n) {

        return t._setPosition(n.content, n.position.added(e))
    }))
}
}, {

key: "_scaleMultiContents",
value: function(e, t) {

    var n = this._moveEntities.map((function(e) {

        return e.content
    }));
p.HSCore.Util.NCPBackgroundWallBase.resizeParametricWalls(n, e, t)
}
}, {

key: "_transFormContent",
value: function(e) {

    var t = this;
    e.forEach((function(e) {

        var n = t._moveEntities.find((function(t) {

            return t.content   == =  e.content
        }));
    n  &&  (e.scale  &&  t._setScale(n.content, e.scale), e.rotation  &&  t._setRotation(n.content, e.rotation), e.position  &&  t._setPosition(n.content, e.position))
}))
}
}, {

key: "_replaceParent",
value: function(e) {

    this._moveEntities.forEach((function(t) {

        t.content.replaceParent  &&  t.content.replaceParent(e)
    }))
}
}, {

key: "_replaceHost",
value: function(e) {

    this._moveEntities.forEach((function(t) {

        t.content.getHost()  !=  e  &&  t.content.assignTo  &&  t.content.assignTo(e)
    }))
}
}, {

key: "_setPosition",
value: function(e, t) {

    u.MathUtil.isNearlyEqual(e.x, t.x)  ||  (e.x = t.x), u.MathUtil.isNearlyEqual(e.y, t.y)  ||  (e.y = t.y), u.MathUtil.isNearlyEqual(e.z, t.z)  ||  (e.z = t.z)
}
}, {

key: "_setScale",
value: function(e, t) {

    u.MathUtil.isNearlyEqual(e.XScale, t.x)  ||  (e.XScale = t.x), u.MathUtil.isNearlyEqual(e.YScale, t.y)  ||  (e.YScale = t.y), u.MathUtil.isNearlyEqual(e.ZScale, t.z)  ||  (e.ZScale = t.z)
}
}, {

key: "_setRotation",
value: function(e, t) {

    u.MathUtil.isNearlyEqual(e.XRotation, t.x)  ||  (e.XRotation = t.x), u.MathUtil.isNearlyEqual(e.YRotation, t.y)  ||  (e.YRotation = t.y), u.MathUtil.isNearlyEqual(e.ZRotation, t.z)  ||  (e.ZRotation = t.z)
}
}, {

key: "_updateContent",
value: function() {

    this._moveEntities.forEach((function(e) {

        var t = e.content;
        t instanceof p.HSCore.Model.NCPBackgroundWallBase  &&  (u.MathUtil.isNearlyEqual(e.scale.x, e.content.XScale)  &&  u.MathUtil.isNearlyEqual(e.scale.y, e.content.YScale)  &&  u.MathUtil.isNearlyEqual(e.scale.z, e.content.ZScale) ? (t.dirtyClipGeometry(), t.dirtyChildModels(!0, !1, !0)) : t.initBySize())
    })), this._updateWallFaceAssemblyBound()
}
}, {

key: "_updateWallFaceAssemblyBound",
value: function() {

    var e = new Set,
    t = new p.HSCore.Model.WallFaceAssemblyDecorator;
    this._moveEntities.forEach((function(n) {

        var a = t.getWallFaceAssemblyParent(n.content);
        a  &&  e.add(a)
    })), e.forEach((function(e) {

    e.dirtyPosition(), e.bound
}))
}
}, {

key: "undo",
value: function() {

    f(t, "undo", this, 3)([]), this._updateWallFaceAssemblyBound()
}
}, {

key: "redo",
value: function() {

    f(t, "redo", this, 3)([]), this._updateWallFaceAssemblyBound()
}
}, {

key: "getDescription",
value: function() {

    return "移动硬装物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(p.HSCore.Transaction.Common.StateRequest)
}
