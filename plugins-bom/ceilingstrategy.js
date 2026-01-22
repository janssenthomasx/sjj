/**
 * Module: CeilingStrategy
 * Original ID: 626419
 * Exports: CeilingStrategy
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CeilingStrategy = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(84868),
u = a(759055);

function d(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.CeilingStrategy = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "getFlatEntityIdsAndCategory",
        value: function(e) {

            for (var t, a, n = e.instanceId, r = e.room, o = {

                flatEntityIds: [],
                category: void 0
            }, i = (null   == =  (t = r.ceiling_info)  ||  void 0   == =  t ? void 0 : t.ceilings)  ||  [], l = (null   == =  (a = r.ceiling_info)  ||  void 0   == =  a ? void 0 : a.model_ceiling_info)  ||  [], c = 0; c < i.length; c++) {

            var s = i[c];
            if (s.id   == =  n) return o.flatEntityIds.push(s.id), o.category = u.ENUM_SINGLE_SELECT_CATEGORY.Ceiling, o
        }
    for (var d = 0; d < l.length; d++) {

        var p = l[d];
        if (p.id   == =  n) return o.flatEntityIds.push(p.id), o.category = u.ENUM_SINGLE_SELECT_CATEGORY.Ceiling, o
    }
return o
}
}])
}(s.Strategy)
}
