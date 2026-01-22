/**
 * Module: JunctionBox
 * Original ID: 81063
 * Exports: JunctionBox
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
t.JunctionBox = void 0;
const n = o(55256),
r = o(75312),
a = o(60585),
s = o(14908),
l = o(93596);
class c extends r.BaseObject {

    onChildAdded(e) {

        const t = e.data.entity;
        t  &&  this.createViewModel(t)
    }
onUpdatePosition() {

    this._updateMatrix()
}
onUpdate() {

    this._updateMatrix()
}
toGraphicsData(e = !1) {

    return this._genGraphicData()
}
toGraphicsDataAsync(e) {

    return i(this, void 0, void 0, (function* () {

        return this._genGraphicData()
    }))
}
_genGraphicData() {

    const e = this.entity,
    t = a.TubeMeshCreator.instance.getJunctionBoxMesh(),
    o = t ? this._getBounding(t) : [],
    i = "junctionbox0",
    n = {

        entityId: e.ID,
        graphicsPath: e.ID + i,
        type: HSConstants.GraphicsObjectType.Mesh,
        bounding: new Float32Array(o),
        material: this._getMaterial(),
        component: void 0,
        parentSeekId: e.parentSeekId,
        mesh: i,
        seekId: "",
        instancedArraysEnabled: !0,
        customAttrs: {
        }
},
r = {

    meshKey: i
};
return Object.assign(r, t),
{

    objects: [n],
    meshDefs: [r]
}
}
_getBounding(e) {

    const t = e.vertexPositions,
    o = [];
    for (let e = 0; e < t.length - 2; e  +=  3) {

        const i = new THREE.Vector3(t[e], t[e + 1], t[e + 1]);
        i.applyMatrix4(this._matrixLocal),
        o.push(i)
    }
const i = new n.Box3(o);
return [i.min.x,
    i.min.y,
    i.min.z,
    i.max.x,
    i.max.y,
    i.max.z]
}
_updateMatrix() {

    const e = this.entity,
    t = new THREE.Matrix4,
    o = e.getComponent(s.Model.CWDeviceComp.Type),
    i = o  &&  o.content;
    if (i) {

        const e = s.Util.CWContentUtil.getHostFace(i),
        o = this._getGlobalPosition(i),
        n = this._getContentOrthDisToHostFace(i, e);
        o.add(n);
        const r = new THREE.Vector3(o.x, o.y, o.z);
        if (e instanceof HSCore.Model.Ceiling) r.z = r.z + a.JunctionBoxParam.thickness / 2 - s.Model.CWTubeDiameterEnum.D25 / 2,
        t.setPosition(r);
        else if (e instanceof HSCore.Model.Floor) r.z = r.z - a.JunctionBoxParam.thickness / 2 + s.Model.CWTubeDiameterEnum.D25 / 2,
        t.setPosition(r);
        else if (e instanceof HSCore.Model.Face  &&  e.getMaster() instanceof HSCore.Model.Wall) {

            const e = a.JunctionBoxParam.thickness,
            o = (new THREE.Matrix4).setPosition(new THREE.Vector3(0, 0, -e / 2)),
            n = (new THREE.Quaternion).setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2),
            s = (new THREE.Quaternion).setFromAxisAngle(new THREE.Vector3(0, 0, 1), -Math.PI * i.rotation / 180).multiply(n);
            t.makeRotationFromQuaternion(s),
            t.multiply(o),
            r.z  +=  i.ZSize / 2;
            const l = (new THREE.Matrix4).setPosition(r);
            t.premultiply(l)
        } else t.setPosition(r)
}
this._matrixLocal = t,
l.TransUtil.convertMatrixUnit(this._matrixLocal, void 0)
}
_getMaterial() {

    return {

        color: 6569215
    }
}
_getGlobalPosition(e) {

    const t = e.getUniqueParent(),
    o = new n.Vector3(e);
    if (t) {

        const e = HSCore.Util.Layer.getEntityBaseHeight(t);
        e  &&  o.add(n.Vector3.Z(e))
    }
return o
}
_getContentOrthDisToHostFace(e, t) {

    const o = e.getUniqueParent();
    if (!t  ||  !o) return n.Vector3.O();
    if (t instanceof HSCore.Model.Ceiling  ||  t instanceof HSCore.Model.Floor) {

        const i = HSCore.Util.Layer.getLayerHeight(o);
        let r;
        return r = e.z < i / 3  &&  t instanceof HSCore.Model.Floor ? n.Vector3.Z(-e.z) : n.Vector3.Z(i - e.z),
        r
    }
if (t instanceof HSCore.Model.Face  &&  t.getMaster() instanceof HSCore.Model.Wall) {

    const o = t.worldRawPath2d.outer.find((e => n.MathUtil.isNearlyBigger(e.getLength(), 0)));
    let i = n.Vector3.O();
    if (o) {

        const t = o.getProjectedPtBy(e);
        i = n.Vector3.XY(t.subtract(e))
    }
return i
}
return n.Vector3.O()
}
}
t.JunctionBox = c
}
