/**
 * Module: DoorEntity
 * Original ID: 403955
 * Exports: DoorEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DoorEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294)),
u = a(87301),
d = a(321465);

function p(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, f() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.DoorEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        p(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "getInstanceData",
        value: function(e) {

            var a, n, r, o, i, s = (a = t, n = "getInstanceData", r = this, o = 3, i = (0, c.default)((0, l.default)(1 & o ? a.prototype : a), n, r), 2 & o  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(r, e)
            } : i)([e]);
        return e.isDoorStoneMaterialEnabled()  &&  s.addParameter(new d.Parameter("stoneFaceId", e.getDoorStoneFace().id, d.DataType.String)), s
    }
}])
}(u.OpeningEntity)
}
