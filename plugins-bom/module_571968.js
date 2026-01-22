/**
 * Module: module_571968
 * Original ID: 571968
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = n(a(796219)),
    o = n(a(751224)),
    i = n(a(684190)),
    l = n(a(999944)),
    c = n(a(126007)),
    s = n(a(474653)),
    u = n(a(713688)),
    d = n(a(690294)),
    p = a(208816),
    f = a(46982),
    m = a(284957),
    g = a(739824),
    h = a(388435),
    y = a(340067),
    v = a(919367),
    b = a(760002),
    _ = a(889726),
    C = a(431038);

    function S(e, t, a) {

        return t = (0, s.default)(t),
        (0, c.default)(e, P() ? Reflect.construct(t, a  ||  [], (0, s.default)(e).constructor) : t.apply(e, a))
    }

function P() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (P = function() {

    return !!e
})()
}
a(693556),
a(29576),
a(83207),
a(994419),
a(413011),
a(359202),
a(536185),
a(391544);
var k = function(e) {

    function t() {

        return (0, i.default)(this, t),
        S(this, t, [{

                name: "bom serivce plugin",
                description: "calculate geometry properties from entity",
                dependencies: []
            }])
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "onActive",
        value: function(e, a) {

            var n, r, o, i, l;
            (n = t, r = "onActive", o = this, i = 3, l = (0, u.default)((0, s.default)(1 & i ? n.prototype : n), r, o), 2 & i  &&  "function"  ==  typeof l ? function(e) {

                return l.apply(o, e)
            } : l)([e, a])
    }
}, {

key: "process",
value: (T = (0, o.default)(r.default.mark((function e() {

    var t, a, n;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, C.resourceManager.init();
            case 1:
            return e.next = 2, (0, p.generateSeekMateMap)();
            case 2:
            return t = e.sent, y.metaDataUtil.setMateMap(t), a = {

                pave: {

                    isPatternAdaptiveMaterialSize: !0
                }
        }, e.next = 3, (0, p.generateBomData)(a);
    case 3:
    return n = e.sent, e.abrupt("return", (0, f.bomDataToBom3)(n));
    case 4:
    case "end":
    return e.stop()
}
}), e)
}))), function() {

return T.apply(this, arguments)
})
}, {

key: "processOneEntity",
value: (w = (0, o.default)(r.default.mark((function e(t) {

    var a;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return a = _.CustomizationEntityFactory.createEntity(t.Class, t), e.abrupt("return", new Promise((function(e) {

                e(a)
            })));
        case 1:
        case "end":
        return e.stop()
    }
}), e)
}))), function(e) {

return w.apply(this, arguments)
})
}, {

key: "processBom2",
value: (k = (0, o.default)(r.default.mark((function e(t) {

    var a, n, o, i, l;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return v.Utils.isGetObstaclePath = null   == =  (a = null  ==  t ? void 0 : t.isGetObstaclePath)  ||  void 0   == =  a  ||  a, n = HSApp.App.getApp().appParams.locale, e.next = 1, C.resourceManager.init(n);
            case 1:
            return e.next = 2, (0, p.generateSeekMateMap)();
            case 2:
            return o = e.sent, y.metaDataUtil.setMateMap(o), e.next = 3, (0, p.generateBomData)();
            case 3:
            return i = e.sent, e.next = 4, (0, m.bomDataToBom2)(i, {

                filterOptions: t,
                lang: n
            });
        case 4:
        return l = e.sent, e.abrupt("return", l);
        case 5:
        case "end":
        return e.stop()
    }
}), e)
}))), function(e) {

return k.apply(this, arguments)
})
}, {

key: "getBom2Data",
value: (P = (0, o.default)(r.default.mark((function e(t, a, n, o) {

    var i, l;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, C.resourceManager.init(null  ==  o ? void 0 : o.lang);
            case 1:
            return e.next = 2, (0, p.generateSeekMateMap)();
            case 2:
            return i = e.sent, y.metaDataUtil.setMateMap(i), e.next = 3, (0, p.generateBomData)();
            case 3:
            return l = e.sent, e.next = 4, (0, m.getBom2Data)(l, t, n, o);
            case 4:
            return e.abrupt("return", e.sent);
            case 5:
            case "end":
            return e.stop()
        }
}), e)
}))), function(e, t, a, n) {

return P.apply(this, arguments)
})
}, {

key: "processBom2WithStatus",
value: (c = (0, o.default)(r.default.mark((function e() {

    var t, a, n;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, C.resourceManager.init();
            case 1:
            return e.next = 2, (0, p.generateSeekMateMap)();
            case 2:
            return t = e.sent, y.metaDataUtil.setMateMap(t), e.next = 3, (0, p.generateBomData)();
            case 3:
            return a = e.sent, e.next = 4, (0, m.bomDataToBom2WithStatus)(a);
            case 4:
            return n = e.sent, e.abrupt("return", n);
            case 5:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return c.apply(this, arguments)
})
}, {

key: "processBom4",
value: (n = (0, o.default)(r.default.mark((function e(t, a) {

    var n, o, i;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return v.Utils.isGetObstaclePath = null   == =  (n = null  ==  a ? void 0 : a.isGetObstaclePath)  ||  void 0   == =  n  ||  n, e.next = 1, C.resourceManager.init();
            case 1:
            return e.next = 2, (0, p.generateSeekMateMap)();
            case 2:
            return o = e.sent, y.metaDataUtil.setMateMap(o), e.next = 3, (0, p.generateBomData)();
            case 3:
            return i = e.sent, e.abrupt("return", i);
            case 4:
            case "end":
            return e.stop()
        }
}), e)
}))), function(e, t) {

return n.apply(this, arguments)
})
}, {

key: "processBom4Json",
value: (a = (0, o.default)(r.default.mark((function e() {

    var t, a, n = this;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, C.resourceManager.init();
            case 1:
            return e.next = 2, (0, p.generateSeekMateMap)();
            case 2:
            return t = e.sent, y.metaDataUtil.setMateMap(t), e.next = 3, (0, p.generateBomData)().then((function(e) {

                return e.getRootEntities().map((function(e) {

                    return n.dumpEntity(e)
                }))
        }));
    case 3:
    return a = e.sent, e.abrupt("return", a);
    case 4:
    case "end":
    return e.stop()
}
}), e)
}))), function() {

return a.apply(this, arguments)
})
}, {

key: "bomDataToBom3",
value: function(e) {

    return (0, f.bomDataToBom3)(e)
}
}, {

key: "setDubugEnv",
value: function(e) {

    g.BomConfig.debugEnv = e
}
}, {

key: "loadEntity",
value: function(e) {

    return (0, h.loadEntity)(e)
}
}, {

key: "dumpEntity",
value: function(e) {

    return (0, h.dumpEntity)(e)
}
}, {

key: "processHouseModeling",
value: function() {

    return (new b.HouseModelingEngine).process()
}
}, {

key: "collectPaintsProductIdsByFace",
value: function(e) {

    return v.Utils.collectPaintsProductIdsByFace(e)
}
}]);
var a,
n,
c,
P,
k,
w,
T
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.BomService, k)
}
