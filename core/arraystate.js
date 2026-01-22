/**
 * Module: ArrayState
 * Original ID: 38026
 * Exports: ArrayState
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ArrayState = void 0;
const i = o(18439),
n = o(12399),
r = o(98737),
a = o(40579),
s = o(24567);
class l extends i.State {

    constructor(e = "", t) {

        super(e, t),
        this.__children = []
    }
get children() {

    return this.__children
}
addItem(e, t = !0) {

    t  &&  this.dispatchValueChanging(this, this),
    this.__children.push(e),
    this._bindChildState(e),
    t  &&  this.dispatchValueChanged(this, this)
}
removeItem(e, t = !0) {

    const o = e instanceof i.State ? e : this.children.find((t => t.id   == =  e));
    o  &&  (t  &&  this.dispatchValueChanging(this, this), this.__children.xRemove(o), this._unbindChildState(o), t  &&  this.dispatchValueChanged(this, this))
}
addPoint(e) {

    this.addItem(e)
}
removePoint(e) {

    this.removeItem(e)
}
init(e, t = void 0) {

    this.dispatchValueChanging(this, this),
    this.localId = e.localId,
    this.name = e._des,
    this.isEditable = e.isEditable,
    e.value.forEach((e => {

        const o = t[e];
        this.addItem(o, !1)
    })),
this.dispatchValueChanged(this, this)
}
verify() {

    return this.id  &&  (this.name  ||  this.localId)  &&  this.__persistable  &&  this.children.every((e => e.verify()))
}
verifyBeforeDump() {

    return this.verify()
}
dump(e, t = {
}) {

let o = super.dump(e, t);
return o[0].children = this.children.map((e => e.id)),
this.children.forEach((e => {

    const n = i.State.dumpState(e, t);
    o = o.concat(n)
})),
e  &&  e(o, this),
o
}
load(e, t = {
}) {

super.load(e, t),
this.__children.forEach((e => {

    this._unbindChildState(e)
})),
this.__children = [],
Array.from(new Set(e.children)).forEach((e => {

    const o = i.State.loadFromDumpById(e, t);
    o  &&  this.addItem(o, !1)
}))
}
toArray() {

    return this.toPath()
}
toPath() {

    const e = this.children,
    t = [];
    for (let o = 0, i = e.length; o < i; ++o) {

        const s = e[o];
        if (s instanceof n.Arc2DState) {

            const n = o - 1 < 0 ? i - 1 : o - 1,
            r = e[o + 1   == =  i ? 0 : o + 1],
            a = e[n],
            l = s.getDiscretePoints(r, a);
            t.xPushCollection(l)
        } else s instanceof r.Point2DState ? t.push({

        x: s.x,
        y: s.y
    }) : s instanceof a.PointState  &&  t.push({

    x: s.x,
    y: s.y,
    z: s.z
})
}
return this._combineSamePoint(t)
}
_combineSamePoint(e) {

    const t = [];
    return e.reduce(((e, o) => (e.x   == =  o.x  &&  e.y   == =  o.y  &&  e.z   == =  o.z  ||  t.push(o), t.slice(-1)[0])), {
    }),
t
}
}
t.ArrayState = l,
l.Class = HSConstants.ModelClass.ArrayState,
i.State.registerClass(l.Class, l),
i.State.registerClass("hsw.core.state.ArrayState", l),
s.Entity.registerClass(l.Class, l),
s.Entity.registerClass("hsw.core.state.ArrayState", l)
}
