/**
 * Module: EditParametricBackgroundWallIsAutoFitRequest
 * Original ID: 350383
 * Exports: EditParametricBackgroundWallIsAutoFitRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditParametricBackgroundWallIsAutoFitRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(635589),
p = a(n(873185));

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
t.EditParametricBackgroundWallIsAutoFitRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._entity = void 0,
        a._isAutoFit = void 0,
        a._entity = e,
        a._isAutoFit = n,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this.doRequest(), f(t, "onCommit", this, 3)([])
        }
}, {

key: "doRequest",
value: function() {

    var e = p.default.cloneDeep(this._entity.parameters);
    if (this._isAutoFit) {

        var t = e.targetFaceInfo;
        t  &&  (t.outer  &&  Array.isArray(t.outer)  &&  0   == =  t.outer.length ? t = void 0 : t.newOuter  &&  (t.newOuter = void 0))
    }
e.isAutoFit = this._isAutoFit, this._entity.parameters = e, this._entity.isScalable = !this._isAutoFit, this._doAutoFit()
}
}, {

key: "_doAutoFit",
value: function() {

    var e = this._entity.parameters.targetFaceInfo;
    if (e)
    if (this._entity.parameters.isAutoFit) {

        if (!e.outer) return;
        this._entity.initBackgroundWall(e)
    } else this._entity.initBySize()
}
}, {

key: "onUndo",
value: function() {

    f(t, "onUndo", this, 3)([]), this._doAutoFit()
}
}, {

key: "onRedo",
value: function() {

    f(t, "onRedo", this, 3)([]), this._doAutoFit()
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ParametricBackgroundWall
}
}, {

key: "getDescription",
value: function() {

    return "编辑参数化背景墙适配状态"
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
