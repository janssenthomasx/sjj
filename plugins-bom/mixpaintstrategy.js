/**
 * Module: MixPaintStrategy
 * Original ID: 276290
 * Exports: MixPaintStrategy
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixPaintStrategy = void 0;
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
t.MixPaintStrategy = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "getFlatEntityIdsAndCategory",
        value: function(e) {

            var t = e.instanceId,
            a = e.room,
            n = t;
            t  &&  t.includes("/")  &&  (n = t.split("/")[0]);
            for (var r = a.pave_info  ||  [], o = 0; o < r.length; o++) {

                if (r[o].faceId   == =  n) return {

                    flatEntityIds: [t],
                    category: u.ENUM_SINGLE_SELECT_CATEGORY.Ceiling
                }
        }
    return {

        flatEntityIds: []
    }
}
}])
}(s.Strategy)
}
