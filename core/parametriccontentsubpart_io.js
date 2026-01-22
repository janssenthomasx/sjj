/**
 * Module: ParametricContentSubpart_IO
 * Original ID: 23875
 * Exports: ParametricContentSubpart, ParametricContentSubpart_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParametricContentSubpart = t.ParametricContentSubpart_IO = void 0;
const i = o(24567),
n = o(6087),
r = o(28394),
a = o(72517),
s = o(55256);
class l extends n.ParametricContentBase_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i);
    return n[0].eId = e.eId,
    n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.eId = t.eId
}
}
t.ParametricContentSubpart_IO = l;
class c extends n.ParametricContentBase {

    constructor(e = "", t) {

        super(e, t)
    }
getSDKData(e, t, o, i = !1) {

    const n = this.getOpenDocumentExtra(void 0, i),
    a = {

        newParams: Object.assign(Object.assign({
        }, this.subpartParams), o),
    patchValidRegion: !0
},
s = {

    useMinMax: n.useMinMax
};
return r.PmWallSDK.getWallData(e, t, a, s)
}
initModelDocument(e, t, o) {

    const i = this.sizeInfo;
    o  ||  this.initParametricContentDocument(i, t, o)
}
getOpenDocumentExtra(e, t) {

    const o = this.getEIdPath(),
    i = [HSConstants.ModelClass.ParametricCurtain,
        HSConstants.ModelClass.ParametricBathroomCabinet],
    n = a.NCustomizedFeatureModelUtil.getParentByEntityTypes(this, i);
    return {

        wdh: void 0,
        unitScale: .001,
        dontCalcPosition: !0,
        calcPosWithWDH: !1,
        eIdPath: o,
        hideFaces: this.hideFaces,
        useMinMax: !1,
        topLevelId: {

            seekId: n  &&  n.metadata.seekId,
            entityId: n.id
        }
}
}
isContentInRoom(e, t = !1) {

    const o = a.NCustomizedFeatureModelUtil.getParentByEntityTypes(this, [HSConstants.ModelClass.ParametricCurtain, HSConstants.ModelClass.ParametricBathroomCabinet]);
    return !!o  &&  o.isContentInRoom(e)
}
getEIdPath() {

    const e = [];
    return this.parent instanceof c  &&  this.parent.eId  &&  e.push(...this.parent.getEIdPath()),
    this.eId ? (e.push({

        eId: this.eId,
        idx: 0
    }), e) : []
}
updateModelFromData(e, t) {

    if (e.systemParams  &&  !t) {

        const {

            W: t,
            D: o,
            H: i
        } = e.systemParams;
    this.XLength = t / 1e3,
    this.YLength = o / 1e3,
    this.ZLength = i / 1e3,
    this.XScale = 1,
    this.YScale = 1,
    this.ZScale = 1
}
}
updateSubpartMeta(e, t) {

    this.eId = e.eId,
    this.docFile = e.docFile,
    this.subpartMatrix = e.matrix,
    this.subpartParams = e.params,
    this.visible = void 0   == =  e.visible  ||  e.visible,
    this.hideFaces = t
}
getFrontProjectionPlane() {

    const e = -this.YSize;
    return s.Plane.makePlaneByPointNormal(new s.Vector3(0, e, 0), new s.Vector3(0, -1, 0).rotate(new s.Vector3, s.Vector3.Z(), THREE.Math.degToRad(this.ZRotation)), new s.Vector3(1, 0, 0).rotate(new s.Vector3, s.Vector3.Z(), THREE.Math.degToRad(this.ZRotation)))
}
getTopProjectionPlane() {

    return s.Plane.makePlaneByPointNormal(new s.Vector3(0, 0, 0), s.Vector3.Z().rotate(new s.Vector3, s.Vector3.Y(), THREE.Math.degToRad(this.YRotation)), new s.Vector3(1, 0, 0).rotate(new s.Vector3, s.Vector3.Y(), THREE.Math.degToRad(this.YRotation)))
}
updateSubpart() {

    if (this.subpartMatrix) {

        const e = new THREE.Vector3,
        t = new THREE.Quaternion,
        o = new THREE.Vector3,
        i = new THREE.Euler;
        (new THREE.Matrix4).fromArray(this.subpartMatrix.toArray()).decompose(e, t, o),
        i.setFromQuaternion(t, "YZX"),
        this.x = e.x,
        this.y = e.y,
        this.z = e.z,
        this.XRotation = -THREE.Math.radToDeg(i.x),
        this.YRotation = -THREE.Math.radToDeg(i.y),
        this.ZRotation = -THREE.Math.radToDeg(i.z)
    }
}
get properties() {

    const e = this.subpartParams ? this.subpartParams : {
    };
return new Map(Object.entries(e))
}
getDocFile() {

    return this.docFile ? this.docFile : this.metadata.parametricMeta
}
getIO() {

    return l.instance()
}
}
t.ParametricContentSubpart = c,
i.Entity.registerClass(HSConstants.ModelClass.ParametricContentSubpart, c)
}
