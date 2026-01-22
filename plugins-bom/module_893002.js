/**
 * Module: module_893002
 * Original ID: 893002
 */

(e, t, a) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getCompareByDataType = function(e) {

    if (e   == =  n.DataType.Int  ||  e   == =  n.DataType.String  ||  e   == =  n.DataType.Boolean  ||  e   == =  n.DataType.Unknown) return o;
    if (e   == =  n.DataType.Number) return s;
    if (e   == =  n.DataType.ArrayPoint2D) return l;
    if (e   == =  n.DataType.ArrayPoint3D) return c;
    if (e   == =  n.DataType.NumberArray) return i;
    throw new Error("其他的暂未实现")
};
var n = a(321465),
r = a(815362);

function o(e, t) {

    return e   == =  t
}

function i(e, t, a) {

    if (_.isUndefined(a)) {

        if (e.length  ! ==   t.length) return !1;
        a = e.length
    }
if (e.length  >=  a  &&  t.length  >=  a) {

    for (var n = 0; n < a; n++)
    if (!r.MathUtil.isNearlyEqual(e[n], t[n])) return !1;
    return !0
}
return !1
}

function l(e, t) {

    return i(e, t, 2)
}

function c(e, t) {

    return i(e, t, 3)
}

function s(e, t) {

    return r.MathUtil.isNearlyEqual(e, t)
}
}
