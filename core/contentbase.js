/**
 * Module: ContentBase
 * Original ID: 8202
 * Exports: ContentBase_IO, ContentBase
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
t.ContentBase_IO = t.ContentBase = void 0;
const n = o(24567),
r = o(97842);
class a extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.x = e.x,
    r.y = e.y,
    r.z = e.z,
    r.XRotation = e.XRotation,
    r.YRotation = e.YRotation,
    r.ZRotation = e.ZRotation,
    r.XScale = e.XScale,
    r.YScale = e.YScale,
    r.ZScale = e.ZScale,
    r.isScalable = e.isScalable,
    r.flip = e.flip,
    r.XLength = e.XLength,
    r.YLength = e.YLength,
    r.ZLength = e.ZLength,
    e.isOpened  &&  (r.animations = [{

            type: "rotation",
            angle: e.angle,
            anchor: e.anchor,
            axis: e.anchorAxis
        }]),
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    i.__x = t.x,
    i.__y = t.y,
    i.__z = t.z,
    i.__XRotation = t.XRotation  ||  0,
    i.__YRotation = t.YRotation  ||  0,
    i.__ZRotation = t.ZRotation  ||  0,
    i.__XScale = t.XScale  ||  1,
    i.__YScale = t.YScale  ||  1,
    i.__ZScale = t.ZScale  ||  1,
    i.__isScalable = !!t.isScalable,
    i.__flip = t.flip  ||  0,
    i.__XLength = t.XLength  ||  i.XLength,
    i.__YLength = t.YLength  ||  i.YLength,
    i.__ZLength = t.ZLength  ||  i.ZLength;
    const n = (r = t.animations  ||  []) ? r.find((e => "rotation"   == =  e.type)) : null;
    var r;
    if (n) {

        const e = n;
        i.__isOpened = !0,
        i.__angle = e.angle,
        i.__anchor = e.anchor,
        i.__anchorAxis = e.axis
    } else i.__isOpened = !1,
i.__angle = 0,
i.__anchor = [0,
    0,
    0],
i.__anchorAxis = [0,
    0,
    1]
}
}
t.ContentBase_IO = a;
class s extends n.Entity {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.__x = 0,
        this.__y = 0,
        this.__z = 0,
        this.__XLength = 1,
        this.__YLength = 1,
        this.__ZLength = 1,
        this.__isScalable = !1,
        this.__XScale = 1,
        this.__YScale = 1,
        this.__ZScale = 1,
        this.__XRotation = 0,
        this.__YRotation = 0,
        this.__ZRotation = 0,
        this.__flip = 0,
        this.__isOpened = !1,
        this.__angle = 0,
        this.__anchor = [0,
            0,
            0],
        this.__anchorAxis = [0,
            0,
            1],
        this.__translation = [0,
            0,
            0]
    }
getHost() {

}
get XSize() {

    return this.XLength * this.XScale
}
get YSize() {

    return this.YLength * this.YScale
}
get ZSize() {

    return this.ZLength * this.ZScale
}
getIO() {

    return a.instance()
}
}
i([(0, r.EntityField)()], s.prototype, "x", void 0),
i([(0, r.EntityField)()], s.prototype, "y", void 0),
i([(0, r.EntityField)()], s.prototype, "z", void 0),
i([(0, r.EntityField)()], s.prototype, "XLength", void 0),
i([(0, r.EntityField)()], s.prototype, "YLength", void 0),
i([(0, r.EntityField)()], s.prototype, "ZLength", void 0),
i([(0, r.EntityField)()], s.prototype, "isScalable", void 0),
i([(0, r.EntityField)()], s.prototype, "XScale", void 0),
i([(0, r.EntityField)()], s.prototype, "YScale", void 0),
i([(0, r.EntityField)()], s.prototype, "ZScale", void 0),
i([(0, r.EntityField)()], s.prototype, "XRotation", void 0),
i([(0, r.EntityField)()], s.prototype, "YRotation", void 0),
i([(0, r.EntityField)()], s.prototype, "ZRotation", void 0),
i([(0, r.EntityField)()], s.prototype, "flip", void 0),
i([(0, r.EntityField)()], s.prototype, "isOpened", void 0),
i([(0, r.EntityField)()], s.prototype, "angle", void 0),
i([(0, r.EntityField)()], s.prototype, "anchor", void 0),
i([(0, r.EntityField)()], s.prototype, "anchorAxis", void 0),
i([(0, r.EntityField)()], s.prototype, "translation", void 0),
t.ContentBase = s
}
