/**
 * Module: Util
 * Original ID: 87861
 * Exports: Util
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Util = void 0;
const i = o(8013),
n = o(9318),
r = o(95237),
a = o(21179),
s = o(20198),
l = o(55256),
c = o(41861);
class d {

    static getNCPContentClipPlanes(e) {

        const t = [],
        o = new l.Matrix4;
        return d.getNCPWorldMt(e, o),
        e.splitPlanes.forEach((i => {

            const n = i.getCoord().transformed(o),
            r = new l.Plane(n),
            a = r.getProjectedPtBy(new l.Vector3(e).transform(o)),
            s = r.getCoord().getDx().multiply(20),
            c = r.getCoord().getDy().multiply(20),
            d = r.getCoord().getDz().multiply(5),
            h = [a.added(s), a.added(c), a.subtracted(s), a.subtracted(c)].map((e => new THREE.Vector3(e.x, e.y, e.z))).map(this.ModelSpaceToViewSpace);
            h.exDir = d.reverse(), t.push(h)
        })),
    t
}
static getNCPWorldMt(e, t) {

    const o = e.parent;
    o instanceof HSCore.Model.Content  &&  (t.preMultiply((new l.Matrix4).fromArray(o.getLocalToWorldMatrix().toArray())), d.getNCPWorldMt(o, t))
}
static getHostFaceClipContentPlanes(e, t, o) {

    const i = e => {

        const t = e.wirePath.outer.filter((e => l.Plane.XOY().containsPoint(e.getStartPt())  &&  l.Plane.XOY().containsPoint(e.getEndPt())));
        if (0   == =  t.length) return;
        const o = t[0].getStartPt(),
        i = t[t.length - 1].getEndPt(),
        n = o.distanceTo(i);
        return {

            start: o,
            end: i,
            faceWidth: n
        }
},
n = (e, t, o, i) => {

    const n = e.clone().add(t.multiplied(-.01)),
    r = n.added({

        x: 0,
        y: 0,
        z: 5
    }),
a = e.added(t);
let s = [n,
    r,
    a.added({

        x: 0,
        y: 0,
        z: 5
    }),
a];
const c = l.Plane.makePlaneByTreePoints(s[0], s[1], s[2]);
if (!c) return;
const h = new l.Vector2(a.subtracted(n)),
u = new l.Vector2(i.subtracted(n));
let g = new l.Vector3(u.x, u.y, 0);
if (h.isParallel(u, 1e-5)) g = o;
else {

    const e = h.rotated(l.Vector2.O(), Math.PI / 2),
    t = h.rotated(l.Vector2.O(), -Math.PI / 2),
    o = new l.Vector2(n),
    r = new l.Vector2(i);
    g = o.added(e).distanceTo(r) < o.added(t).distanceTo(r) ? new l.Vector3(e.x, e.y, 0) : new l.Vector3(t.x, t.y, 0)
}
c.getNorm().isSameDirection(g)  ||  (s = s.reverse());
const p = s.map((e => new THREE.Vector3(e.x, e.y, e.z))).map(d.ModelSpaceToViewSpace);
return p.exDir = e.subtracted(i).multiply(50),
p
},
r = d.getContentBox(e, o);
return (e => {

    var t, o, r, a;
    const s = [],
    l = e.surfaceObj.getNormal().normalized(),
    c = i(e);
    if (!c) return [];
    const d = c.start,
    h = c.end,
    u = [];
    (null   == =  (t = e.faceInfo)  ||  void 0   == =  t ? void 0 : t.prev)  &&  u.push(null   == =  (o = e.faceInfo)  ||  void 0   == =  o ? void 0 : o.prev), (null   == =  (r = e.faceInfo)  ||  void 0   == =  r ? void 0 : r.next)  &&  u.push(null   == =  (a = e.faceInfo)  ||  void 0   == =  a ? void 0 : a.next);
    const g = u.find((e => {

        const t = i(e);
        return (null  ==  t ? void 0 : t.start.equals(d))  ||  (null  ==  t ? void 0 : t.end.equals(d))
    })),
p = u.find((e => {

    const t = i(e);
    return (null  ==  t ? void 0 : t.start.equals(h))  ||  (null  ==  t ? void 0 : t.end.equals(h))
})),
f = g ? g.surfaceObj.getNormal().add(l).normalize() : h.subtracted(d).normalize().add(l).normalize(),
m = p ? p.surfaceObj.getNormal().add(l).normalize() : d.subtracted(h).normalize().add(l).normalize(),
y = d.added(h).multiply(.5),
_ = n(d, f, l, y),
C = n(h, m, l, y);
return _  &&  s.push(_), C  &&  s.push(C), s
})(t).filter((e => !!(e  &&  e.length > 2)  &&  !!d.isBoxIntersectPlane(r, e)))
}
static getContentBox(e, t) {

    const o = [],
    i = .5 * e.XLength,
    n = .5 * e.YLength,
    r = .5 * e.ZLength;
    return o.push(new THREE.Vector3(i, n, -r)),
    o.push(new THREE.Vector3(-i, n, -r)),
    o.push(new THREE.Vector3(i, -n, -r)),
    o.push(new THREE.Vector3(-i, -n, -r)),
    o.push(new THREE.Vector3(i, n, r)),
    o.push(new THREE.Vector3(-i, n, r)),
    o.push(new THREE.Vector3(i, -n, r)),
    o.push(new THREE.Vector3(-i, -n, r)),
    (e instanceof HSCore.Model.CustomizedModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel)  &&  o.forEach((e => {

        e.z  +=  r
    })),
o.forEach((e => {

    const t = e.y,
    o = e.z;
    e.y = o, e.z = t
})),
o.forEach((e => {

    e.applyMatrix4(t)
})),
o
}
static isBoxIntersectPlane(e, t) {

    const o = new THREE.Plane;
    o.setFromCoplanarPoints(t[0], t[1], t[t.length - 1]);
    let i = 0,
    n = 0;
    return e.forEach((e => {

        o.distanceToPoint(e) < 0 ? n++ : i++
    })),
n > 0  &&  i > 0
}
static ModelSpaceToViewSpace(e) {

    return new THREE.Vector3(e.x, e.z, -e.y)
}
static getMaterialObject(e) {

    if (!e) return {

        color: 16777215,
        opacity: 1,
        colorMode: HSCore.Material.ColorModeEnum.color,
        isTransparent: !1
    };
const t = (void 0  ! ==   e.textureRotation ? e.textureRotation : e.rotation)  ||  0;
let o,
i,
r = e.isCustomized  &&  e.customizedTextureURI ? e.customizedTextureURI : e.textureURI  ||  e.textureURIDefault,
a = e.colorMode;
a  ||  (a = r ? HSCore.Material.ColorModeEnum.texture : HSCore.Material.ColorModeEnum.color),
n.Util.isUseColorOfMaterial({

    colorMode: a
})  &&  (r = void 0),
o = n.Util.isUseTextureOfMaterial({

    colorMode: a
}) ? 16777215 : e.color,
e.parentSeekId ? i = e.parentSeekId : e.parent  &&  (i = e.parent.seekId);
let s = e.isTransparent;
return "boolean"  !=  typeof s  &&  (s = !1),
{

    seekId: e.seekId,
    normalTexture: e.normalTexture,
    texture: r,
    color: o,
    opacity: 1,
    textureRotation: t,
    colorMode: a,
    parentSeekId: i,
    isTransparent: s
}
}
static getContentBound(e) {

    const t = new THREE.BoxGeometry(e.XSize, e.YSize, e.ZSize);
    t.translate(e.x, e.y, e.z),
    t.rotateZ(THREE.Math.degToRad(-e.rotation)),
    t.computeBoundingBox();
    const o = t.boundingBox;
    return [o.min.x,
        o.min.y,
        o.min.z,
        o.max.x,
        o.max.y,
        o.max.z]
}
static getContentBoundTransformed(e, t) {

    const o = new THREE.BoxGeometry(e.XSize, e.YSize, e.ZSize);
    o.translate(t.x, t.y, t.z),
    o.rotateZ(THREE.Math.degToRad(-e.rotation)),
    o.computeBoundingBox();
    const i = o.boundingBox;
    return [i.min.x,
        i.min.y,
        i.min.z,
        i.max.x,
        i.max.y,
        i.max.z]
}
static getContentNode(e) {

    const t = new THREE.Object3D;
    if (e instanceof HSCore.Model.CustomizedModel  ||  e instanceof HSCore.Model.NCustomizedFeatureModel) t.position.x = e.x,
    t.position.y = e.z,
    t.position.z = -e.y,
    t.rotation.y = THREE.Math.degToRad(-e.rotation),
    t.scale.set(e.XScale, e.ZScale, e.YScale);
    else {

        const o = new THREE.Vector3(0, 0, e.ZSize / 2);
        o.add(e),
        t.position.copy(d.ModelSpaceToViewSpace(o)),
        t.rotation.set(THREE.Math.degToRad(-e.XRotation), THREE.Math.degToRad(-e.ZRotation), THREE.Math.degToRad(e.YRotation), "YZX");
        const i = e.flip ? -e.XScale : e.XScale;
        t.scale.set(i, e.ZScale, e.YScale),
        t.updateMatrix()
    }
return t
}
static getVerticalToWall(e) {

    const t = new THREE.Vector3(e.from.x, e.from.y, e.from.z),
    o = new THREE.Vector3(e.to.x, e.to.y, e.to.z),
    i = (new THREE.Vector3).subVectors(o, t),
    n = -(o.x - t.x) / (o.y - t.y - 1e-6),
    r = new THREE.Vector3((o.x + t.x) / 2, (o.y + t.y) / 2, (o.z + t.z) / 2),
    a = r.y - n * r.x,
    s = new THREE.Vector3(0, a, r.z);
    let l = (new THREE.Vector3).subVectors(s, r).normalize();
    return GeLib.VectorUtils.isPointEqual(l, new THREE.Vector3(0, 0, 0))  &&  (l = new THREE.Vector3(s.x, s.y, s.z).normalize()),
    GeLib.VectorUtils.isOnLeft(l, (new THREE.Vector3).copy(i))  ||  l.multiplyScalar(-1),
    l
}
static meshDefToGeometry(e) {

    if (!e) return;
    const t = function (e) {

        for (let t = 0; t < e.length; t  +=  3) {

            const o = e[t + 1];
            e[t + 1] = e[t + 2],
            e[t + 2] = -o
        }
    return e
},
o = new THREE.BufferGeometry;
return o.addAttribute("position", new THREE.Float32BufferAttribute(t(Object.values(e.vertexPositions)), 3)),
o.addAttribute("normal", new THREE.Float32BufferAttribute(t(Object.values(e.vertexNormals)), 3)),
o.addAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(Object.values(e.vertexUVs)), 2)),
o.setIndex(new THREE.Uint32BufferAttribute(Object.values(e.faceIndices), 1)),
o
}
static bufferGeometrytoMeshDef(e) {

    const t = e.attributes.position.array,
    o = e.attributes.normal.array,
    i = e.attributes.uv.array;
    for (let e = 0, i = t.length; e + 2 < i; e  +=  3) {

        const i = t[e + 1];
        t[e + 1] = -t[e + 2],
        t[e + 2] = i;
        const n = o[e + 1];
        o[e + 1] = -o[e + 2],
        o[e + 2] = n
    }
let n = [];
if (e.index) n = e.index.array;
else
for (let e = 0, o = t.length; e < o / 3; e++) n.push(e);
return {

    pos: t,
    normal: o,
    uv: i,
    indices: n
}
}
static getSeekIdSortByArea(e) {

    if (!e) return;
    const t = e,
    o = HSCore.Material.Manager.instance().getMaterialAreaSeekId(t);
    let i = [];
    return o  &&  (i = Object.entries(o).sort(((e, t) => t[1] - e[1])).map((e => e[0]))),
    i.length > 0 ? i : void 0
}
static constructExtrudeMesh(e, t, o, i) {

    const n = new THREE.Shape(e);
    if (i  &&  i.length)
    for (let e = 0; e < i.length; e++) {

        const t = new THREE.Path,
        o = i[e];
        t.moveTo(o[0].x, o[0].y);
        for (let e = 0; e < o.length; e++) t.lineTo(o[e].x, o[e].y);
        t.moveTo(o[0].x, o[0].y),
        n.holes.push(t)
    }
const r = new THREE.ExtrudeGeometry(n, t);
return new THREE.Mesh(r, o)
}
static dealMoldingMaterial(e, t, o, i) {

    if (!t) return e;
    if (e  &&  e.dump ? e = e.dump()[0] : e  &&  (e = Object.assign({
    }, e)), e  &&  t.metadata  &&  t.metadata.profile) {

    o = o  ||  t.metadata.profileSizeX,
    i = i  ||  t.metadata.profileSizeY;
    const r = HSCore.Util.ProfileParser.parse(t.metadata.profile),
    a = n.Util.getProfileDistance(r, o, i);
    e.tileSize_x = e.tileSize_x  ||  1,
    e.tileSize_y = e.tileSize_y  ||  1;
    const s = e.tileSize_x / e.tileSize_y;
    e.tileSize_x = a * s,
    e.tileSize_y = a
}
return e
}
static setGraphicMaterialParam(e, t, o, i, n) {

    return e ? (o  &&  o.metadata  &&  o.metadata.normalTexture  &&  i  &&  (e.normalTexture = o.metadata.normalTexture), n  &&  (e.override = {
    }, e.override.normalTileSizeX = t  &&  t.tileSize_x ? t.tileSize_x : 1, e.override.normalTileSizeY = t  &&  t.tileSize_y ? t.tileSize_y : 1, e.override.tileSize_x = o  &&  o.material  &&  o.material.tileSize_x ? o.material.tileSize_x : 1, e.override.tileSize_y = o  &&  o.material  &&  o.material.tileSize_y ? o.material.tileSize_y : 1), e) : e
}
static isConcaveConer(e, t) {

    if (!e  ||  !t) return !1;
    const o = function (e) {

        const t = GeLib.VectorUtils.toTHREEVector3(e.from);
        return GeLib.VectorUtils.toTHREEVector3(e.to).clone().sub(t).normalize()
    },
i = o(e),
n = o(t);
return (new THREE.Vector3).crossVectors(i, n).z < 0
}
static getWallGeometryInfo(e, t) {

    if (!e) return;
    const o = HSCore.Doc.getDocManager().geometryManager.getGeometry(e);
    if (!o) return;
    const n = o.geometry,
    r = o.indices;
    if (!n  ||  !r) return;
    let a = {

        borderlinePath: n,
        innerFrom: n[r[0]],
        innerTo: n[r[1]],
        outerFrom: n[r[2]],
        outerTo: n[r[3]],
        geometry: n,
        indices: r
    };

function s(e, t) {

    const o = this.indices[e],
    i = this.indices[t];
    return o < i ? this.geometry.slice(o, i + 1) : this.geometry.slice(o).concat(this.geometry.slice(0, i + 1))
}
return e.instanceOf(HSConstants.ModelClass.NgWall)  &&  t   == =  HSCore.Model.WallFaceType.right  &&  (a = {

    borderlinePath: n,
    innerFrom: n[r[2]],
    innerTo: n[r[3]],
    outerFrom: n[r[0]],
    outerTo: n[r[1]],
    geometry: n,
    indices: r
}),
Object.create(a, {

    innerPath: {

        get() {

            return i.GeometryUtil.getPoints([this.innerFrom, this.innerTo], !1)
        }
},
outerPath: {

    get() {

        return i.GeometryUtil.getPoints([this.outerFrom, this.outerTo], !1)
    }
},
fromPath: {

    get() {

        return s.call(this, 3, 0)
    }
},
toPath: {

    get() {

        return s.call(this, 1, 2)
    }
}
})
}
static GetContentGridhandler(e) {

    const t = e.metadata.scaleRule  &&  e.metadata.scaleRule.data;
    if (t) return "grid"   == =  t.scalehandler ? new r.ContentGridHandler(e) : new a.ContentVsplitHandler(e)
}
static getPocketOffsetIntoWall(e) {

    return e  &&  e.metadata ? e.metadata.profileSizeX - HSConstants.Constants.POCKET_FRAME_THICKNESS : 0
}
static getWallGeometryInfoExt(e) {

    if (e) return {

        leftPath: [e.leftPath.getStartPt(),
            e.leftPath.getEndPt()],
        rightPath: [e.rightPath.getStartPt(),
            e.rightPath.getEndPt()],
        path: s.ServiceManager.getMathService().getVectorsFromCurves(e.path)
    }
}
static getExtrudeSurfaceGeometry(e, t, o, i) {

    const n = e.map((e => new THREE.Vector3(e.x, e.y, o))),
    r = n.map((e => new THREE.Vector3(e.x, e.y, i))),
    a = function (e, t) {

        let o = e[0],
        i = e[0];
        const n = [];
        n.push(o);
        for (let r = 1; r < e.length; ++r) {

            const a = e[r],
            s = a.distanceTo(i),
            l = (new THREE.Vector3).addVectors(o, t.clone().setLength(s));
            n.push(l),
            i = a,
            o = l
        }
    return n
}(n, t),
s = a.map((e => new THREE.Vector3(e.x, e.y, i))),
l = n.length,
c = [];
for (let e = 0; e < l - 1; e++) {

    const t = [n[e],
        n[e + 1],
        r[e + 1],
        r[e]],
    o = [a[e],
        a[e + 1],
        s[e + 1],
        s[e]];
    c.push({

        path: t,
        planePath: o
    })
}
return {

    path: n.concat(r.slice().reverse()),
    planePath: a.concat(s.slice().reverse()),
    segments: c
}
}
static projectionTo3DPaths(e, t, o, i) {

    const n = o.clone().normalize(),
    r = t.normal.clone().cross(n).normalize(),
    a = [];
    for (let t = 0; t < i.length; t++) {

        const o = i[t],
        s = [];
        for (let t = 0; t < o.length; t++) {

            const i = new THREE.Vector3(o[t].x, o[t].y, 0),
            a = n.clone().multiplyScalar(i.x).add(r.clone().multiplyScalar(i.y)).add(e);
            s.push(a)
        }
    a.push(s)
}
return a
}
static getFgiMeshDef(e) {

    if (e) return {

        meshKey: e.meshKey,
        vertexCount: e.vertexCount,
        vertexPositions: e.vertexPositions ? new Float32Array(e.vertexPositions.slice(0)) : new Float32Array,
        vertexNormals: e.vertexNormals ? new Float32Array(e.vertexNormals.slice(0)) : new Float32Array,
        vertexUVs: e.vertexUVs ? new Float32Array(e.vertexUVs.slice(0)) : new Float32Array,
        indexCount: e.indexCount,
        faceIndices: e.indices ? e.indices.slice(0) : []
    }
}
static getMoldingUvTransform(e) {

    if (!e) return;
    let t = 0;
    e.moldingMaterialRotation ? t = THREE.Math.degToRad(e.moldingMaterialRotation  ||  0) : e.rotation  &&  (t = THREE.Math.degToRad(e.rotation  ||  0));
    let o = 1,
    i = 1;
    e.override ? (o = e.override.tileSize_x  ||  1, i = e.override.tileSize_y  ||  1) : e.tileSize_x  &&  e.tileSize_y  &&  (o = e.tileSize_x  ||  1, i = e.tileSize_y  ||  1);
    let n = 1,
    r = 1;
    e.override ? (n = e.override.normalTileSizeX  ||  1, r = e.override.normalTileSizeY  ||  1) : e.normalTileSize_x  &&  e.normalTileSize_y  &&  (n = e.normalTileSize_x  ||  1, r = e.normalTileSize_y  ||  1);
    const a = new THREE.Matrix3;
    a.setUvTransform(0, 0, 1 / o, 1 / i, t, 0, 0);
    const s = new THREE.Matrix3;
    return s.setUvTransform(0, 0, 1 / n, 1 / r, 0, 0, 0),
    {

        diffuseMapUvTransform: a,
        normalMapUvTransform: s
    }
}
static getCustomizedModelUvTransform(e, t) {

    if (!e  ||  !t) return;
    const o = e.vertexUVs.slice(0),
    i = [];
    for (let e = 0, t = o.length; e < t; e++) i.push(o[e]);
    let n = 0,
    r = 0;
    const a = new THREE.Vector2;
    let s = THREE.Math.degToRad(t.rotation  ||  0);
    s = HSCore.Util.Math.isZero(s) ? 0 : s;
    for (let e = 0, t = i.length; e < t; e  +=  2) a.fromArray(i, e),
    s  &&  a.rotateAround(new THREE.Vector2(0, 0), s),
    a.toArray(i, e),
    n = Math.max(n, Math.abs(i[e])),
    r = Math.max(r, Math.abs(i[e + 1]));
    let l = 1,
    c = 1;
    l = t.isCustomized ? n : t.tileSize_x  ||  1,
    c = t.isCustomized ? r : t.tileSize_y  ||  1;
    const d = t.isCustomized ? 0 : t.offsetX  ||  0,
    h = t.isCustomized ? 0 : t.offsetY  ||  0,
    u = t.flipX;
    let g = 1,
    p = 1;
    (u  ||  null  ==  u)  &&  (g = -1),
    0  ==  !!t.flipY  &&  (p = -1);
    const f = (new THREE.Matrix3).rotate(s),
    m = (new THREE.Matrix3).scale(g, p),
    y = (new THREE.Matrix3).scale(1 / l, 1 / c),
    _ = (new THREE.Matrix3).translate(d, h);
    let C = (new THREE.Matrix3).multiplyMatrices(m, f);
    return C = (new THREE.Matrix3).multiplyMatrices(y, C),
    {

        diffuseMapUvTransform: (new THREE.Matrix3).multiplyMatrices(_, C),
        normalMapUvTransform: new THREE.Matrix3
    }
}
static getNCustomizedModelFgiMeshDef(e, t) {

    if (e) return {

        meshKey: e.meshKey,
        vertexCount: e.vertexCount,
        vertexPositions: e.vertexPositions ? new Float32Array(e.vertexPositions.slice(0)) : new Float32Array,
        vertexNormals: e.vertexNormals ? new Float32Array(e.vertexNormals.slice(0)) : new Float32Array,
        vertexUVs: e.vertexUVs ? new Float32Array(e.vertexUVs.slice(0)) : new Float32Array,
        indexCount: e.indexCount,
        faceIndices: e.indices ? e.indices.slice(0) : []
    }
}
static applyCustomizedModelMaterialToUV(e, t) {

    const o = e.vertexUVs.slice(0);
    if (t) {

        let e = 0,
        i = 0;
        const n = new THREE.Vector2;
        let r = THREE.Math.degToRad(t.rotation  ||  0);
        r = HSCore.Util.Math.isZero(r) ? 0 : r;
        for (let t = 0, a = o.length; t < a; t  +=  2) n.fromArray(o, t),
        r  &&  n.rotateAround(new THREE.Vector2(0, 0), r),
        n.toArray(o, t),
        e = Math.max(e, Math.abs(o[t])),
        i = Math.max(i, Math.abs(o[t + 1]));
        const a = t.isCustomized ? e : t.tileSize_x,
        s = t.isCustomized ? i : t.tileSize_y,
        l = t.isCustomized ? 0 : t.offsetX  ||  0,
        c = t.isCustomized ? 0 : t.offsetY  ||  0,
        d = t.flipX,
        h = !!t.flipY;
        for (let e = 0, t = o.length; e < t; e  +=  2) n.fromArray(o, e),
        (d  ||  null  ==  d)  &&  (n.x = -n.x),
        !1   == =  h  &&  (n.y = -n.y),
        n.x = n.x / (a  ||  1) + l,
        n.y = n.y / (s  ||  1) + c,
        n.toArray(o, e)
    }
return {

    meshKey: e.meshKey,
    vertexCount: e.vertexCount,
    vertexPositions: new Float32Array(e.vertexPositions),
    vertexNormals: new Float32Array(e.vertexNormals),
    vertexUVs: new Float32Array(o),
    indexCount: e.indexCount,
    faceIndices: e.indices
}
}
static getUvTransformCommon(e, t) {

    if (!e  ||  !t) return;
    let o = THREE.Math.degToRad(t.rotation  ||  0);
    o = HSCore.Util.Math.isZero(o) ? 0 : o;
    const i = (e.customData  ||  {
    }).uvCenter  ||  {

    x: 0,
    y: 0
},
n = (new THREE.Matrix3).translate(-i.x, -i.y),
r = (new THREE.Matrix3).rotate(o),
a = (new THREE.Matrix3).translate(i.x, i.y),
s = (new THREE.Matrix3).multiplyMatrices(r, n),
l = (new THREE.Matrix3).multiplyMatrices(s, a),
c = 1 / (t.tileSize_x  ||  1),
d = 1 / (t.tileSize_y  ||  1),
h = (new THREE.Matrix3).scale(c, d),
u = t.offsetX  ||  0,
g = t.offsetY  ||  0,
p = (new THREE.Matrix3).translate(u, g),
f = (new THREE.Matrix3).multiplyMatrices(h, l);
return {

    diffuseMapUvTransform: (new THREE.Matrix3).multiplyMatrices(p, f),
    normalMapUvTransform: new THREE.Matrix3
}
}
static applyMaterialToUV(e, t) {

    const o = e.vertexUVs.slice(0);
    if (t) {

        const i = new THREE.Vector2;
        let n = THREE.Math.degToRad(t.rotation  ||  0);
        n = HSCore.Util.Math.isZero(n) ? 0 : n;
        const r = (e.customData  ||  {
        }).uvCenter  ||  {

        x: 0,
        y: 0
    };
for (let e = 0, a = o.length; e < a; e  +=  2) i.fromArray(o, e),
n  &&  i.rotateAround(r, n),
i.x = i.x / (t.tileSize_x  ||  1) + (t.offsetX  ||  0),
i.y = i.y / (t.tileSize_y  ||  1) + (t.offsetY  ||  0),
i.toArray(o, e)
}
return {

    meshKey: e.meshKey,
    vertexCount: e.vertexCount,
    vertexPositions: new Float32Array(e.vertexPositions),
    vertexNormals: new Float32Array(e.vertexNormals),
    vertexUVs: new Float32Array(o),
    indexCount: e.indexCount,
    faceIndices: e.indices
}
}
static getPocketSideFaceUvTransform(e) {

    if (!e) return;
    let t = THREE.Math.degToRad(e.rotation  ||  0);
    t = HSCore.Util.Math.isZero(t) ? 0 : t;
    const o = (new THREE.Matrix3).rotate(t),
    i = e.tileSize_x  ||  1,
    n = e.tileSize_y  ||  1,
    r = (new THREE.Matrix3).scale(1 / i, 1 / n),
    a = e.offsetX  ||  0,
    s = e.offsetY  ||  0,
    l = (new THREE.Matrix3).translate(a, s),
    c = (new THREE.Matrix3).scale(1, 1);
    let d = (new THREE.Matrix3).multiplyMatrices(l, r);
    return d = (new THREE.Matrix3).multiplyMatrices(c, d),
    {

        diffuseMapUvTransform: (new THREE.Matrix3).multiplyMatrices(o, d),
        normalMapUvTransform: new THREE.Matrix3
    }
}
static applyPocketFrameMaterialToUV(e, t) {

    const o = e.vertexUVs.slice(0);
    if (t) {

        const e = new THREE.Vector2;
        for (let i = 0, n = o.length; i < n; i  +=  2) e.fromArray(o, i),
        e.x = e.x / (t.tileSize_x  ||  1) + (t.offsetX  ||  0),
        e.y = e.y / (t.tileSize_y  ||  1) + (t.offsetY  ||  0),
        e.y = -e.y,
        e.toArray(o, i)
    }
return {

    meshKey: e.meshKey,
    vertexCount: e.vertexCount,
    vertexPositions: new Float32Array(e.vertexPositions),
    vertexNormals: new Float32Array(e.vertexNormals),
    vertexUVs: new Float32Array(o),
    indexCount: e.indexCount,
    faceIndices: e.indices
}
}
static applyMoldingMaterialToUV(e, t) {

    const o = e.vertexUVs.slice(0);
    return {

        meshKey: e.meshKey,
        vertexCount: e.vertexCount,
        vertexPositions: new Float32Array(e.vertexPositions),
        vertexNormals: new Float32Array(e.vertexNormals),
        vertexUVs: new Float32Array(o),
        indexCount: e.indexCount,
        faceIndices: e.indices
    }
}
static applyCustomizedMoldingMaterialToUV(e, t) {

    const o = e.vertexUVs.slice(0);
    if (t) {

        const e = new THREE.Vector2;
        for (let i = 0, n = o.length; i < n; i  +=  2) e.fromArray(o, i),
        e.x = e.x / (t.tileSize_x  ||  1) + (t.offsetX  ||  0),
        e.y = e.y / (t.tileSize_y  ||  1) + (t.offsetY  ||  0),
        e.toArray(o, i)
    }
return {

    meshKey: e.meshKey,
    vertexCount: e.vertexCount,
    vertexPositions: new Float32Array(e.vertexPositions),
    vertexNormals: new Float32Array(e.vertexNormals),
    vertexUVs: new Float32Array(o),
    indexCount: e.indexCount,
    faceIndices: e.indices
}
}
static applyWallMaterialToUV(e, t) {

    const o = e.vertexUVs.slice(0),
    i = (e => {

        const t = {

            x: 1 / 0,
            y: 1 / 0
        },
    o = {

        x: -1 / 0,
        y: -1 / 0
    },
i = new THREE.Vector2;
for (let n = 0, r = e.length; n < r; n  +=  2) i.fromArray(e, n), t.x = Math.min(t.x, i.x), t.y = Math.min(t.y, i.y), o.x = Math.max(o.x, i.x), o.y = Math.max(o.y, i.y);
return {

    min: t,
    max: o
}
})(o);
if (t) {

    const e = new THREE.Vector2;
    let n = THREE.Math.degToRad(t.rotation  ||  0);
    n = HSCore.Util.Math.isZero(n) ? 0 : n;
    const r = n ? new THREE.Vector2((i.min.x + i.max.x) / 2, (i.min.y + i.max.y) / 2) : null;
    for (let i = 0, a = o.length; i < a; i  +=  2) e.fromArray(o, i),
    n  &&  r  &&  e.rotateAround(r, n),
    e.x = e.x / (t.tileSize_x  ||  1) + (t.offsetX  ||  0),
    e.y = e.y / (t.tileSize_y  ||  1) + (t.offsetY  ||  0),
    e.toArray(o, i)
}
return {

    meshKey: e.meshKey,
    vertexCount: e.vertexCount,
    vertexPositions: new Float32Array(e.vertexPositions),
    vertexNormals: new Float32Array(e.vertexNormals),
    vertexUVs: new Float32Array(o),
    indexCount: e.indexCount,
    faceIndices: e.indices
}
}
static applyMatrix4ToVector3Array(e, t, o = 0) {

    const i = new THREE.Vector3;
    for (let n = o; n < t.length - 2; n  +=  3) i.fromArray(t, n),
    i.applyMatrix4(e),
    i.toArray(t, n)
}
static applyMatrix3ToVector3Array(e, t, o = 0) {

    const i = new THREE.Vector3;
    for (let n = o; n < t.length - 2; n  +=  3) i.fromArray(t, n),
    i.applyMatrix3(e),
    i.toArray(t, n)
}
static getRoomArea(e) {

    if (!(e instanceof HSCore.Model.Floor)) return c.Logger.console.assert(!1, "invalid arg"),
    0;
    const t = HSCore.Doc.getDocManager().geometryManager.getGeometryObject(e.id),
    o = t  &&  t.provider.getFacePath(e);
    return !o  ||  o.length < 3 ? (c.Logger.console.assert(!1, `failed to get geometry for ${
        e.tag
    }`), 0) : Math.round(100 * GeLib.PolygonUtils.getArea(o)) / 100
}
static getContentRotationQuaternion(e) {

    const t = new THREE.Quaternion,
    o = new THREE.Euler;
    return o.set(THREE.Math.degToRad(-e.XRotation), THREE.Math.degToRad(-e.YRotation), THREE.Math.degToRad(-e.ZRotation), "ZYX"),
    t.setFromEuler(o),
    [t.x,
        t.y,
        t.z,
        t.w]
}
}
t.Util = d
}
