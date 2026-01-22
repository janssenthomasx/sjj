/**
 * Module: MixPaveIntegration
 * Original ID: 24768
 * Exports: MixPaveIntegration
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
t.MixPaveIntegration = void 0;
const n = o(20198),
r = o(55256),
a = o(17947),
s = o(2387);
class l {

    getMeshs(e, t, o, i) {

        let n = [];
        return this._preFaceGroupOffset(t),
        e  &&  e.mixpaint  &&  e.mixpaint.mixPave ? (n = this._getMeshs(e.mixpaint.mixPave, t), n = this.convertMesh(n)) : (n = a.PaintService.instance().getFaceGraphicsDataFromMaterial(t, o, i), n.forEach((e => this._reverseMeshDef(e.meshDef)))),
        this._endFaceGroupOffset(t, n),
        n
    }
getMeshsAsync(e, t, o, n) {

    return i(this, void 0, void 0, (function* () {

        let i = [];
        return e  &&  e.mixpaint  &&  e.mixpaint.mixPave ? i = this.getMeshs(e, t, o, n) : (i = yield a.PaintService.instance().getFaceGraphicsDataFromMaterialAsync(t, o, n), i.forEach((e => this._reverseMeshDef(e.meshDef)))), i
    }))
}
getMeshsByArc(e, t, o, i) {

    let l = [];
    if (e.mixpaint  &&  e.mixpaint.mixPave) {

        this._preFaceGroupOffset(t);
        const o = this._getMeshs(e.mixpaint.mixPave, t);
        this._endFaceGroupOffset(t, void 0, o),
        t.segments.forEach((e => {

            const t = e.planePath,
            i = [new r.Line2d(t[3], t[0]), new r.Line2d(t[1], t[2])];
            let a = [];
            o.forEach((e => {

                const t = n.ServiceManager.getFGIService().cutMesh2D(e, i);
                t  &&  a.push(t)
            })), a.length  &&  (a = this.convertMesh(a), s.PaintHandler.convertSegmentMesh(a, e), a.forEach((e => l.push(e))))
    }))
} else this._preFaceGroupOffset(t),
l = a.PaintService.instance().getSurfaceGraphicsDataFromMaterial(t, o, i),
l.forEach((e => this._reverseMeshDef(e.meshDef))),
this._endFaceGroupOffset(t, l);
return l
}
getMeshsByArcAsync(e, t, o, n) {

    return i(this, void 0, void 0, (function* () {

        let i = [];
        return e.mixpaint  &&  e.mixpaint.mixPave ? i = this.getMeshsByArc(e, t, o, n) : (i = yield a.PaintService.instance().getSurfaceGraphicsDataFromMaterialAsync(t, o, n), i.forEach((e => this._reverseMeshDef(e.meshDef)))), i
    }))
}
_getMeshs(e, t) {

    const o = n.ServiceManager.getMathService().getLinesFromVectors(t.bg.outer),
    i = [];
    t.bg.holes  &&  t.bg.holes.length  &&  t.bg.holes.forEach((e => {

        const t = n.ServiceManager.getMathService().isClockWise(e);
        i.push(n.ServiceManager.getMathService().getLinesFromVectors(t ? e : e.slice().reverse()))
    }));
let a,
s = [{

        outer: o,
        holes: i
    }];
if (t.bottomFaceGeometries  &&  t.bottomFaceGeometries.length) {

    const e = t.bottomFaceGeometries.map((e => ({

        outer: n.ServiceManager.getMathService().getLinesFromVectors(e)
    })));
s = n.ServiceManager.getClipperService().clip(s, e, n.ClipMode.Union, new r.Tolerance(n.FloorUnionTolerance)),
a = {

    mergePaths: e
}
}
return n.ServiceManager.getFGIService().toMesh3D(e, s, a)
}
convertMesh(e) {

    return e.map((e => {

        const {

            material: t,
            indices: o,
            vertices: i,
            dimension: r,
            normals: a,
            uvs: s
        } = e, l = t.uvTransform.toArray(), c = (new THREE.Matrix3).fromArray(l);
    let d = new THREE.Matrix3;
    if (t.customized3D) {

        const e = t.customized3D.uvTransform.toArray();
        d = d.fromArray(e)
    }
let h = t.colorMode  ! ==   n.ColorMode.Texture  ||  t.textureUrl ? t.colorMode : n.ColorMode.Color;
const u = t.colorMode   == =  n.ColorMode.Blend ? t.blendColor : t.color,
g = HSCatalog.Manager.instance().getBuildingProductMeta(t.seekId);
return g  &&  g.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Paint)  &&  (h = n.ColorMode.Color), {

    id: void 0,
    dataType: void 0,
    bound: void 0,
    customAttrs: e.customAttrs,
    material: {

        seekId: !t.seekId  ||  t.seekId.includes(n.PaveMetaPrefix) ? HSCore.Material.MaterialIdEnum.generated : t.seekId,
        color: void 0   == =  u ? 16777215 : u,
        colorMode: h,
        textureURI: t.textureUrl,
        normalTexture: t.customized3D ? t.customized3D.textureUrl : "",
        uvTransform: c,
        normalUvTransform: d,
        absoluteUseUVTransform: !0,
        isTransparent: t.isTransparent
    },
meshDef: {

    indices: o,
    indexCount: o.length / 3,
    meshKey: void 0,
    vertexCount: i.length / r,
    vertexNormals: a,
    vertexPositions: i,
    vertexUVs: s
}
}
}))
}
_reverseMeshDef(e) {

    for (let t = 0, o = e.vertexNormals.length; t < o; t++) e.vertexNormals[t] = -e.vertexNormals[t];
    for (let t = 0, o = e.indices.length; t < o; t  +=  3) {

        const o = e.indices[t + 2];
        e.indices[t + 2] = e.indices[t],
        e.indices[t] = o
    }
}
_preFaceGroupOffset(e) {

    var t;
    const o = e.transform  ||  void 0  ! ==   e.left  &&  void 0  ! ==   e.bottom  &&  r.Matrix3.makeTranslate({

        x: e.left,
        y: e.bottom
    });
if (!o  ||  o.isIdentity()) return;
const i = new r.Vector2,
n = e => {

    i.copy(e);
    const t = i.transform(o);
    return e.x = t.x,
    e.y = t.y,
    e
};
e.bg.outer.forEach((e => n(e))),
null   == =  (t = e.bg.holes)  ||  void 0   == =  t  ||  t.forEach((e => {

    e.forEach((e => n(e)))
})),
e.bottomFaceGeometries  &&  (e.bottomFaceGeometries = e.bottomFaceGeometries.map((e => e.map((e => n(e))))))
}
_endFaceGroupOffset(e, t, o) {

    var i;
    const n = (null   == =  (i = e.transform)  ||  void 0   == =  i ? void 0 : i.inversed())  ||  void 0  ! ==   e.left  &&  void 0  ! ==   e.bottom  &&  r.Matrix3.makeTranslate({

        x: -e.left,
        y: -e.bottom
    });
if (!n  ||  n.isIdentity()) return;
const a = new r.Vector2,
s = (e, t) => (a.x = e, a.y = t, a.transform(n));
null  ==  t  ||  t.forEach((e => {

    const t = e.meshDef.vertexPositions,
    o = t.length,
    i = e.dimension  ||  o / e.meshDef.vertexCount;
    for (let e = 0; e < o; e  +=  i) {

        const o = s(t[e], t[e + 1]);
        t[e] = o.x, t[e + 1] = o.y
    }
})),
null  ==  o  ||  o.forEach((e => {

    const t = e.vertices,
    o = t.length,
    i = e.dimension;
    for (let e = 0; e < o; e  +=  i) {

        const o = s(t[e], t[e + 1]);
        t[e] = o.x, t[e + 1] = o.y
    }
}))
}
}
t.MixPaveIntegration = l,
l.ins = new l
}
