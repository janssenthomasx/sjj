/**
 * Module: SoftCloth
 * Original ID: 89998
 * Exports: SoftCloth_IO, SoftCloth, XScale, YScale, ZScale, XRotation, YRotation, ZRotation, XLength, YLength, ZLength
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.SoftCloth_IO = t.SoftCloth = void 0;
const n = o(20551),
r = o(24567),
a = o(55995),
s = o(59145),
l = o(97842);
class c extends n.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return e.updateSimulationMeta(),
    r.simulatedContent = Object.assign({
    }, e.simulatedContent),
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o),
    e.setSimulationContent(t.simulatedContent),
    e.simulatedMeta = e.dealMeta(t.simulatedContent.jid, o)
}
}

function d() {

    return (e, t) => {

        const o = {

            get() {

                return this.isSimulated  &&  (0, l.isValidNumber)(this.simulatedContent[t]) ? Number(this.simulatedContent[t]) : this["__" + t]
            },
        partialSet(e) {

            this._setFieldValue(t, e)
        },
    equals(e) {

        return this._fieldValueEquals(t, e)
    }
};
return (0, l.EntityField)(o)(e, t)
}
}
t.SoftCloth_IO = c;
class h extends n.Content {

    constructor(e = "", t) {

        super(e, t),
        this.hard = 1,
        this.signalSimulatedContentChanged = new a.Signal(this),
        this.simulatedContent = {

            x: 0,
            y: 0,
            z: 0,
            XLength: 1,
            YLength: 1,
            ZLength: 1,
            XScale: 1,
            YScale: 1,
            ZScale: 1,
            XRotation: 0,
            YRotation: 0,
            ZRotation: 0,
            jid: "",
            model3d: "",
            modelPosUrl: ""
        }
}
static create(e) {

    if (!e  ||  !e.contentType) return log.error(`SoftCloth.create: invalid input metadata '${
        JSON.stringify(e)
    }'.`, "HSCore.CreateEntity.Error"),
null;
const t = new h;
return e  &&  (t.initByMeta(e), t.setDefaultMaterial()),
t
}
get isSimulated() {

    return !!this.simulatedContent  &&  !!this.simulatedContent.jid
}
get XSize() {

    return (this.isSimulated ? this.simulatedContent.XLength : this.XLength) * this.XScale
}
get YSize() {

    return (this.isSimulated ? this.simulatedContent.YLength : this.YLength) * this.YScale
}
get ZSize() {

    return (this.isSimulated ? this.simulatedContent.ZLength : this.ZLength) * this.ZScale
}
_setFieldValue(e, t) {

    const o = this;
    let i = t;
    if (this.isSimulated) {

        const n = this.simulatedContent,
        r = t - n[e];
        n[e] = t,
        i = o["__" + e] + r
    }
o["__" + e] = i
}
_fieldValueEquals(e, t) {

    const o = this;
    let i = t;
    if (this.isSimulated) {

        const n = this.simulatedContent,
        r = t - n[e];
        n[e] = t,
        i = o["__" + e] + r
    }
return (0, s.nearlyEquals)(o["__" + e], i)
}
restoreSoftCloth() {

    this.isSimulated  &&  this.setSimulationContent({

        x: this.x,
        y: this.y,
        z: this.z,
        XScale: this.XScale,
        YScale: this.YScale,
        ZScale: this.ZScale,
        XRotation: this.XRotation,
        YRotation: this.YRotation,
        ZRotation: this.ZRotation,
        XLength: this.XLength,
        YLength: this.YLength,
        ZLength: this.ZLength,
        jid: "",
        model3d: "",
        modelPosUrl: ""
    }),
this.forEachContent((e => {

    e.assignTo(null)
}))
}
resizeRestoreSimulatedSoftCloth() {

    this.isSimulated  &&  this.setSimulationContent({

        x: this.x,
        y: this.y,
        z: this.z,
        XRotation: this.XRotation,
        YRotation: this.YRotation,
        ZRotation: this.ZRotation,
        XLength: this.XLength,
        YLength: this.YLength,
        ZLength: this.ZLength,
        jid: "",
        model3d: "",
        modelPosUrl: ""
    }),
this.forEachContent((e => {

    this.removeContent(e.id), e.assignTo(null)
}))
}
setSimulationContent(e) {

    if (!e) return;
    const t = this.simulatedContent;
    t.x = e.x,
    t.y = e.y,
    t.z = e.z,
    t.XScale = e.XScale,
    t.YScale = e.YScale,
    t.ZScale = e.ZScale,
    t.XRotation = e.XRotation,
    t.YRotation = e.YRotation,
    t.ZRotation = e.ZRotation,
    t.XLength = e.XLength,
    t.YLength = e.YLength,
    t.ZLength = e.ZLength,
    t.jid = e.jid,
    t.model3d = e.model3d,
    t.modelPosUrl = e.modelPosUrl,
    this.signalSimulatedContentChanged.dispatch(),
    this.dirtyGeometry()
}
updateSimulationMeta() {

    if (!this.isSimulated) return;
    const e = this.simulatedMeta;
    e  &&  e.model3d  &&  (this.simulatedContent.model3d = e.model3d)
}
getRelatedMetaDatas() {

    if (!this.isSimulated) return [];
    const e = this.simulatedContent;
    return [{

            id: e.jid,
            seekId: e.jid,
            XLength: e.XLength,
            YLength: e.YLength,
            ZLength: e.ZLength,
            model3d: e.model3d
        }]
}
moveAlongAxis(e, t) {

    super.moveAlongAxis(e, t),
    this.forEachContent((function (o) {

        o.moveAlongAxis(e, t)
    }), this)
}
rotateAround(e, t) {

    if (!this.isSimulated) return void super.rotateAround(e, t);
    const o = HSCore.Util.Math.rotatePointCW(e, this.simulatedContent, t);
    this.ZRotation = (this.simulatedContent.ZRotation + t) % 360,
    this.x = o.x,
    this.y = o.y
}
getIO() {

    return c.instance()
}
destroy() {

    this._disposed  ||  (this.signalSimulatedContentChanged.dispose(), this.signalSimulatedContentChanged = void 0, super.destroy())
}
}
i([d()], h.prototype, "x", void 0),
i([d()], h.prototype, "y", void 0),
i([d()], h.prototype, "z", void 0),
i([d()], h.prototype, "XRotation", void 0),
i([d()], h.prototype, "YRotation", void 0),
i([d()], h.prototype, "ZRotation", void 0),
i([d()], h.prototype, "XScale", void 0),
i([d()], h.prototype, "YScale", void 0),
i([d()], h.prototype, "ZScale", void 0),
i([d()], h.prototype, "XLength", void 0),
i([d()], h.prototype, "YLength", void 0),
i([d()], h.prototype, "ZLength", void 0),
t.SoftCloth = h,
r.Entity.registerClass(HSConstants.ModelClass.NgSoftCloth, h)
}
