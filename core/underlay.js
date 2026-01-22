/**
 * Module: Underlay
 * Original ID: 43584
 * Exports: Underlay_IO, Underlay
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
t.Underlay_IO = t.Underlay = void 0;
const n = o(24567),
r = o(97842);
class a extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.x = e.x,
    r.y = e.y,
    r.width = e.width,
    r.height = e.height,
    r.url = e.url  ||  "",
    r.show = e.show,
    r.showSnapPoint = e.showSnapPoint,
    e.cadPoints  &&  e.cadPoints.length > 0  &&  (r.cadPoints = HSCore.Util.Point.savePoints2(e.cadPoints)),
    e.parallelLines  &&  e.parallelLines.length > 0  &&  (r.parallelLines = e.parallelLines),
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    i.__x = t.x,
    i.__y = t.y,
    i.__width = t.width,
    i.__height = t.height,
    i.__url = t.url  ||  "",
    i.__show = void 0   == =  t.show  ||  t.show,
    i.__showSnapPoint = void 0  ! ==   t.showSnapPoint  &&  t.showSnapPoint,
    i.__cadPoints = HSCore.Util.Point.loadPoints2(t.cadPoints)  ||  [],
    i.__parallelLines = t.parallelLines  ||  []
}
}
t.Underlay_IO = a;
class s extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.__x = 0,
        this.__y = 0,
        this.__width = 0,
        this.__height = 0,
        this.__url = "",
        this.__show = !1,
        this.__showSnapPoint = !1,
        this.__cadPoints = [],
        this.__parallelLines = []
    }
static create(e) {

    const t = HSCore.Util.IDGenerator.generate("", HSCore.Util.IDGeneratorType.Entity),
    o = new s(t);
    return e  &&  o.set(e),
    o
}
isRoot() {

    return !0
}
reset() {

    this.x = 0,
    this.y = 0,
    this.width = 0,
    this.height = 0,
    this.url = "",
    this.show = !1,
    this.showSnapPoint = !1,
    this.cadPoints = [],
    this.parallelLines = [],
    this._floorplan.signalUnderlayChanged.dispatch(this)
}
set(e) {

    e ? this.x   == =  e.x  &&  this.y   == =  e.y  &&  this.width   == =  e.width  &&  this.height   == =  e.height  &&  this.url   == =  e.url  ||  (this.x = e.x, this.y = e.y, this.width = e.width, this.height = e.height, this.url = e.url, this.show = e.show, this.showSnapPoint = e.showSnapPoint, this.cadPoints = (e.cadPoints  ||  []).filter((e => !!e)), this.parallelLines = e.parallelLines  ||  [], this._floorplan.signalUnderlayChanged.dispatch(this)) : this.reset()
}
getData() {

    return {

        x: this.x,
        y: this.y,
        width: this.width,
        height: this.height,
        url: this.url,
        show: this.show,
        showSnapPoint: this.showSnapPoint,
        cadPoints: this.cadPoints,
        parallelLines: this.parallelLines
    }
}
getIO() {

    return a.instance()
}
verify() {

    return !0
}
showBackground(e) {

    this.show  ! ==   e  &&  (this.show = e, this._floorplan.signalUnderlayChanged.dispatch(this))
}
}
i([(0, r.EntityField)()], s.prototype, "x", void 0),
i([(0, r.EntityField)()], s.prototype, "y", void 0),
i([(0, r.EntityField)()], s.prototype, "width", void 0),
i([(0, r.EntityField)()], s.prototype, "height", void 0),
i([(0, r.EntityField)()], s.prototype, "url", void 0),
i([(0, r.EntityField)()], s.prototype, "show", void 0),
i([(0, r.EntityField)()], s.prototype, "showSnapPoint", void 0),
i([(0, r.EntityField)()], s.prototype, "cadPoints", void 0),
i([(0, r.EntityField)()], s.prototype, "parallelLines", void 0),
t.Underlay = s,
n.Entity.registerClass(HSConstants.ModelClass.NgUnderlay, s)
}
