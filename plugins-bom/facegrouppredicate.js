/**
 * Module: FaceGroupPredicate
 * Original ID: 316619
 * Exports: ParameterPredicate, HostRoomPredicate, HostLayerPredicate, FaceGroupPredicate
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParameterPredicate = t.HostRoomPredicate = t.HostLayerPredicate = t.FaceGroupPredicate = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(335778),
u = a(321465),
d = a(893002),
p = a(242448);

function f(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, m() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
var g = t.ParameterPredicate = function(e) {

    function t(e, a, n) {

        var o;
        return (0, r.default)(this, t),
        (o = f(this, t)).paramName = e,
        o.targetValue = a,
        o.compare = n,
        o
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "execute",
        value: function(e) {

            var t = e.instance.getParameter(this.paramName);
            return !!t  &&  (this.compare ? this.compare : (0, d.getCompareByDataType)(t.type))(t.value, this.targetValue)
        }
}])
}(s.Predicate);
t.HostRoomPredicate = function(e) {

    function t(e) {

        var a;
        return (0, r.default)(this, t),
        (a = f(this, t, [p.ParameterNames.roomId, e, (0, d.getCompareByDataType)(u.DataType.String)])).roomId = e,
        a
    }
return (0, c.default)(t, e),
(0, o.default)(t)
}(g),
t.HostLayerPredicate = function(e) {

    function t(e) {

        var a;
        return (0, r.default)(this, t),
        (a = f(this, t, [p.ParameterNames.layerId, e, (0, d.getCompareByDataType)(u.DataType.String)])).layerId = e,
        a
    }
return (0, c.default)(t, e),
(0, o.default)(t)
}(g),
t.FaceGroupPredicate = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t, ["faceGroupId", void 0, function(e, t) {

                return !!e
            }])
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(g)
}
