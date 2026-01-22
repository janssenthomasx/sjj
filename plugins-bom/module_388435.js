/**
 * Module: module_388435
 * Original ID: 388435
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.dumpEntity = u,
t.dumpInstanceData = s,
t.dumpParameter = c,
t.loadEntity = function e(t) {

    var a = new o.Entity;
    t.prefix  &&  a.setPrefix(t.prefix);
    a.setInstanceData(p(t.instance)),
    a.setType(l({
    }, t.type)),
t.category  &&  a.setCategory(l({
}, t.category));
t.children  &&  t.children.forEach((function(t) {

    return a.addChild(e(t))
}));
return a
},
t.loadInstanceData = p,
t.loadParameter = d;
var r = n(a(797560)),
o = a(321465);

function i(e, t) {

    var a = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var n = Object.getOwnPropertySymbols(e);
        t  &&  (n = n.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    a.push.apply(a, n)
}
return a
}

function l(e) {

    for (var t = 1; t < arguments.length; t++) {

        var a = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? i(Object(a), !0).forEach((function(t) {

        (0, r.default)(e, t, a[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : i(Object(a)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
}))
}
return e
}

function c(e) {

    return {

        n: e.name,
        v: e.value,
        t: e.type
    }
}

function s(e) {

    return {

        id: e.id,
        parameters: Array.from(e.parameters.values()).map(c)
    }
}

function u(e) {

    var t = {
    };
return ""  ! ==   e.prefix  &&  (t.prefix = e.prefix),
t.children = e.children.map(u),
e.category  &&  (t.category = l({
}, e.category)),
t.type = l({
}, e.type),
t.instance = e.instance  &&  s(e.instance),
t
}

function d(e) {

    return new o.Parameter(e.n, e.v, e.t)
}

function p(e) {

    var t = new o.InstanceData(e.id);
    return e.parameters.forEach((function(e) {

        return t.addParameter(d(e))
    })),
t
}
window.dumpBomData = function(e) {

    return e.getRootEntities().map((function(e) {

        return u(e)
    }))
}
}
