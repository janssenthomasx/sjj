/**
 * Module: module_46982
 * Original ID: 46982
 */

(e, t, a) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.bomDataToBom3 = function(e) {

    var t = new r.B3Context(e),
    a = new l.B3Design(t).buildBom3Data(t.designEntity),
    u = [],
    d = new o.B3Layer(t);
    t.layers.forEach((function(e) {

        u.push(d.buildBom3Data(e))
    }));
var p = t.dbApi.findAll(t.paves, new n.FaceGroupPredicate),
f = new i.B3Pave(t),
m = p.map((function(e) {

    var t = f.buildBom3Data(e);
    return {

        faceIds: e.instance.getParameterValue("faceGroupId").split("-"),
        "2D": t
    }
})),
g = new c.B3Slab(t),
h = t.slabs.map((function(e) {

    return g.buildBom3Data(e)
})),
y = new s.B3Opening(t),
v = t.slabHoles.map((function(e) {

    return y.buildBom3Data(e)
}));
return a.innerArea = u.reduce((function(e, t) {

    return e + t.innerArea  ||  0
}), 0),
a.designArea = u.reduce((function(e, t) {

    return e + t.designArea  ||  0
}), 0),
{

    status: {

        code: -1,
        message: "OK"
    },
data: {

    designInfo: a,
    layers: u,
    slabs: h,
    faceGroups: m,
    slabOpenings: v
}
}
},
t.toBom3 = function() {

    throw new Error
};
var n = a(316619),
r = a(160188),
o = a(250190),
i = a(648125),
l = a(528189),
c = a(53251),
s = a(915847)
}
