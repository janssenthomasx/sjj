/**
 * Module: Shape
 * Original ID: 57027
 * Exports: Shape_IO, Shape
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
t.Shape_IO = t.Shape = void 0;
const n = o(24567),
r = o(91132),
a = o(46368),
s = o(97842),
l = o(55995),
c = o(59145),
d = o(41861);
class h extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this._material = null,
        this._pattern = null,
        this.pattern = null,
        this._pavingOption = a.PavingOption.create(),
        this.originPoints = [],
        this._patternDirtySignalHook = new l.SignalHook(this),
        this._patternResetSignalHook = new l.SignalHook(this),
        this._patternResetOverrideSignalHook = new l.SignalHook(this),
        this._patternSeamWidthChangeHook = new HSCore.Util.SignalHook(this)
    }
copyFrom(e) {

    super.copyFrom(e),
    this._material = e.material ? _.cloneDeep(e.material) : null,
    this._material  &&  (0, s.bindMaterialData)(this, "material", this._material),
    this._pattern = e.pattern ? e.pattern.clone() : null,
    this._pavingOption = e.pavingOption.clone()
}
setMaterial(e) {

    e  &&  (this.material = e)
}
getPattern() {

    return this._pattern
}
setPattern(e) {

    this.pattern = e
}
_setPattern(e, t = !0) {

    d.Logger.console.assert(!e  ||  e instanceof r.Pattern, "invalid value."),
    this._patternDirtySignalHook.unlistenAll(),
    this._patternSeamWidthChangeHook.unlistenAll(),
    this._pattern  &&  (this._pattern.polygon = null),
    this._pattern = e,
    this._pattern  &&  (this._pattern.polygon = this, this._patternDirtySignalHook.listen(this._pattern.signalDirty, this.onPatternDirty), this._patternResetSignalHook.listen(this._pattern.signalReset, this.onPatternReset), this._patternSeamWidthChangeHook.listen(this._pattern.signalSeamWidthChange, this.onPatternSeamWidthChange), this._patternResetOverrideSignalHook.listen(this._pattern.signalResetOverride, this.onPatternResetOverride)),
    t  &&  this._onPatternChanged(e)
}
_onPatternChanged(e) {

}
onPatternSeamWidthChange() {

    this.updateMixGrid()
}
updateMixGrid() {

}
onPatternDirty(e) {

    if (this.pattern) {

        this.dirtyMaterial();
        const e = this.getMixpaint();
        e  &&  e.onPatternChanged(this.pattern)
    }
}
onPatternReset(e) {

}
onPatternResetOverride(e) {

}
getDefaultPavingPos() {

    const e = this.bounding();
    return {

        x: e.x,
        y: e.y
    }
}
isDefaultPavingPoint() {

    return this._pavingOption.type   == =  a.PavingPointTypeEnum.Default
}
setPavingOptionArgs(e) {

    this.pavingOption = this._pavingOption.clone(e)
}
resetPavingOption() {

    this.pavingOption = a.PavingOption.DefaultOption.clone()
}
bounding() {

    const e = this.getPath();
    if (!e.length) return {

        x: 0,
        x2: 0,
        y: 0,
        y2: 0
    };
const t = e[0];
let o = t[0].x,
i = t[0].x,
n = t[0].y,
r = t[0].y;
return t.forEach((e => {

    o = Math.min(e.x, o), i = Math.max(e.x, i), n = Math.min(e.y, n), r = Math.max(e.y, r)
})),
{

    x: o,
    x2: i,
    y: n,
    y2: r
}
}
setOriginPoints(e = []) {

    this.originPoints = _.cloneDeep(e)
}
getMixpaint() {

    let e = this.parent;
    for (; e;) {

        if (e instanceof HSCore.Model.MixPaint) return e;
        e = e.parent
    }
return null
}
partOfGrid() {

    return !1
}
clear(e) {

    this.setMaterial(e),
    this.pattern = void 0,
    this.resetPavingOption()
}
destroy() {

    if (this._disposed) return;
    this._material = null,
    this._pattern = null,
    this.originPoints = [];
    const e = this;
    e._patternDirtySignalHook.dispose(),
    e._patternDirtySignalHook = void 0,
    e._patternResetSignalHook.dispose(),
    e._patternResetSignalHook = void 0,
    e._patternResetOverrideSignalHook.dispose(),
    e._patternResetOverrideSignalHook = void 0,
    e._patternSeamWidthChangeHook.dispose(),
    e._patternSeamWidthChangeHook = void 0,
    super.destroy()
}
onFieldChanged(e, t, o) {

    super.onFieldChanged(e, t, o)
}
}
i([(0, s.EntityField)({

        prefix: "_",
        partialSet(e) {

            this._material = e, e  &&  (this._material.metadata = e.metadata)
        },
    equals(e) {

        return !this.material  &&  !e  ||  !!this.material  &&  this.material.equals(e)
    },
postSet(e, t) {

    this.dirtyMaterial()
}
})], h.prototype, "material", void 0),
i([(0, s.EntityField)({

        prefix: "_",
        partialSet(e) {

            this._setPattern(e)
        },
    equals(e) {

        return this._pattern   == =  e  ||  e  &&  this._pattern  &&  e.id   == =  this._pattern.id
    },
preSet() {

    this._pattern  &&  this._pattern.recycle()
}
})], h.prototype, "pattern", void 0),
i([(0, s.EntityField)({

        prefix: "_",
        partialSet(e) {

            if (!(e instanceof a.PavingOption)) return d.Logger.console.assert(!1, "错误的pavingOption类型"), void this.setPavingOptionArgs(e);
            let t = !1;
            this._pavingOption.rotation  ! ==   e.rotation ? t = !0 : (0, c.nearlyEquals)(this._pavingOption.point.x, e.point.x)  &&  (0, c.nearlyEquals)(this._pavingOption.point.y, e.point.y)  ||  (t = !0), this._pavingOption = e, t  &&  this.updateMixGrid()
        }
})], h.prototype, "pavingOption", void 0),
t.Shape = h;
class u extends n.Entity_IO {

    get savePatternEntity() {

        return !0
    }
dump(e, t, o = !0, i = {
}) {

let n = super.dump(e, void 0, o, i);
const r = n[0];
r.material = e._material  &&  e._material.id,
e._material  &&  HSCore.Material.MaterialData.dumpMaterialData(e._material, i);
const a = e.pavingOption.dump();
return "{
}"  !=  JSON.stringify(a)  &&  (r.pavingOption = a),
e.pattern  &&  this.savePatternEntity  &&  (r.pattern = e.pattern.id, n = n.concat(e.pattern.dump(t, o, i))),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

let i;
if (super.load(e, t, o), HSCore.Util.Version.isEarlierThan(o.version, "0.14") ? (t.material.textureURI  &&  (t.material.colorMode = HSCore.Material.ColorModeEnum.texture, t.material.color = void 0), i = HSCore.Material.MaterialData.create(t.material)) : i = HSCore.Material.MaterialData.loadFromDumpById(t.material, o), i  &&  i.textureURI  &&  !i.textureURIDefault  &&  (i.textureURIDefault = i.textureURI), e._material = i, i  &&  (0, s.bindMaterialData)(e, "material", i), e._pavingOption = a.PavingOption.create(t.pavingOption), t.pattern  &&  (!e.pattern  ||  t.pattern  ! ==   e.pattern.id)) {

    const i = n.Entity.loadFromDumpById(t.pattern, o);
    !i  ||  o.invalidIds  &&  o.invalidIds.includes(i.id)  ||  e._setPattern(i, !1)
}
}
}
t.Shape_IO = u
}
