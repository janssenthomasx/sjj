/**
 * Module: ScaleNCustomizedParametricStairsRequest
 * Original ID: 971639
 * Exports: ScaleNCustomizedParametricStairsRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ScaleNCustomizedParametricStairsRequest = void 0;
var o = a(n(416996)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(713688)),
d = a(n(690294)),
u = n(635589);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.ScaleNCustomizedParametricStairsRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, i.default)(this, t),
        (a = p(this, t))._content = void 0,
        a._param = void 0,
        a._content = e,
        a._param = n,
        a
    }
return (0, d.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, a, i, r, l = this,
            d = this._content.getPropertyMap();
            return [{

                    paramKey: "x",
                    scaleKey: "XScale",
                    key: u.HSCore.Model.ParametricStairPropertyTypeEnum.WIDTH
                }, {

                paramKey: "y",
                scaleKey: "YScale",
                key: u.HSCore.Model.ParametricStairPropertyTypeEnum.LENGTH
            }, {

            paramKey: "z",
            scaleKey: "ZScale",
            key: u.HSCore.Model.ParametricStairPropertyTypeEnum.HEIGHT
        }].forEach((function(e) {

    var t = d.get(e.key);
    if (void 0  ! ==   t  &&  void 0  ! ==   l._param[e.paramKey]) {

        var n = t.value,
        a = 1e3 * l._param[e.paramKey],
        i = t.minMax  ||  [],
        r = (0, o.default)(i, 2),
        s = r[0],
        c = r[1];
        void 0  ! ==   s  &&  void 0  ! ==   c  &&  (a < s ? a = s : a > c  &&  (a = c)), l._content[e.scaleKey] = a / n
    }
})), (e = t, n = "onCommit", a = this, i = 3, r = (0, c.default)((0, s.default)(1 & i ? e.prototype : e), n, a), 2 & i  &&  "function"  ==  typeof r ? function(e) {

return r.apply(a, e)
} : r)([]), this._content
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "修改楼梯模型大小"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
