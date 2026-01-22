/**
 * Module: WebCadMoldingDocument
 * Original ID: 43446
 * Exports: WebCadMoldingDocument
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__awaiter  ||  function (e, t, o, i) {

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
t.WebCadMoldingDocument = void 0;
const n = o(41861);
t.WebCadMoldingDocument = class {

    constructor() {

        this.dirty = !0,
        this._moldings = new Map,
        this._documentJSON = void 0,
        this._meshes = void 0,
        this._highResolutionMeshes = void 0
    }
_setPlane(e, t, o) {

    if (THREE.ShapeUtils.isClockWise(e)  ||  e.reverse(), e[0].length  >=  3) {

        const i = (new THREE.Plane).setFromCoplanarPoints(e[0][0], e[0][1], e[0][2]);
        i.normal = "right"   == =  o ? i.normal.multiplyScalar(-1) : i.normal,
        i.normal = "outer"   == =  o ? i.normal.multiplyScalar(-1) : i.normal,
        i.normal = "inner"   == =  o ? i.normal.multiplyScalar(-1) : i.normal,
        t.push({

            paths: e,
            plane: i,
            planeOption: {

                independent: !0
            },
        xRay: (new THREE.Vector3).subVectors(e[0][1], e[0][0])
    })
}
}
_getHostPathsWithDirInfo(e, t) {

    const o = {
    };
o.verticalLine = e.verticalLine,
o.dir = e.dir,
e.wholePaths.forEach((e => {

    const i = [];
    let n = [];
    for (let r = 1; r < e.length; r++) {

        let a, s;
        n = [];
        const l = (new THREE.Vector3).copy(e[r - 1]),
        c = (new THREE.Vector3).copy(e[r]),
        d = (new THREE.Vector3).subVectors(c, l).normalize();
        switch (o.dir) {

            case "left":
            a = (new THREE.Vector3).crossVectors(d.multiplyScalar(-1), o.verticalLine).normalize();
            break;
            case "right":
            a = (new THREE.Vector3).crossVectors(d.multiplyScalar(-1), o.verticalLine).normalize().multiplyScalar(-1);
            const t = r - 2  >=  0 ? (new THREE.Vector3).copy(e[r - 2]) : void 0;
            if (t) {

                const e = (new THREE.Vector3).subVectors(c, l).normalize(),
                o = (new THREE.Vector3).subVectors(t, l).normalize();
                s = (new THREE.Vector3).addVectors(e, o).normalize()
            }
        let n = s  ||  a;
        n.multiplyScalar(.05), r - 1  ==  0  &&  (n = a.multiplyScalar(.05)), i.push(n.add(e[r - 1]));
        break;
        case "outer":
        a = (new THREE.Vector3).copy(o.verticalLine).multiplyScalar(-1);
        break;
        case "inner":
        a = (new THREE.Vector3).copy(o.verticalLine)
    }
a  &&  "right"  ! ==   o.dir  &&  (n.push([(new THREE.Vector3).add(e[r - 1]), (new THREE.Vector3).add(e[r]), new THREE.Vector3(a.x, a.y, a.z).multiplyScalar(.001).add(e[r]), new THREE.Vector3(a.x, a.y, a.z).multiplyScalar(.001).add(e[r - 1])]), this._setPlane(n, t, o.dir))
}
i.length > 0  &&  (i.reverse(), e = (e = e.map((e => (new THREE.Vector3).copy(e)))).concat(i), n = [], n.push(e), this._setPlane(n, t, o.dir))
}), this)
}
_getHostPaths() {

    const e = [];
    return this._moldings.forEach((t => {

        this._getHostPathsWithDirInfo(t, e)
    })),
e
}
compute() {

    if (this.dirty) {

        let e = {

            isDuringFastComputation: !0
        };
    const t = this._getHostPaths(),
    o = [];
    t.forEach((e => {

        e.paths.forEach((e => {

            o.push(e[0])
        }))
})),
t.length  &&  (e = WebCADModelAPI.addPaths(e, t), e.customData  &&  (e.customData.uvBasePoints = o, e.cachedID = void 0), this._moldings.forEach((function (t) {

    const o = t.paths,
    i = t.wholePaths;
    for (let n = 0; n < o.length; ++n) e.isDuringFastComputation = !0, e = WebCADModelAPI.addMolding(e, o[n], i[n], t.profileData, !1, !1, t.bKeepProfileCordinate)
}), this)),
this._documentJSON = e,
this._meshes = WebCADModelAPI.getGraphicsData(e, !1).faces,
this.dirty = !1
}
}
computeAsync(e) {

    return i(this, void 0, void 0, (function* () {

        if (this.dirty  ||  e) {

            let t = {

                isDuringFastComputation: !0
            },
        o = [];
        try {

            o = this._getHostPaths()
        } catch (e) {

        o = [], n.Logger.console.error("GeometryMolding Path Error.")
    }
const i = [];
if (o.forEach((e => {

    e.paths.forEach((e => {

        i.push(e[0])
    }))
})), o.length) {

t = yield WebCADModelAPI.addPathsAsync(t, o), t.customData  &&  (t.customData.uvBasePoints = i, t.cachedID = void 0);
const n = Array.from(this._moldings.values());
for (let o = 0; o < n.length; ++o) {

    const i = n[o],
    r = i.paths,
    a = i.wholePaths;
    for (let o = 0; o < r.length; ++o) {

        t.isDuringFastComputation = !0;
        let n = i.profileData;
        e  &&  n  &&  (n = Object.assign({
        }, n), n.data ? n.data.profile = n.data.profileHigh  ||  n.data.profile : n.profile = n.profileHigh  ||  n.profile), t = yield WebCADModelAPI.addMoldingAsync(t, r[o], a[o], n, !1, !1, i.bKeepProfileCordinate)
}
}
}
if (e) {

    const e = yield WebCADModelAPI.getGraphicsDataAsync(t, !1);
    this._highResolutionMeshes = e.faces
} else {

this._documentJSON = t;
const e = yield WebCADModelAPI.getGraphicsDataAsync(t, !1);
this._meshes = e.faces, this.dirty = !1
}
}
}))
}
getGraphicsData() {

    return this.compute(),
    (this._meshes  ||  []).filter((function (e) {

        return "MOLDING"   == =  e.sketchModelData.type
    }))
}
getGraphicsDataAsync(e) {

    return i(this, void 0, void 0, (function* () {

        if (yield this.computeAsync(e), e) {

            const e = (this._highResolutionMeshes  ||  []).filter((function (e) {

                return "MOLDING"   == =  e.sketchModelData.type
            }));
        return this._highResolutionMeshes = void 0, e
    }
return (this._meshes  ||  []).filter((function (e) {

    return "MOLDING"   == =  e.sketchModelData.type
}))
}))
}
getDocumentJSON() {

    return this.compute(),
    this._documentJSON
}
addMolding(e) {

    const t = {

        paths: e.paths,
        wholePaths: e.wholePaths,
        verticalLine: e.dirInfo.verticalLine  ||  new THREE.Vector3(0, 0, 1),
        dir: e.dirInfo.dir  ||  "inner",
        profileData: e.profileData,
        bKeepProfileCordinate: null  ==  e.bKeepProfileCordinate  ||  e.bKeepProfileCordinate
    },
o = this._moldings.get(e.name);
return JSON.stringify(t)   == =  JSON.stringify(o)  ||  (this._moldings.set(e.name, t), this.dirty = !0),
this
}
}
}
