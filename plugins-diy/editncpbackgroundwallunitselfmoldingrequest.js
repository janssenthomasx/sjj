/**
 * Module: EditNCPBackgroundWallUnitSelfMoldingRequest
 * Original ID: 999673
 * Exports: EditNCPBackgroundWallUnitSelfMoldingRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditNCPBackgroundWallUnitSelfMoldingRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
d = n(815362),
u = n(635589);

function p(e, t, n) {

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
t.EditNCPBackgroundWallUnitSelfMoldingRequest = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = p(this, t))._content = void 0,
        i._msg = void 0,
        i._param = void 0,
        i._content = e,
        i._msg = n,
        i._param = a,
        i
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "doRequest",
        value: function() {

            switch (this._msg) {

                case "onSelfMoldingOpen":
                this._content.generateSelfMolding(this._param.moldingInfo, this._param.meta), this.autoAdaptBySelfMolding(this._msg, this._param.moldingType);
                break;
                case "onSelfMoldingClose":
                this.autoAdaptBySelfMolding(this._msg, this._param.moldingType), this._content.clearSelfMoldingByType(this._param.moldingType);
                break;
                case "onSelfMoldingReplaceProfile":
                case "onSelfMoldingReplaceMaterial":
                this._content.generateSelfMolding(this._param.moldingInfo, this._param.meta);
                break;
                case "onSelfMoldingReset":
                this._content.clearSelfMoldingByType("left"), this._content.clearSelfMoldingByType("right")
            }
    }
}, {

key: "onCommit",
value: function() {

    this.doRequest(), f(t, "onCommit", this, 3)([])
}
}, {

key: "autoAdaptBySelfMolding",
value: function(e, t) {

    var n = this,
    a = u.HSCore.Util.Layer.getEntityLayer(n._content);
    if (a) {

        var o;
        if ("onSelfMoldingOpen"   == =  e) o = !0;
        else {

            if ("onSelfMoldingClose"  ! ==   e) return;
            o = !1
        }
    var i = .001,
    r = function(e, t, a) {

        var o, r, l = 0,
        s = e   == =  n._content ? e.outline : e.getOutlineIncludeMolding(),
        c = t   == =  n._content ? t.outline : t.getOutlineIncludeMolding();
        if ("left"   == =  a ? (o = new d.Line2d(s[3], s[0]), r = new d.Line2d(c[1], c[2])) : (o = new d.Line2d(s[1], s[2]), r = new d.Line2d(c[3], c[0])), 0  ! ==   r.side(o.getMidPt(), i)) {

            var u = d.MathAlg.CalculateDistance.pointToCurve2dSigned(o.getStartPt(), r);
            Math.abs(u) > i  &&  (l = u)
        }
    return l
},
l = [];
a.forEachContent((function(e) {

    e instanceof u.HSCore.Model.NCPBackgroundWallUnit  &&  e.host   == =  n._content.host  &&  e  ! ==   n._content  &&  (r(n._content, e, t)  >=  0  &&  l.push(e))
})), l.sort((function(e, t) {

return new d.Vector2(n._content).distanceTo(new d.Vector2(e)) - new d.Vector2(n._content).distanceTo(new d.Vector2(t))
})), l.forEach((function(e, a) {

var s;
s = 0   == =  a ? n._content : l[a - 1];
var c, p = r(s, e, t),
g = n._content.findSelfMoldingByType(t).parameters.offset / 1e3,
f = 0;
(o ? p  >=  0 ? p < g  &&  (f = g - p) : f = Math.abs(p) < g ? Math.abs(p) : g : p > 0 ? u.HSCore.Util.Math.nearlyEquals(p, g, i) ? f = g : p < g  &&  (f = p) : f = g, 0  ! ==   f)  &&  ((c = "left"   == =  t ? new d.Vector2(o ? -f : f, 0) : new d.Vector2(o ? f : -f, 0)).rotate({

    x: 0,
    y: 0
}, -THREE.Math.degToRad(n._content.rotation  ||  0)), e.x = e.x + c.x, e.y = e.y + c.y);
e.refreshBoundInternal()
})), this._content.dirtyPosition()
}
}
}, {

key: "onUndo",
value: function() {

    f(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    f(t, "onRedo", this, 3)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ParametricBackgroundWallUnit
}
}, {

key: "getDescription",
value: function() {

    switch (this._msg) {

        case "onSelfMoldingOpen":
        return this._param  &&  this._param.moldingType ? "left"   == =  this._param.moldingType ? "开启参数化背景墙单元左侧线条" : "开启参数化背景墙单元右侧线条" : "开启参数化背景墙单元左右线条";
        case "onSelfMoldingClose":
        return this._param  &&  this._param.moldingType ? "left"   == =  this._param.moldingType ? "关闭参数化背景墙单元左侧线条" : "关闭参数化背景墙单元右侧线条" : "关闭参数化背景墙单元左右线条";
        case "onSelfMoldingReplaceProfile":
        return this._param  &&  this._param.moldingType ? "left"   == =  this._param.moldingType ? "替换参数化背景墙单元左侧线条样式" : "替换参数化背景墙单元右侧线条样式" : "替换参数化背景墙单元左右线条样式";
        case "onSelfMoldingReplaceMaterial":
        return this._param  &&  this._param.moldingType ? "left"   == =  this._param.moldingType ? "替换参数化背景墙单元左侧线条材质" : "替换参数化背景墙单元右侧线条材质" : "替换参数化背景墙单元左右线条材质";
        case "onSelfMoldingReset":
        return "参数化背景墙单元左右线条恢复默认";
        default:
        return "编辑参数化背景墙单元左右线条"
    }
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
