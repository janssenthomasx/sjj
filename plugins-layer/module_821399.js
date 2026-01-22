/**
 * Module: module_821399
 * Original ID: 821399
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.strategies = void 0;
var i = n(635589),
a = n(660483),
r = n(822618),
o = n(905402),
s = n(94565),
l = n(423994),
u = n(508763),
c = n(230269),
d = n(533289),
p = n(682857),
f = n(546342),
h = {

    name: "auxiliary",
    isApplied: function(e) {

        return e[0] instanceof i.HSCore.Model.AuxiliaryLine
    },
getItems: function(e) {

    return [(0, c.getDeleteItem)(e)]
}
};
t.strategies = [d.ParametricContentBase,
    u.meshContent,
    u.tpzz,
    o.face,
    s.wainScot,
    s.customizedModel,
    s.customizedPMInstanceModel,
    a.molding,
    h,
    r.hole,
    r.NCustomizedStructure,
    p.NCustomizedParametricRoof,
    f.NCustomizedParametricStairs,
    r.wall,
    r.parametricOpening,
    r.opening,
    l.softCloth,
    l.group,
    l.content]
}
