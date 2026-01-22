/**
 * Module: NCustomizedParametricBackgroundWall_IO
 * Original ID: 95804
 * Exports: NCustomizedParametricBackgroundWall, NCustomizedParametricBackgroundWall_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedParametricBackgroundWall = t.NCustomizedParametricBackgroundWall_IO = void 0;
const i = o(24567),
n = o(28394),
r = o(55256),
a = o(46973),
s = o(93596),
l = o(82625),
c = o(47264),
d = o(11577);
class h extends a.NCPBackgroundWallBase_IO {

}
t.NCustomizedParametricBackgroundWall_IO = h;
class u extends a.NCPBackgroundWallBase {

    constructor(e = "", t) {

        super(e, t),
        this._singleHooKOnHost = new HSCore.Util.SignalHook(this)
    }
initBackgroundWall(e, t) {

    !1  ! ==   this.parameters.isAutoFit ? (this.parameters.targetFaceInfo = e, this.constructBrep(t ? this.propertyRecord : void 0, !1, t)) : this.parameters.targetFaceInfo = e
}
getOpenDocumentExtra(e, t) {

    const o = this.getInfoByTargetFace(e),
    i = this.doc.designMetadata.get("sizeLimitUnlock");
    return this.useMinMax = t ? this.useMinMax : !i,
    {

        wdh: o.wdh,
        unitScale: .001,
        wallLine: o.wallLine,
        dontCalcPosition: !1,
        calcPosWithWDH: !0,
        useMinMax: this.useMinMax
    }
}
updateModelFromData(e, t) {

    if (e.systemParams) {

        if (!t) {

            this.parameters.isAutoFit  &&  this.updatePositionFromMeta(e.meta, t);
            const {

                W: o,
                D: i,
                H: n
            } = e.systemParams;
        this.XLength = o / 1e3,
        this.YLength = i / 1e3,
        this.ZLength = n / 1e3,
        this.XScale = 1,
        this.YScale = 1,
        this.ZScale = 1
    }
} else e.meta  &&  (this.updatePositionFromMeta(e.meta, t), this.updateSizeFromMeta(e.meta))
}
updatePositionFromMeta(e, t = !1) {

    t  ||  (this.x = e.position.x, this.y = e.position.y, this.z = e.position.z, this.XScale = 1, this.ZScale = 1, 1  ! ==   this.YScale  &&  this.updateYPosition(e.yLength, this.YScale))
}
updateYPosition(e, t) {

    const o = this.parameters.targetFaceInfo;
    if (!o) return;
    const i = o.newOuter ? o.newOuter : o.outer;
    if (!i  ||  !i.length) return;
    const n = s.TransUtil.toXYPlanMatrixUpEx(i, new THREE.Vector3),
    a = (new r.Matrix4).fromArray(n.toArray()),
    l = null  ==  a ? void 0 : a.inversed();
    if (!a  ||  !l) return;
    const c = new r.Vector3(this.x, this.y, this.z).transform(a);
    c.z = c.z + e * (t - 1) / 2;
    const d = c.transform(l);
    this.x = d.x,
    this.y = d.y,
    this.z = d.z
}
initModelDocument(e, t, o) {

    let i = e.targetFaceInfo;
    i  &&  (i.newOuter  ||  i.outer)  ||  (i = this.getTargetFaceInfoBySize(i)),
    this.initBackgroundWallDocument(i, t, o)
}
initBackgroundWallDocument(e, t, o) {

    this.openDocument(e, o),
    this.parameters.targetFaceInfo = e,
    void 0   == =  this.parameters.isAutoFit  &&  (this.parameters.isAutoFit = !0),
    this.constructBrep(o ? this.propertyRecord : void 0, t, o)
}
getWallData(e, t, o, i = !1) {

    const r = HSConstants.Config.ClipBackgroundWallEnable ? void 0 : this._getValidRegions(this.parameters.targetFaceInfo),
    a = this.getOpenDocumentExtra(this.parameters.targetFaceInfo, i);
    a.wdh  &&  Object.assign(o, a.wdh);
    const s = {

        newParams: o,
        validRegion: r,
        patchValidRegion: !0
    },
l = {

    wallLine: a.wallLine,
    useMinMax: a.useMinMax
};
return n.PmWallSDK.getWallData(e, t, s, l)
}
_getValidRegions(e) {

    if (!e) return;
    const t = e.newOuter ? e.newOuter : e.outer,
    o = e.holes  ||  [];
    if (!this._isFaceInfoDivisible(e)) return;
    const i = e => e  &&  e.length ? e.reduce(((t, o, i) => (0  ! ==   i  &&  t.push(new r.Line3d(e[i - 1], o)), i   == =  e.length - 1  &&  t.push(new r.Line3d(o, e[0])), t)), []) : [];
    return {

        outer: i(t),
        holes: o.map((e => i(e)))
    }
}
_isFaceInfoDivisible(e) {

    if (!e) return !1;
    const t = e.newOuter ? e.newOuter : e.outer,
    o = e.holes  ||  [];
    return !!t  &&  !!(4  ! ==   t.length  ||  !HSCore.Util.Math.checkIsRect(t)  ||  o  &&  o.length)
}
getIO() {

    return h.instance()
}
getBaseboardCutterInfo(e) {

    const t = this.host instanceof l.Face ? this.host : e;
    return super.getBaseboardCutterInfo(t)
}
_setHost(e) {

    super._setHost(e),
    this._listenSignalOnHost(e)
}
_listenSignalOnHost(e) {

    this._singleHooKOnHost.unlistenAll(),
    e  &&  e instanceof l.Face  &&  !(e instanceof c.Floor)  &&  d.NCPBackgroundWallBaseUtil.getSameLineFaceForClip(e).forEach((e => {

        this._singleHooKOnHost.listen(e.signalDirty, (e => {

            "geometry"   == =  e.data.type  &&  (this.dirtyClipGeometry(), this.dirtyMaterial(), this.dirtyChildModels(!0, !0, !0))
        }))
}))
}
mirror(e) {

    if (super.mirror(e), !this.parameters.isAutoFit) {

        const t = new r.Vector3(this);
        t.transform(e.matrix4),
        this.x = t.x,
        this.y = t.y,
        this.z = t.z
    }
}
}
t.NCustomizedParametricBackgroundWall = u,
i.Entity.registerClass(HSConstants.ModelClass.NCustomizedParametricBackgroundWall, u)
}
