/**
 * Module: NCPBackgroundWallArray_IO
 * Original ID: 1315
 * Exports: NCPBackgroundWallArray, NCPBackgroundWallArray_IO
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
t.NCPBackgroundWallArray = t.NCPBackgroundWallArray_IO = void 0;
const n = o(24567),
r = o(28309),
a = o(55995),
s = o(62781),
l = o(72517),
c = o(46559),
d = o(30522),
h = o(55391);
class u extends r.ParametricModelArray_IO {

}
t.NCPBackgroundWallArray_IO = u;
class g extends r.ParametricModelArray {

    constructor(e = "", t) {

        super(e, t),
        this._dirtyClip = !1,
        this.signalArrayChanged = new a.Signal(this),
        this._signalHook = new HSCore.Util.SignalHook(this),
        this.signalClipDirty = new a.Signal(this),
        this._signalHook.listen(this.signalClipDirty, (e => {

            this._dirtyClip = !0
        }))
}
destroy() {

    this.signalClipDirty.dispose(),
    this.signalClipDirty = void 0,
    super.destroy()
}
_createArrayContent() {

    return new h.NCPBackgroundWallContent
}
initArray(e) {

    super.initArray(e),
    this.dirtyClipGeometry()
}
_enableClip() {

    return !(!this._dirtyClip  ||  !HSConstants.Config.ClipBackgroundWallEnable  ||  this.isFlagOn(n.EntityFlagEnum.hidden)  ||  this.getParentsInPath().some((e => e.isFlagOn(n.EntityFlagEnum.hidden))))
}
dirtyClipGeometry(e) {

    this._graphicsData = void 0,
    this.signalClipDirty.dispatch({

        type: d.EntityEventType.Clip
    }),
this.dirty({

    type: d.EntityEventType.Geometry
}, e),
this._boundDirty = !0,
this._clipTask = c.NCPClipTaskManager.addClipTask(this.id, this._clipGeom.bind(this), this),
this.signalArrayChanged.dispatch()
}
getUnClippedGraphicsData() {

    const e = {

        faces: new Map,
        edges: new Map,
        contents: new Map
    };
if (!this.eId  ||  !this.srcId) return e;
const t = this.getUniqueParent();
if (!t) return e;
const o = t.getChildByEId(this.srcId);
let i;
if (i = o ? this.getSrcModelGraphicsData(o) : t.getBrepGraphicsDataByEId(this.srcId), !i) return e;
const n = this.matrixes,
r = (null  ==  n ? void 0 : n.length)  ||  0;
return null  ==  n  ||  n.forEach(((t, o) => {

    let n = _.cloneDeep(i);
    if (o   == =  r - 1) {

        const e = this.getClipCoord();
        e  &&  (n = s.GraphicsCutter.getInstance().clipGeomByPlanes(n, [e]))
    }
const a = this.transformGraphicsData(n, t);
a.faces.forEach(((t, i) => {

    const n = i + `-${
        this.id
    }>${
    o
}`;
t.meshKey = n, e.faces.set(n, t)
})), a.edges.forEach(((t, i) => {

const n = i + `-${
    this.id
}>${
o
}`;
t.meshKey = n, e.edges.set(n, t)
}))
})),
e
}
getGraphicsData() {

    var e;
    if (!this._graphicsData) {

        let t = super.getGraphicsData();
        this._enableClip() ? t = this._clipTask ? this._clipTask.run(t) : this._clipGeom(t) : null   == =  (e = this._clipTask)  ||  void 0   == =  e  ||  e.delete(),
        this._graphicsData = t
    }
return this._dirtyClip = !1,
this._graphicsData
}
_clipGeom(e) {

    const t = l.NCustomizedFeatureModelUtil.getObstacleInfos(this);
    if (t  &&  t.length) {

        const o = t[0].baseCoord,
        i = {

            isBackgroundWallArray: !0
        };
    return s.GraphicsCutter.getInstance().clipGeomByObstacles(e, t, o, i)
}
return e
}
transformMatrixes(e) {

    const t = this.getUniqueParent(),
    o = e;
    if (t  &&  t  ! ==   this.srcModel  &&  this.srcModel instanceof HSCore.Model.NCPBackgroundWallSubpart  &&  this.srcModel.subpartMatrix) {

        const e = this.srcModel.subpartMatrix;
        o.forEach((t => {

            t.multiply(e)
        }))
}
return o
}
getGraphicsDataAsync() {

    const e = Object.create(null, {

        getGraphicsData: {

            get: () => super.getGraphicsData
        }
});
return i(this, void 0, void 0, (function* () {

    return new Promise((t => i(this, void 0, void 0, (function* () {

        var o;
        if (!this._graphicsData) {

            let t = e.getGraphicsData.call(this);
            this._enableClip() ? t = this._clipTask ? this._clipTask.run(t) : this._clipGeom(t) : null   == =  (o = this._clipTask)  ||  void 0   == =  o  ||  o.delete(), this._graphicsData = t
        }
    this._dirtyClip = !1, t(this._graphicsData)
}))))
}))
}
getIO() {

    return u.instance()
}
}
t.NCPBackgroundWallArray = g,
n.Entity.registerClass(HSConstants.ModelClass.NCPBackgroundWallArray, g)
}
