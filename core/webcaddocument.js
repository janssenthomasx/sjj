/**
 * Module: WebCadDocument
 * Original ID: 23462
 * Exports: WebCadDocument
 */

function (e, t) {

    "use strict";
    var o = this  &&  this.__awaiter  ||  function (e, t, o, i) {

        return new (o  ||  (o = Promise))((function (n, r) {

            function a(e) {

                try {

                    l(i.next(e))
                } catch (e) {

                r(e)
            }
    }

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.WebCadDocument = void 0,
t.WebCadDocument = class {

    constructor(e) {

        this._paths = [],
        this._moldings = new Map,
        this.extrudedBodies = [],
        this.dirty = !0,
        this._documentJSON = e  ||  {
        },
    this._meshes = e ? WebCADModelAPI.getGraphicsData(this._documentJSON).faces : []
}
addPath(e) {

    return this._paths.push(e),
    this.dirty = !0,
    this
}
addPaths(e) {

    return e.forEach((e => {

        this._paths.push(e)
    })),
this.dirty = !0,
this
}
getOffsetPath(e, t) {

    return WebCADModelAPI.offsetPath(this._documentJSON, e, t)
}
addMolding(e, t, o, i, n, r, a = !1) {

    return a = void 0   == =  a  ||  a,
    this._moldings.set(e, [t, o, i, n  ||  0, r  ||  0, a]),
    this.dirty = !0,
    this
}
computeAsync(e) {

    return o(this, void 0, void 0, (function* () {

        const t = e => {

            for (const o in e) {

                const i = e[o];
                if ("object"  ==  typeof i) switch (!0) {

                    case i instanceof THREE.Vector3:
                    i.type = "Vector3";
                    break;
                    case i instanceof THREE.Vector2:
                    i.type = "Vector2";
                    break;
                    case i instanceof THREE.Plane:
                    i.type = "Plane", t(i);
                    break;
                    default:
                    t(i)
                }
        }
};
if (this.dirty) {

    this.dirty = !1, e  &&  e.isDuringFastComputation  &&  (this._documentJSON.isDuringFastComputation = e.isDuringFastComputation), t(this._paths), this._documentJSON = yield WebCADModelAPI.addPathsAsync(this._documentJSON, this._paths), this._paths = [];
    const i = [],
    n = t => o(this, void 0, void 0, (function* () {

        e  &&  e.isDuringFastComputation  &&  (this._documentJSON.isDuringFastComputation = e.isDuringFastComputation), this._documentJSON = yield WebCADModelAPI.extrudePathAsync(this._documentJSON, t.pathData, t.value)
    }));
for (let e = 0, o = this.extrudedBodies.length; e < o; e++) t(this.extrudedBodies[e]), i.push(n(this.extrudedBodies[e]));
yield Promise.all(i), this.extrudedBodies = [];
const r = [],
a = (t, i, n) => o(this, void 0, void 0, (function* () {

    e  &&  e.isDuringFastComputation  &&  (this._documentJSON.isDuringFastComputation = e.isDuringFastComputation), this._documentJSON = yield WebCADModelAPI.addMoldingAsync(this._documentJSON, i, n, t[2], !!(1 & t[4]), !!(1 & t[3]), t[5])
}));
this._moldings.forEach((e => {

    t(e);
    const o = e[0],
    i = e[1];
    for (let t = 0, n = o.length; t < n; t++) r.push(a(e, o[t], i[t]))
})), yield Promise.all(r), this._moldings.clear();
const s = yield WebCADModelAPI.getGraphicsDataAsync(this._documentJSON, void 0, e);
this._meshes = s.faces
}
return this._meshes  ||  []
}))
}
compute(e) {

    if (this.dirty) {

        e  &&  e.isDuringFastComputation  &&  (this._documentJSON.isDuringFastComputation = e.isDuringFastComputation),
        this._documentJSON = WebCADModelAPI.addPaths(this._documentJSON, this._paths),
        this._paths = [],
        this.extrudedBodies.forEach((t => {

            e  &&  e.isDuringFastComputation  &&  (this._documentJSON.isDuringFastComputation = e.isDuringFastComputation), this._documentJSON = WebCADModelAPI.extrudePath(this._documentJSON, t.pathData, t.value)
        }), this),
    this.extrudedBodies = [],
    this._moldings.forEach((t => {

        const o = t[0],
        i = t[1];
        for (let n = 0; n < o.length; ++n) e  &&  e.isDuringFastComputation  &&  (this._documentJSON.isDuringFastComputation = e.isDuringFastComputation), this._documentJSON = WebCADModelAPI.addMolding(this._documentJSON, o[n], i[n], t[2], !!(1 & t[4]), !!(1 & t[3]), t[5])
    }), this),
this._moldings.clear();
const t = WebCADModelAPI.getGraphicsData(this._documentJSON, void 0, e).faces;
this._meshes = t,
this.dirty = !1
}
}
addExtrudedBody(e, t) {

    return this.extrudedBodies.push({

        pathData: e,
        value: t
    }),
this.dirty = !0,
this
}
setFPMaterialData(e) {

    const t = new Map;
    for (const [o, i] of e) i instanceof HSCore.Material.MaterialData ? t.set(o, i.toJson()) : t.set(o, i);
    return this._documentJSON = WebCADModelAPI.setFPMaterialData(this._documentJSON, t),
    this._documentJSON
}
setSnappingPlanes(e) {

    return WebCADModelAPI.setSnappingPlanes(this._documentJSON, e)
}
createSnappingOBJ() {

    return this._documentJSON.isDuringFastComputation = !0,
    WebCADModelAPI.createSnappingOBJ(this._documentJSON)
}
getGraphicsData(e) {

    return this.compute(e),
    this._meshes  ||  []
}
getGraphicsDataAsync(e) {

    return this.computeAsync(e).then((e => e  ||  [])).catch((t => (this.compute(e), new Promise((e => {

        this._meshes = this._meshes  ||  [], e(this._meshes)
    })))))
}
getDocumentJSON() {

    return this.compute(),
    this._documentJSON
}
}
}
