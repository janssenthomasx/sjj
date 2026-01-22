/**
 * Module: module_208816
 * Original ID: 208816
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.generateBomData = function(e) {

    return m.apply(this, arguments)
},
t.generateSeekMateMap = function() {

    return g.apply(this, arguments)
},
t.registerProvider = function(e, t) {

    f.registerProvider(e, t)
},
t.registerSeekMateDataHandle = function(e) {

    return f.registerSeekMateDataHandle(e)
};
var r = n(a(796219)),
o = n(a(420799)),
i = n(a(751224)),
l = n(a(684190)),
c = n(a(999944)),
s = a(321465),
u = a(739824);

function d(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return p(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? p(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

a  &&  (e = a);
var n = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return n  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[n++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
l = !1;
return {

    s: function() {

        a = a.call(e)
    },
n: function() {

    var e = a.next();
    return i = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  a.return  ||  a.return()
    } finally {

    if (l) throw o
}
}
}
}

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}
var f = new(function() {

    return (0, c.default)((function e() {

        (0, l.default)(this, e), this.combineProviders = [], this.getSeekMateHandler = void 0
    }), [{

        key: "registerProvider",
        value: function(e, t) {

            var a, n = !1,
            r = d(this.combineProviders);
            try {

                for (r.s(); !(a = r.n()).done;) {

                    var o = a.value;
                    if (o.businessType.type   == =  e.type  &&  o.businessType.subType   == =  e.subType) {

                        o.provider = t, n = !0;
                        break
                    }
            }
    } catch (e) {

    r.e(e)
} finally {

r.f()
}
n  ||  this.combineProviders.push({

    businessType: e,
    provider: t
})
}
}, {

key: "registerSeekMateDataHandle",
value: function(e) {

    this.getSeekMateHandler = e
}
}, {

key: "collectData",
value: function(e) {

    var t, a = [],
    n = d(this.combineProviders);
    try {

        var r = function() {

            var n = t.value;
            try {

                var r = n.provider.collectEntity(e);
                Array.isArray(r) ? a.push(Promise.resolve({

                    businessType: n.businessType,
                    entities: r
                })) : a.push(r.then((function(e) {

                return {

                    businessType: n.businessType,
                    entities: e
                }
        })).catch((function(e) {

        console.error(e);
        var t = "plugin bom4 api collect data error";
        if (HSApp.App.getApp().errorLogger.push(t, {

            errorStack: new Error(t),
            description: t,
            errorInfo: {

                info: e,
                path: {

                    file: "homestyler-tools-web/web/plugin/bom4/sdk/api.ts",
                    functionName: "collectData()"
                }
        }
}), u.BomConfig.debugEnv) throw e;
return []
})))
} catch (e) {

console.error(e);
var o = "plugin bom4 api collect data error";
if (HSApp.App.getApp().errorLogger.push(o, {

    errorStack: new Error(o),
    description: o,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/bom4/sdk/api.ts",
            functionName: "collectData()"
        }
}
}), u.BomConfig.debugEnv) throw e
}
};
for (n.s(); !(t = n.n()).done;) r()
} catch (e) {

n.e(e)
} finally {

n.f()
}
return Promise.all(a)
}
}, {

key: "generateSeekMateMap",
value: (t = (0, i.default)(r.default.mark((function e(t) {

    var a, n, i, l;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            a = [], n = d(this.combineProviders);
            try {

                for (n.s(); !(i = n.n()).done;)(l = i.value).provider.collectSeekIds  &&  a.push.apply(a, (0, o.default)(l.provider.collectSeekIds(t)))
            } catch (e) {

            n.e(e)
        } finally {

        n.f()
    }
return e.next = 1, this.getSeekMateHandler(a);
case 1:
return e.abrupt("return", e.sent);
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function(e) {

return t.apply(this, arguments)
})
}, {

key: "generateBomData",
value: (e = (0, i.default)(r.default.mark((function e(t) {

    var a;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return a = new s.BomData, e.next = 1, this.collectData(t).then((function(e) {

                var t, n = d(e);
                try {

                    for (n.s(); !(t = n.n()).done;) {

                        var r = t.value;
                        a.addBusinessEntities(r.businessType, r.entities)
                    }
            } catch (e) {

            n.e(e)
        } finally {

        n.f()
    }
}));
case 1:
return e.abrupt("return", a);
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function(t) {

return e.apply(this, arguments)
})
}]);
var e, t
}());

function m() {

    return (m = (0, i.default)(r.default.mark((function e(t) {

        var a;
        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, f.generateBomData(t);
                case 1:
                return a = e.sent, e.abrupt("return", a);
                case 2:
                case "end":
                return e.stop()
            }
    }), e)
})))).apply(this, arguments)
}

function g() {

    return (g = (0, i.default)(r.default.mark((function e() {

        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, f.generateSeekMateMap();
                case 1:
                return e.abrupt("return", e.sent);
                case 2:
                case "end":
                return e.stop()
            }
    }), e)
})))).apply(this, arguments)
}
}
