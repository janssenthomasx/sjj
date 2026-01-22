/**
 * Module: PatternBlock_IO
 * Original ID: 3499
 * Exports: PatternBlock, PatternBlock_IO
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
t.PatternBlock = t.PatternBlock_IO = void 0;
const n = o(42395),
r = o(24567),
a = o(97842),
s = o(41861);
class l extends n.MixBlock_IO {

    static instance() {

        return l._PatternBlock_IO_instance  ||  (l._PatternBlock_IO_instance = new l),
        l._PatternBlock_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return r.key = e.key,
r.localId = e.localId,
r.originalMaterial = e._originalMaterial  &&  e._originalMaterial.id,
e._originalMaterial  &&  HSCore.Material.MaterialData.dumpMaterialData(e._originalMaterial, i),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.key = t.key,
e.localId = t.localId,
HSCore.Util.Version.isEarlierThan(o.version, "0.14") ? e._originalMaterial = HSCore.Material.MaterialData.create(t.originalMaterial) : e._originalMaterial = HSCore.Material.MaterialData.loadFromDumpById(t.originalMaterial, o),
HSCore.Util.Version.isEarlierThan(o.version, "0.19")  &&  (e._originalMaterial.offsetX = -e._originalMaterial.offsetX  ||  0, e.material.offsetX = -e.material.offsetX  ||  0)
}
}
t.PatternBlock_IO = l;
class c extends n.MixBlock {

    constructor(e = "", t) {

        super(e, t),
        this._key = "",
        this.key = "",
        this._localId = "",
        this.localId = "",
        this._originalMaterial = null,
        this.key = e
    }
static create(e, t) {

    const o = new c;
    return o.__points = e.map((e => ({

        x: e.x,
        y: e.y
    }))),
o.originPoints = e.map((e => ({

    x: e.x,
    y: e.y
}))),
t  &&  (o.__holes = t),
o
}
get keyInString() {

    let e = "";
    return this.key  &&  void 0  ! ==   this.key.x  &&  void 0  ! ==   this.key.y  &&  (e = `${
        this._localId
    }-${
    Number(this.key.x)
}-${
Number(this.key.y)
}`),
e
}
_setOriginalMaterial(e) {

    e  &&  e.textureURI  &&  -1  ! ==   e.textureURI.indexOf("Product")  &&  s.Logger.console.assert(!1, "should not set a generated url"),
    this._originalMaterial = e.clone(),
    this._originalMaterial.metadata = e.metadata
}
getIO() {

    return l.instance()
}
partOfGrid() {

    return this.parent instanceof HSCore.Model.PatternGrid
}
isPartOfExtPaint() {

    return !1
}
getOuterPoints() {

    const e = this.points.map((e => ({

        x: e.x,
        y: e.y
    }))),
t = [e],
o = [];
for (let i = 0; i < e.length; i++)
for (let n = 0; n < t[0].length; n++) {

    const r = e[i],
    a = t[0][n];
    if (HSCore.Util.Math.nearlyEquals(r.x, a.x)  &&  HSCore.Util.Math.nearlyEquals(r.y, a.y)) {

        o.push(r);
        break
    }
}
return o
}
assignFrom(e) {

    this.material = e.material,
    this.originalMaterial = e.material,
    this.pavingOption = e.pavingOption
}
setMaterial(e, t = !1) {

    e  &&  (this.material  &&  e.equals(this.material)  ||  (this._originalMaterial  &&  !t  ||  (this.originalMaterial = e), this.material = e.clone(), this.parent ? (this.parent.addModifiedBlocks([this]), this.parent.dirtyBlocks(this)) : this.dirtyMaterial()))
}
copyFrom(e) {

    super.copyFrom(e),
    this._key = e.key,
    this._localId = e.localId,
    this._originalMaterial = _.cloneDeep(e.originalMaterial)
}
clone() {

    const e = new c;
    return e.copyFrom(this),
    e
}
getPattern() {

    return this.pattern ? this.pattern : this.parent  &&  this.parent.parent ? this.parent.parent.pattern : null
}
getMaterial() {

    return this.material
}
}
i([(0, a.EntityField)({

        prefix: "_"
    })], c.prototype, "key", void 0),
i([(0, a.EntityField)({

        prefix: "_"
    })], c.prototype, "localId", void 0),
i([(0, a.EntityField)({

        get() {

            return this._originalMaterial  ||  this.material
        },
    partialSet(e) {

        this._setOriginalMaterial(e)
    }
})], c.prototype, "originalMaterial", void 0),
i([(0, a.EntityField)({

        prefix: "_"
    })], c.prototype, "anchorPointIndex", void 0),
i([(0, a.EntityField)({

        prefix: "_"
    })], c.prototype, "absoluteMass", void 0),
t.PatternBlock = c,
r.Entity.registerClass(HSConstants.ModelClass.PatternBlock, c)
}
