/**
 * Module: WindowSill
 * Original ID: 56599
 * Exports: WindowSillSideType, WindowSill_IO, WindowSill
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
t.WindowSillSideType = t.WindowSill_IO = t.WindowSill = void 0;
const n = o(82060),
r = o(24567),
a = o(97842);
var s;
! function (e) {

    e.INNER = "inner",
    e.OUTER = "outer",
    e.DOUBLE = "double"
}(s  ||  (s = {
})),
t.WindowSillSideType = s;
class l extends n.ExtrudedBody_IO {

}
t.WindowSill_IO = l;
class c extends n.ExtrudedBody {

    constructor(e = "", t) {

        super(e, t)
    }
initByParameters(e) {

    super.initByParameters(e),
    this.parameters.direction = new THREE.Vector3(0, 0, 1),
    e.points  &&  (this.parameters.moldingIndices = [1, 0, e.points.length - 2]),
    void 0   == =  e.moldingIndices  &&  (this.parameters.moldingIndices = []),
    void 0   == =  e.moldingFlip  &&  (this.parameters.moldingFlip = !0),
    this.addSnappingFaceKey("extrudedface"),
    this.parameters.side = e.side  ||  s.INNER
}
get side() {

    return this.parameters.side  ||  s.INNER
}
get innerExtend() {

    return this.parameters.extendValue  ||  0
}
get outerExtend() {

    return this.parameters.secondExtendValue  ||  0
}
getIO() {

    return l.instance()
}
}
i([(0, a.EntityField)()], c.prototype, "parameters", void 0),
t.WindowSill = c,
r.Entity.registerClass(HSConstants.ModelClass.NgParametricWindowSill, c)
}
