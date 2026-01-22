/**
 * Module: a
 * Original ID: 629764
 * Exports: a, EN_TYPE, EN_SOLVE_RESULT, InnerSpaceSolver
 * Dependencies: F/MM, zyDN, /7QA
 */

(e, t, n) => {

    ! function(e, t) {

        for (var n in t) e[n] = t[n]
    }(t, function(e) {

    var t = {
    };

function n(eN_TYPE) {

    if (t[eN_TYPE]) return t[eN_TYPE].exports;
    var eN_SOLVE_RESULT = t[eN_TYPE] = {

        i: eN_TYPE,
        l: !1,
        exports: {
        }
};
return e[eN_TYPE].call(eN_SOLVE_RESULT.exports, eN_SOLVE_RESULT, eN_SOLVE_RESULT.exports, n), eN_SOLVE_RESULT.l = !0, eN_SOLVE_RESULT.exports
}
return n.m = e, n.c = t, n.d = function(e, t, eN_TYPE) {

    n.eN_TYPE(e, t)  ||  Object.defineProperty(e, t, {

        enumerable: !0,
        get: eN_TYPE
    })
}, n.eN_SOLVE_RESULT = function(e) {

"undefined"  !=  typeof Symbol  &&  Symbol.toStringTag  &&  Object.defineProperty(e, Symbol.toStringTag, {

    value: "Module"
}), Object.defineProperty(e, "__esModule", {

value: !0
})
}, n.t = function(e, t) {

if (1 & t  &&  (e = n(e)), 8 & t) return e;
if (4 & t  &&  "object"  ==  typeof e  &&  e  &&  e.__esModule) return e;
var eN_TYPE = Object.create(null);
if (n.eN_SOLVE_RESULT(eN_TYPE), Object.defineProperty(eN_TYPE, "default", {

    enumerable: !0,
    value: e
}), 2 & t  &&  "string"  !=  typeof e)
for (var eN_SOLVE_RESULT in e) n.d(eN_TYPE, eN_SOLVE_RESULT, function(t) {

    return e[t]
}.bind(null, eN_SOLVE_RESULT));
return eN_TYPE
}, n.n = function(e) {

var t = e  &&  e.__esModule ? function() {

    return e.default
} : function() {

return e
};
return n.d(t, "a", t), t
}, n.eN_TYPE = function(e, t) {

return Object.prototype.hasOwnProperty.call(e, t)
}, n.p = "", n(n.innerSpaceSolver = 0)
}({

"/7QA": function(e, t, n) {

    "use strict";
    n.eN_SOLVE_RESULT(t), n.d(t, "EN_TYPE", (function() {

        return eN_TYPE
    })), n.d(t, "EN_SOLVE_RESULT", (function() {

    return eN_SOLVE_RESULT
})), n.d(t, "InnerSpaceSolver", (function() {

return innerSpaceSolver
}));
var eN_TYPE, eN_SOLVE_RESULT, a = n("F/MM"),
i = n("zyDN");
(function(e) {

    e.EN_FRONT = "front", e.EN_BACK = "back", e.EN_LEFT = "left", e.EN_RIGHT = "right", e.EN_TOP = "top", e.EN_BOTTOM = "bottom"
})(eN_TYPE  ||  (eN_TYPE = {
})),
function(e) {

    e.EN_SUCCESS = "success", e.EN_OVER_CONSTRAINT = "over_constraint", e.EN_LOOP_CONSTRAINT = "loop_constraint"
}(eN_SOLVE_RESULT  ||  (eN_SOLVE_RESULT = {
}));
class innerSpaceSolver {

    constructor() {

        this._bodies = [], this._constraints = []
    }
addBody(e) {

    this._bodies.push(e)
}
addFacesDistanceConstraint(e, t, n) {

    this._constraints.push({

        face1: e,
        face2: t,
        value: n  ||  0
    })
}
solve() {

    return function(e, t, n, eN_TYPE) {

        function eN_SOLVE_RESULT(e) {

            return e instanceof n ? e : new n((function(t) {

                t(e)
            }))
    }
return new(n  ||  (n = Promise))((function(n, a) {

    function i(e) {

        try {

            c(eN_TYPE.next(e))
        } catch (e) {

        a(e)
    }
}

function innerSpaceSolver(e) {

    try {

        c(eN_TYPE.throw(e))
    } catch (e) {

    a(e)
}
}

function c(e) {

    e.done ? n(e.value) : eN_SOLVE_RESULT(e.value).then(i, innerSpaceSolver)
}
c((eN_TYPE = eN_TYPE.apply(e, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

const {

    faceMap: e,
    directGraph: t
} = this._prepareData();
if (!t) return eN_SOLVE_RESULT.EN_LOOP_CONSTRAINT;
for (const n of t.topSorts) {

    const eN_TYPE = t.cstGraph.node(n).geo,
    a = t.cstGraph.inEdges(n),
    i = [];
    a  &&  Array.isArray(a)  &&  a.forEach((e => {

        const n = t.cstGraph.edge(e);
        i.push(n.cst)
    }));
const c = this._solveGroup(e, i, eN_TYPE.cs);
if (c  ! ==   eN_SOLVE_RESULT.EN_SUCCESS) return c;
const l = Array.from(eN_TYPE.bs).map((e => this._bodies.find((t => t.id   == =  e)))),
d = l.filter((t => t.boundFaces.some((t => e.get(this._getFaceKey(t)).isChanged))));
d.forEach((t => {

    var n;
    t.isChanged = !0;
    const eN_TYPE = null   == =  (n = t.matrix)  ||  void 0   == =  n ? void 0 : n.inversed();
    t.boundFaces.forEach((t => {

        const n = e.get(this._getFaceKey(t));
        t.surface = n.absSurf.clone(), eN_TYPE  &&  t.surface.transform(eN_TYPE)
    }))
}));
const u = d.filter((e => e.isPmModel));
(yield innerSpaceSolver.updatePmModels(u)).concat(u).forEach((t => {

    t.innerFaces  &&  t.innerFaces.forEach((n => {

        const eN_TYPE = e.get(this._getFaceKey(n));
        eN_TYPE.absSurf = n.surface.clone(), t.matrix  &&  !t.matrix.isIdentity()  &&  (eN_TYPE.absSurf = n.surface.transformed(t.matrix))
    })), t.boundFaces.forEach((n => {

    const eN_TYPE = e.get(this._getFaceKey(n));
    eN_TYPE.absSurf = n.surface.clone(), t.matrix  &&  !t.matrix.isIdentity()  &&  (eN_TYPE.absSurf = n.surface.transformed(t.matrix))
}))
}))
}
return eN_SOLVE_RESULT.EN_SUCCESS
}))
}
getChangedBodies() {

    return this._bodies.filter((e => e.isChanged  &&  !e.isPmModel))
}
_getFaceKey(e) {

    return `${
        e.bodyId
    }_${
    e.faceId
}`
}
_toGroups(e, t) {

    const n = this._constraints.filter((t => e.get(this._getFaceKey(t.face1)).isInner)),
    eN_TYPE = new Map;
    t.concat(this._constraints).forEach((t => {

        const n = e.get(this._getFaceKey(t.face1)),
        eN_SOLVE_RESULT = e.get(this._getFaceKey(t.face2));
        if (n.isInner) return;
        const a = eN_TYPE.get(n.bodyId),
        i = eN_TYPE.get(eN_SOLVE_RESULT.bodyId);
        if (a  ||  i)
        if (a  &&  i  &&  a  ! ==   i) {

            const e = new Set;
            e.add(n.bodyId), e.add(eN_SOLVE_RESULT.bodyId);
            const innerSpaceSolver = {

                bs: e,
                cs: a.cs.concat(i.cs)
            };
        innerSpaceSolver.cs.push(t), a.bs.forEach((t => e.add(t))), i.bs.forEach((t => e.add(t))), e.forEach((e => eN_TYPE.set(e, innerSpaceSolver)))
    } else {

    const e = a  ||  i;
    e.bs.add(n.bodyId), e.bs.add(eN_SOLVE_RESULT.bodyId), e.cs.push(t), eN_TYPE.set(n.bodyId, e), eN_TYPE.set(eN_SOLVE_RESULT.bodyId, e)
}
else {

    const e = new Set;
    e.add(n.bodyId), e.add(eN_SOLVE_RESULT.bodyId);
    const a = {

        bs: e,
        cs: [t]
    };
e.forEach((e => eN_TYPE.set(e, a)))
}
}));
const eN_SOLVE_RESULT = Array.from(new Set(eN_TYPE.values()));
for (const t of n) {

    const n = e.get(this._getFaceKey(t.face1)),
    a = e.get(this._getFaceKey(t.face2));
    let i = eN_TYPE.get(n.bodyId);
    i  ||  (i = {

        bs: new Set,
        cs: []
    }, i.bs.add(n.bodyId), eN_SOLVE_RESULT.push(i), eN_TYPE.set(n.bodyId, i));
let innerSpaceSolver = eN_TYPE.get(a.bodyId);
if (innerSpaceSolver  ||  (innerSpaceSolver = {

    bs: new Set,
    cs: []
}, innerSpaceSolver.bs.add(a.bodyId), eN_SOLVE_RESULT.push(innerSpaceSolver), eN_TYPE.set(a.bodyId, innerSpaceSolver)), i   == =  innerSpaceSolver) return
}
const a = new i.Graph({

    directed: !0
});
eN_SOLVE_RESULT.forEach(((e, t) => {

    const n = t.toString();
    e.graphName = n, a.setNode(n, {

        geo: e
    })
})), n.forEach((t => {

const n = e.get(this._getFaceKey(t.face1)),
eN_SOLVE_RESULT = e.get(this._getFaceKey(t.face2)),
i = eN_TYPE.get(n.bodyId),
innerSpaceSolver = eN_TYPE.get(eN_SOLVE_RESULT.bodyId);
a.setEdge(i.graphName, innerSpaceSolver.graphName, {

    cst: t
})
}));
try {

    return {

        topSorts: i.alg.topsort(a),
        cstGraph: a
    }
} catch (e) {

return
}
}
_toFaceData(e, t) {

    const n = Object.assign({
    }, e);
return n.body = t, n.isFixed = t.isFixed, n.absSurf = e.surface.clone(), t.matrix  &&  !t.matrix.isIdentity()  &&  (n.absSurf = e.surface.transformed(t.matrix)), n
}
_prepareData() {

    const e = new Map,
    t = new Map,
    n = n => {

        const eN_TYPE = e.get(n.bodyId),
        eN_SOLVE_RESULT = this._getFaceKey(n);
        let a = t.get(eN_SOLVE_RESULT);
        return a  ||  (a = this._toFaceData(n, eN_TYPE), t.set(eN_SOLVE_RESULT, a), eN_TYPE.innerFaces = eN_TYPE.innerFaces  ||  [], eN_TYPE.innerFaces.push(n), a.isInner = !0), eN_TYPE
    },
eN_SOLVE_RESULT = (e, n) => {

    const eN_SOLVE_RESULT = (e, eN_TYPE) => {

        if (!e  ||  !eN_TYPE) return;
        const eN_SOLVE_RESULT = this._getFaceKey(e),
        i = this._getFaceKey(eN_TYPE),
        innerSpaceSolver = n.some((e => {

            const t = this._getFaceKey(e.face1),
            n = this._getFaceKey(e.face2);
            return eN_SOLVE_RESULT   == =  t  ||  eN_SOLVE_RESULT   == =  n  ||  i   == =  t  ||  i   == =  n
        }));
    if (!innerSpaceSolver) return;
    const c = t.get(eN_SOLVE_RESULT),
    l = t.get(i);
    return {

        face1: e,
        face2: eN_TYPE,
        value: a.MathAlg.CalculateDistance.pointToSurfaceSigned(c.absSurf.getOrigin(), l.absSurf)
    }
},
i = e.boundFaces.find((e => e.type   == =  eN_TYPE.EN_FRONT)),
innerSpaceSolver = e.boundFaces.find((e => e.type   == =  eN_TYPE.EN_BACK)),
c = e.boundFaces.find((e => e.type   == =  eN_TYPE.EN_LEFT)),
l = e.boundFaces.find((e => e.type   == =  eN_TYPE.EN_RIGHT)),
d = e.boundFaces.find((e => e.type   == =  eN_TYPE.EN_TOP)),
u = e.boundFaces.find((e => e.type   == =  eN_TYPE.EN_BOTTOM));
return [eN_SOLVE_RESULT(i, innerSpaceSolver), eN_SOLVE_RESULT(c, l), eN_SOLVE_RESULT(d, u)].filter((e => !!e))
};
this._bodies.forEach((n => {

    var eN_TYPE;
    e.set(n.id, n), n.boundFaces.forEach((e => {

        const eN_TYPE = this._getFaceKey(e);
        t.get(eN_TYPE)  ||  t.set(eN_TYPE, this._toFaceData(e, n))
    })), null   == =  (eN_TYPE = n.innerFaces)  ||  void 0   == =  eN_TYPE  ||  eN_TYPE.forEach((e => {

    const eN_TYPE = this._getFaceKey(e);
    let eN_SOLVE_RESULT = t.get(eN_TYPE);
    eN_SOLVE_RESULT  ||  (eN_SOLVE_RESULT = this._toFaceData(e, n), t.set(eN_TYPE, eN_SOLVE_RESULT)), eN_SOLVE_RESULT.isInner = !0
}))
}));
const i = new Map,
innerSpaceSolver = (e, t, n) => {

    let eN_TYPE = n.get(e);
    eN_TYPE  ||  (eN_TYPE = new Set, n.set(e, eN_TYPE)), eN_TYPE.add(t)
};
this._constraints.forEach((e => {

    const t = n(e.face1),
    eN_TYPE = n(e.face2);
    innerSpaceSolver(t, e, i), innerSpaceSolver(eN_TYPE, e, i)
}));
const c = [];
i.forEach(((e, t) => {

    t.isRigid  &&  !t.isFixed  &&  c.push(...eN_SOLVE_RESULT(t, Array.from(e)))
}));
const l = this._toGroups(t, c);
return {

    faceMap: t,
    directGraph: l
}
}
_solveDistance(e, t, n) {

    const eN_TYPE = e.absSurf,
    eN_SOLVE_RESULT = t.absSurf,
    a = eN_SOLVE_RESULT.getOrigin(),
    i = eN_TYPE.getProjectedPtBy(a).subtracted(a),
    innerSpaceSolver = eN_TYPE.getNorm(),
    c = i.added(innerSpaceSolver.multiplied(n));
    t.isFixed ? (c.reverse(), eN_TYPE.translate(c), e.isFixed = !0, e.isChanged = !0) : (eN_SOLVE_RESULT.translate(c), t.isFixed = !0, t.isChanged = !0)
}
_solveGroup(e, t, n) {

    for (const n of t) {

        const t = e.get(this._getFaceKey(n.face1)),
        eN_TYPE = e.get(this._getFaceKey(n.face2));
        if (eN_TYPE.body.isPmModel  &&  eN_TYPE.isInner) return eN_SOLVE_RESULT.EN_OVER_CONSTRAINT;
        if (t.isFixed = !0, t.isFixed  &&  eN_TYPE.isFixed) return eN_SOLVE_RESULT.EN_OVER_CONSTRAINT;
        this._solveDistance(t, eN_TYPE, n.value)
    } {

    const t = new Set,
    eN_TYPE = new i.Graph({

        directed: !0
    }),
a = (e, n) => {

    t.has(e)  ||  (t.add(e), eN_TYPE.setNode(e, {

        geo: n
    }))
};
n.forEach((t => {

    const n = this._getFaceKey(t.face1),
    eN_SOLVE_RESULT = this._getFaceKey(t.face2);
    a(n, e.get(n)), a(eN_SOLVE_RESULT, e.get(eN_SOLVE_RESULT)), eN_TYPE.setEdge(n, eN_SOLVE_RESULT, {

        cst: t
    })
}));
const innerSpaceSolver = t => {

    if (t.length) return;
    const n = eN_TYPE.nodes().filter((e => !eN_TYPE.node(e).solved));
    if (n.length) {

        const eN_SOLVE_RESULT = n.filter((e => eN_TYPE.node(e).geo.isFixed));
        if (eN_SOLVE_RESULT.length) t.push(...eN_SOLVE_RESULT);
        else {

            const eN_SOLVE_RESULT = n[0];
            e.get(this._getFaceKey(eN_TYPE.node(eN_SOLVE_RESULT).geo)).isFixed = !0, t.push(eN_SOLVE_RESULT)
        }
}
},
c = [];
for (innerSpaceSolver(c); c.length;) {

    const t = c.shift(),
    n = eN_TYPE.node(t),
    a = eN_TYPE.nodeEdges(t);
    for (const t of a) {

        const n = eN_TYPE.edge(t);
        if (n.solved) continue;
        const a = e.get(this._getFaceKey(n.cst.face1)),
        i = e.get(this._getFaceKey(n.cst.face2));
        if (a.isFixed  &&  i.isFixed) return eN_SOLVE_RESULT.EN_OVER_CONSTRAINT;
        this._solveDistance(a, i, n.cst.value), n.solved = !0
    }
n.solved = !0, innerSpaceSolver(c)
}
}
return eN_SOLVE_RESULT.EN_SUCCESS
}
}
},
0: function(e, t, n) {

    e.exports = n("/7QA")
},
"F/MM": function(e, t) {

    e.exports = n(815362)
},
zyDN: function(e, t) {

    e.exports = n(561315)
}
}))
}
