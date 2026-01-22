/**
 * Module: module_335995
 * Original ID: 335995
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n) {

    return c.apply(this, arguments)
},
t.loadHelperPlanesFromObjs = d;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(866289)),
l = n(455494),
s = n(509398);

function c() {

    return (c = (0, i.default)(o.default.mark((function e(t, n, a) {

        var i, c, u, p, g;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, (0, l.loadProduct)();
                case 1:
                if (i = e.sent, !(c = t  ||  s.CabinetStyle.getCabinetStyle()).isEmpty()) {

                    e.next = 3;
                    break
                }
            return e.next = 2, c.loadStyles();
            case 2:
            e.sent;
            case 3:
            return (u = c.getValueByParamId("cabinet_countertop_sinkposition"))  ||  (u = "top"), e.next = 4, d(null, u);
            case 4:
            p = HSApp.App.getApp(), g = p.transManager, (0, r.default)(g, i, c, n, a).forEach((function(e) {

                return g.commit(e)
            }));
        case 5:
        case "end":
        return e.stop()
    }
}), e)
})))).apply(this, arguments)
}

function d(e, t) {

    var n = [];
    return e ? e.forEach((function(e) {

        n = n.concat(u(e))
    })) : HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

    n = n.concat(u(e))
})),
n = Array.from(new Set(n)),
Promise.all(n.map((function(e) {

    return function(e, t) {

        if (!e.metadata.model  ||  !e.metadata.model.objUrl) return Promise.resolve(e);
        var n = t  ||  "top",
        a = {

            top: ["cbnt_snap_plane"],
            middle: ["cbnt_top_plane", "cbnt_snap_plane"],
            bottom: ["cbnt_top_plane", "cbnt_snap_plane"]
        },
    o = a[n];
    o  ||  (o = a.top);
    var i = [];
    if (e.metadata.extension  &&  e.metadata.extension.objInfo  &&  e.metadata.extension.objInfo.planes) {

        if (o.forEach((function(t) {

            e.metadata.extension.objInfo.planes[t]  ||  i.push(t)
        })), 0   == =  i.length) return Promise.resolve(e)
} else o.forEach((function(e) {

i.push(e)
}));
var r = HSCore.Util.Unit.ConvertToMeterFactor[e.metadata.unit],
l = function(t, n) {

    i.includes(t.name)  &&  (e.metadata.extension.objInfo.planes  ||  (e.metadata.extension.objInfo.planes = {
    }), function(e, t, n, a) {

    e[t] = {

        points: []
    }, a = a  ||  1;
for (var o = 0; o < n.length; o  +=  3) e[t].points.push({

    x: n[o] * a,
    y: n[o + 1] * a,
    z: n[o + 2] * a
})
}(e.metadata.extension.objInfo.planes, t.name, t.geometry.vertices, n))
};
if (HSApp  &&  HSApp.Ext  &&  HSApp.Ext.Threejs  &&  HSApp.Ext.Threejs.OBJLoader) {

    var s = new HSApp.Ext.Threejs.OBJLoader;
    return new Promise((function(t) {

        s.loadex(function(e) {

            HSApp.Util.Url.isCrossOriginUrl(e)  &&  (e = HSApp.Util.Url.useCORSProxy(e));
            return e
        }(e.metadata.model.objUrl), (function(n) {

        n.traverse((function(e) {

            return l(e, r)
        })), t(e)
}), null, (function() {

t(e)
}), null, !0)
}))
}
return Promise.resolve(e)
}(e, t)
})))
}

function u(e) {

    var t = [];
    return Object.values(e.contents).forEach((function(e) {

        e.metadata  &&  e.metadata.contentType  &&  e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Sink)  &&  t.push(e)
    })),
t
}
}
