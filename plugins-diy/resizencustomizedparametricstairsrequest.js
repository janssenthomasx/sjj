/**
 * Module: ResizeNCustomizedParametricStairsRequest
 * Original ID: 650545
 * Exports: ResizeNCustomizedParametricStairsRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ResizeNCustomizedParametricStairsRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
d = n(635589);

function u(e, t, n) {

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
t.ResizeNCustomizedParametricStairsRequest = function(e) {

    function t(e, n, a) {

        var i;
        (0, o.default)(this, t),
        (i = u(this, t))._content = void 0,
        i._oldParam = {
        },
    i._newParam = {
    },
i._oldPos = void 0,
i._newPos = void 0,
i._content = e;
var r = i._calcParam(a);
return i._oldParam = r.oldParam,
i._newParam = r.newParam,
i._oldPos = n,
i._newPos = {

    x: e.x,
    y: e.y,
    z: e.z
},
i
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_calcParam",
        value: function(e) {

            var t = this,
            n = this._content,
            a = n.XScale,
            o = n.YScale,
            i = n.ZScale,
            r = this._content.getPropertyMap(),
            l = {
            },
        s = {
        };
    return [{

            scaleValue: a,
            scaleKey: "XScale",
            key: d.HSCore.Model.ParametricStairPropertyTypeEnum.WIDTH
        }, {

        scaleValue: o,
        scaleKey: "YScale",
        key: d.HSCore.Model.ParametricStairPropertyTypeEnum.LENGTH
    }, {

    scaleValue: i,
    scaleKey: "ZScale",
    key: d.HSCore.Model.ParametricStairPropertyTypeEnum.HEIGHT
}].forEach((function(n) {

var a = r.get(n.key);
if (1  ! ==   n.scaleValue  &&  void 0  ! ==   a) {

    var o = a.value;
    l[n.key] = o, e  &&  void 0  ! ==   e.value ? s[n.key] = 1e3 * e.value : s[n.key] = "ZScale"   == =  n.scaleKey ? 1e3 * t._content.ZSize : o * n.scaleValue
} else if (e  &&  void 0  ! ==   e.value  &&  t._getPropKeyByType(e.type)   == =  n.key) {

var i = a.value;
l[n.key] = i, s[n.key] = 1e3 * e.value
}
})), {

oldParam: l,
newParam: s
}
}
}, {

key: "_getPropKeyByType",
value: function(e) {

    return "x"   == =  e ? d.HSCore.Model.ParametricStairPropertyTypeEnum.WIDTH : "y"   == =  e ? d.HSCore.Model.ParametricStairPropertyTypeEnum.LENGTH : d.HSCore.Model.ParametricStairPropertyTypeEnum.HEIGHT
}
}, {

key: "onCommit",
value: function() {

    var e, n, a, o, i;
    return this._content.x = this._newPos.x, this._content.y = this._newPos.y, this._content.setParamsToStairs(this._newParam), (e = t, n = "onCommit", a = this, o = 3, i = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(a, e)
    } : i)([]), this._content
}
}, {

key: "onUndo",
value: function() {

    this._content.x = this._oldPos.x, this._content.y = this._oldPos.y, this._content.setParamsToStairs(this._oldParam)
}
}, {

key: "onRedo",
value: function() {

    this._content.x = this._newPos.x, this._content.y = this._newPos.y, this._content.setParamsToStairs(this._newParam)
}
}, {

key: "canTransactField",
value: function() {

    return !1
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ParametricModel
}
}, {

key: "getDescription",
value: function() {

    return "修改参数化楼梯尺寸"
}
}])
}(d.HSCore.Transaction.Request)
}
