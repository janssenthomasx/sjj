/**
 * Module: module_263151
 * Original ID: 263151
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.formatNumberPoints = void 0,
t.genBom3DataFromGroup = function(e, t, a) {

    return e.has(t) ? e.get(t).map((function(e) {

        return a.buildBom3Data(e)
    })) : []
},
t.genContentsInfo = function(e) {

    return (0, c.groupBy)(e, (function(e) {

        return e.category  &&  e.category.seekId
    })).map((function(e) {

    var t = {
    },
a = m(e.entities[0]);
return t.type = a.type, t.category = a.category, t.count = e.entities.length, t.instances = e.entities.map((function(e) {

    return m(e, {

        ignoreType: !0,
        ignoreCategory: !0
    }).instance
})), t
}))
},
t.getPathToXY = function(e, t) {

    var a = [];
    return (t ? l.HSPaveSDK.ClipperService.ins.clip(e, t, l.HSPaveSDK.ClipMode.Inter) : e).forEach((function(e) {

        var t = l.HSPaveSDK.MathService.ins.getVectorsFromCurves(e.outer).map((function(e) {

            return e.data
        })),
    n = e.holes.map((function(e) {

        return l.HSPaveSDK.MathService.ins.getVectorsFromCurves(e).map((function(e) {

            return e.data
        }))
}));
a.push({

    outer: t,
    holes: n
})
})),
a
},
t.setObjectParameterValues = f,
t.turnEntityToBom3Entity = m,
t.turnEntityToBom3EntityPre = g,
t.turnPaveEntityToBom3Data = function(e, t) {

    var a = [],
    n = [];
    return e.forEach((function(e) {

        if (e.type.classType   == =  l.HSPaveSDK.BomClassType[l.HSPaveSDK.WaterJetTileComp.Type]) {

            var o = t.buildBom3Data(e);
            o  &&  n.push.apply(n, (0, r.default)(o))
        } else {

        var i = g(e),
        c = [];
        e.traverse((function(e) {

            var a = t.buildBom3Data(e);
            return !!a  &&  (c.push.apply(c, (0, r.default)(a)), !0)
        })), a.push({

        entity: i,
        regions: c
    })
}
})),
{

    sketches: a,
    waterJets: n
}
};
var r = n(a(420799)),
o = n(a(797560)),
i = a(242448),
l = a(635589),
c = a(687077),
s = a(919367);

function u(e, t) {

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

function d(e) {

    for (var t = 1; t < arguments.length; t++) {

        var a = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? u(Object(a), !0).forEach((function(t) {

        (0, o.default)(e, t, a[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : u(Object(a)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
}))
}
return e
}

function p(e, t, a, n, r) {

    r  &&  (a.instance.getParameterValue(n)  ||  console.error("读取缺少对应的参数", n, t, a, e));
    var o = a.instance.getParameterValue(n);
    void 0  ! ==   o  &&  (e[t] = o)
}

function f(e, t, a) {

    var n = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
    for (var r in a) {

        p(e, a[r], t, r, n)
    }
}

function m(e, t) {

    var a = {
    };
a.instance = {

    id: e.getInstanceId()
},
f(a.instance, e, (0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)({
}, i.ParameterNames.parentId, "parentId"), i.ParameterNames.center, "center"), i.ParameterNames.rotation, "rotation"), i.ParameterNames.scale, "scale"), i.ParameterNames.size, "size"), i.ParameterNames.path, "path"), i.ParameterNames.area, "area"));
var n = t  &&  t.ignoreType,
r = t  &&  t.ignoreCategory;
return n  ||  (a.type = d({
}, e.type)),
r  ||  (e.category ? a.category = d({
}, e.category) : a.category = {
}),
a
}

function g(e) {

    var t = m(e);
    return t.instance.id = e.getId(),
    t.instance.parentId = "".concat(e.prefix).concat(t.instance.parentId),
    t
}
t.formatNumberPoints = function(e) {

    return s.Utils.formatNumberPoints(e)
}
}
