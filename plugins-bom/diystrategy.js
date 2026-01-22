/**
 * Module: DiyStrategy
 * Original ID: 172906
 * Exports: DiyStrategy
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DiyStrategy = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = a(84868);

function u(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.DiyStrategy = function(e) {

    function t() {

        return (0, r.default)(this, t),
        u(this, t)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "getFlatEntityIdsAndCategory",
        value: function(e) {

            for (var t = e.instanceId, a = e.room.diy_info  ||  [], n = 0; n < a.length; n++) {

                var r = a[n];
                if (r.id   == =  t) return {

                    flatEntityIds: [r.id]
                }
        }
    return {

        flatEntityIds: []
    }
}
}])
}(s.Strategy)
}
