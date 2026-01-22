/**
 * Module: SoftContentStrategy
 * Original ID: 322517
 * Exports: SoftContentStrategy
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SoftContentStrategy = void 0;
var r = n(a(420799)),
o = n(a(684190)),
i = n(a(999944)),
l = n(a(126007)),
c = n(a(474653)),
s = n(a(690294)),
u = a(84868),
d = a(71192),
p = a(635589);

function f(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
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
t.SoftContentStrategy = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = f(this, t))._handleManualCombinationModel = function(t) {

            var a = t.members,
            n = t.strategies,
            r = t.customizedProductsInfo,
            o = t.instanceId,
            i = e._getMembers({

                members: a,
                strategies: n,
                customizedProductsInfo: r
            }),
        l = i.items,
        c = i.hasDecorativeContents,
        s = i.reason;
        return c ? {

            items: [],
            hasDecorativeContents: c,
            reason: s
        } : l.find((function(e) {

        return e   == =  o
    })) ? {

    items: l,
    hasDecorativeContents: c,
    reason: s
} : {

items: [],
hasDecorativeContents: c
}
},
e._getMembers = function(t) {

    for (var a, n, o = t.members, i = t.strategies, l = t.customizedProductsInfo, c = [], s = HSApp.Util.Recommend.getDecorativeContentsEnum(), u = function() {

        var t = o[f];
        if (t.members) {

            var n = e._getMembers({

                members: t.members,
                strategies: i,
                customizedProductsInfo: l
            }),
        u = n.items,
        m = n.hasDecorativeContents;
        if (m) return {

            v: {

                items: [],
                hasDecorativeContents: m
            }
    };
u.push.apply(u, (0, r.default)(u))
} else if (t.isCustomModel  &&  i  &&  l) {

a  ||  (a = i.find((function(e) {

    return e instanceof d.CustomizeContentStrategy
})));
var g = a.getFlatEntityIdsByCustomizedProductsInfo(t.entityId, l);
if (g.reason) return {

    v: {

        items: [],
        hasDecorativeContents: !1,
        reason: g.reason
    }
};
c.push.apply(c, (0, r.default)(g.flatEntityIds))
} else {

if (t.type) {

    var h = new p.HSCatalog.ContentType(t.type);
    if (s.some((function(e) {

        return h.isTypeOf(e)
    }))) return {

    v: {

        items: [],
        hasDecorativeContents: !0
    }
}
}
c.push(t.entityId)
}
}, f = 0; f < o.length; f++)
if (n = u()) return n.v;
return {

    items: c,
    hasDecorativeContents: !1
}
},
e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "getFlatEntityIdsAndCategory",
        value: function(e) {

            for (var t = [], a = e.instanceId, n = e.room, o = e.strategies, i = [].concat((0, r.default)(n.furniture_info), (0, r.default)(n.decorate_info)), l = n.customizedProducts_info, c = 0; c < i.length; c++) {

                var s = i[c];
                if (s.entityId   == =  a)
                if (s.members) {

                    var u = this._getMembers({

                        members: s.members
                    }).items;
                t.push.apply(t, (0, r.default)(u))
            } else t.push(s.entityId);
        else if (s.members) {

            var d = this._handleManualCombinationModel({

                members: s.members,
                strategies: o,
                customizedProductsInfo: l,
                instanceId: a
            }),
        p = d.items,
        f = d.hasDecorativeContents,
        m = d.reason;
        if (f  ||  m) return {

            flatEntityIds: [],
            reason: m
        };
    t.push.apply(t, (0, r.default)(p))
}
if (t.length > 0) break
}
return {

    flatEntityIds: t
}
}
}])
}(u.Strategy)
}
