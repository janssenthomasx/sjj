/**
 * Module: TgHole_IO
 * Original ID: 76163
 * Exports: TgHole, BizType, TgHole_IO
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
t.TgHole = t.BizType = t.TgHole_IO = void 0;
const n = o(97842),
r = o(24567),
a = o(86866),
s = o(7325),
l = o(74386),
c = o(55256),
d = o(62266);
class h extends r.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.sId = e.sourceId,
    r.cNames = Array.from(e._curLinkNames),
    r.bType = e.bizType,
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    super.load(e, t, o);
    const {

        cNames: i
    } = t,
n = {
};
i  &&  (n._curLinkNames = new Set(i)),
r.Entity_IO.setEntityFields(e, n)
}
postLoad(e, t) {

    super.postLoad(e, t)
}
}
var u;
t.TgHole_IO = h,
function (e) {

    e.Wall = "Wall",
    e.Slab = "Slab"
}(u = t.BizType  ||  (t.BizType = {
}));
class g extends r.Entity {

    isRoot() {

        return !0
    }
getIO() {

    return h.instance()
}
static load(e, t) {

    const o = new g({

        id: e.id,
        sourceId: e.sId,
        bizType: e.bType
    });
return o.load(e, t),
o
}
constructor(e) {

    super(e.id),
    this.bizType = u.Wall,
    this._curLinkNames = new Set,
    this.linkFaces = [];
    const t = {

        bizType: e.bizType  ||  u.Wall
    };
this.setInternalFields(t),
this.sourceId = e.sourceId  ||  "",
this.source = this.doc.getEntityById(this.sourceId)
}
isValid() {

    return this.source instanceof a.Opening  ||  this.source instanceof s.ParametricOpening  ||  this.source instanceof d.DOpening
}
isEmpty() {

    var e;
    return !this._curLinkNames.size  &&  !(null   == =  (e = this._nextLinkNames)  ||  void 0   == =  e ? void 0 : e.size)
}
hasChange() {

    return void 0  ! ==   this._nextLinkNames
}
setNextLinkNames(e) {

    this._isSameLinkNames(e, this._curLinkNames)  ||  (this._nextLinkNames = e)
}
refreshLinkNames() {

    this._nextLinkNames  &&  (this._curLinkNames = new Set(this._nextLinkNames), this._nextLinkNames = void 0)
}
refreshLinkFaces(e) {

    const t = new Set;
    if (this.isValid())
    if (this.bizType   == =  u.Wall) {

        const o = (this.source instanceof HSCore.Model.Opening  ||  this.source instanceof HSCore.Model.DOpening ? [this.source.bottomProfile] : this.source.bottomProfile).map((e => new c.Loop(e))),
        i = new Set;
        e.roomBuilder.topoFaces.forEach((e => {

            e instanceof l.WallTopoFace  &&  !e.isAux  &&  void 0  ! ==   e.coEdge  &&  this._curLinkNames.has(e.topoName.id)  &&  i.add(e.topoKey)
        }));
    const n = new Map;
    e.roomBuilder.faceMap.forEach(((e, t) => {

        i.has(e.originKey)  &&  (n.has(e.originKey)  ||  n.set(e.originKey, []), n.get(e.originKey).push(this.doc.getEntityById(t)))
    })),
n.forEach((e => {

    1   == =  e.length ? t.add(e[0]) : e.forEach((e => {

        var i;
        if (null   == =  (i = e.faceInfo)  ||  void 0   == =  i ? void 0 : i.curve) {

            const i = new c.PolyCurve([e.faceInfo.curve]);
            c.MathAlg.BoolOperate2d.polylineIntersect(i, o, !0).length > 0  &&  t.add(e)
        }
}))
}))
} else this.bizType   == =  u.Slab  &&  e.slabBuilder.faceObjs.forEach((e => {

!e.obj.isAux  &&  this._curLinkNames.has(e.id)  &&  t.add(this.doc.getEntityById(e.id))
}));
this.linkFaces = Array.from(t)
}
get allLinkNames() {

    var e;
    const t = new Set;
    return this._curLinkNames.forEach((e => t.add(e))),
    null   == =  (e = this._nextLinkNames)  ||  void 0   == =  e  ||  e.forEach((e => t.add(e))),
    Array.from(t)
}
get oldLinkNames() {

    return Array.from(this._curLinkNames)
}
get linkNames() {

    return this._nextLinkNames ? Array.from(this._nextLinkNames) : Array.from(this._curLinkNames)
}
get shellInfos() {

    return this.source.shellInfos
}
_isSameLinkNames(e, t) {

    return e.size   == =  t.size  &&  (!e.size  ||  Array.from(e).every((e => t.has(e))))
}
}
i([(0, n.EntityField)()], g.prototype, "bizType", void 0),
i([(0, n.EntityField)()], g.prototype, "_curLinkNames", void 0),
i([(0, n.EntityField)()], g.prototype, "_nextLinkNames", void 0),
i([(0, n.EntityField)()], g.prototype, "linkFaces", void 0),
t.TgHole = g
}
