/**
 * Module: ParametricModelContent_IO
 * Original ID: 53697
 * Exports: ParametricModelContent, ParametricModelContent_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParametricModelContent = t.ParametricModelContent_IO = void 0;
const i = o(20551),
n = o(24567),
r = o(55256),
a = o(67171),
s = o(40747),
l = o(72517),
c = o(55995),
d = o(30522);
class h extends i.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.eId = e.eId,
    r.uId = e.uId,
    r.srcId = e.srcId,
    r.isSourceModel = e.isSourceModel,
    n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.eId = t.eId,
e.uId = t.uId,
e.srcId = t.srcId,
e.isSourceModel = t.isSourceModel
}
}
t.ParametricModelContent_IO = h;
class u extends i.Content {

    constructor(e = "", t) {

        super(e, t),
        this.splitPlanes = [],
        this.signalClipDirty = new c.Signal(this)
    }
destroy() {

    this.signalClipDirty.dispose(),
    this.signalClipDirty = void 0,
    super.destroy()
}
dirtyClipGeometry(e) {

    this.signalClipDirty.dispatch({

        type: d.EntityEventType.Clip
    }),
this.dirty({

    type: d.EntityEventType.Geometry
}, e),
this._boundDirty = !0
}
initContent(e) {

    this.contentInfo = e,
    this.eId = e.eId,
    this.uId = this.eId,
    this._transformRotation(e),
    this.XScale = e.xyzLength.x / this.XLength,
    this.YScale = e.xyzLength.y / this.YLength,
    this.ZScale = e.xyzLength.z / this.ZLength,
    this.visible = void 0   == =  e.visible  ||  e.visible,
    this.splitPlanes.length = 0,
    this.initMaterial(e.materials)
}
isContentInRoom(e) {

    const t = [HSConstants.ModelClass.ParametricCurtain,
        HSConstants.ModelClass.ParametricBathroomCabinet],
    o = l.NCustomizedFeatureModelUtil.getParentByEntityTypes(this, t);
    return !!o  &&  o.isContentInRoom(e)
}
initMaterial(e) {

    e  &&  e.forEach(((e, t) => {

        const o = e.seekId;
        if (!o) return;
        const i = a.Manager.instance().getProductBySeekIdSync(o, void 0);
        if (i) {

            const e = s.Material.create(i);
            this.setMaterial(t, e)
        }
}))
}
copyFrom(e) {

    this.x = e.x,
    this.y = e.y,
    this.z = e.z,
    this.XRotation = e.XRotation,
    this.YRotation = e.YRotation,
    this.ZRotation = e.ZRotation,
    this.XLength = e.XLength,
    this.YLength = e.YLength,
    this.ZLength = e.ZLength,
    this.XScale = e.XScale,
    this.YScale = e.YScale,
    this.ZScale = e.ZScale,
    this.visible = e.visible,
    this.materialsMap = e.materialsMap,
    this.contentInfo = e.contentInfo
}
updatePosition(e) {

    this.x = e.x,
    this.y = e.y,
    this.z = e.z
}
_transformRotation(e) {

    const t = e.rotation,
    o = r.Matrix4.makeRotateX(THREE.Math.degToRad(t.x)),
    i = r.Matrix4.makeRotateY(THREE.Math.degToRad(t.y)),
    n = r.Matrix4.makeRotateZ(THREE.Math.degToRad(t.z)),
    a = o.preMultiply(i).preMultiply(n),
    s = new THREE.Euler,
    l = new THREE.Matrix4;
    l.fromArray(a.toArray()),
    s.setFromRotationMatrix(l, "XYZ"),
    this.XRotation = THREE.Math.radToDeg(-s.x),
    this.YRotation = THREE.Math.radToDeg(-s.y),
    this.ZRotation = THREE.Math.radToDeg(-s.z);
    const c = e.xyzLength.z / 2,
    d = THREE.Math.degToRad(this.YRotation),
    h = -c * Math.sin(d),
    u = c * (Math.cos(d) - 1);
    this.x = e.position.x + h,
    this.y = e.position.y,
    this.z = e.position.z + u
}
getIO() {

    return h.instance()
}
}
t.ParametricModelContent = u,
n.Entity.registerClass(HSConstants.ModelClass.ParametricModelContent, u)
}
