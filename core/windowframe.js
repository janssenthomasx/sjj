/**
 * Module: WindowFrame
 * Original ID: 2810
 * Exports: WindowFrame_IO, WindowFrame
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
t.WindowFrame_IO = t.WindowFrame = void 0;
const n = o(48961),
r = o(24567),
a = o(97842);
class s extends n.ParametricModel_IO {

}
t.WindowFrame_IO = s;
class l extends n.ParametricModel {

    constructor(e = "", t) {

        super(e, t),
        this.parameters.from = new THREE.Vector3(0, 0, 0),
        this.parameters.to = new THREE.Vector3(0, 0, 0),
        this.parameters.elevation = 0,
        this.parameters.height = 0
    }
initByParameters(e) {

    super.initByParameters(e),
    e.window  &&  e.window.materialData  &&  (this.parameters.window.materialData.seamWidth = 0)
}
getIO() {

    return s.instance()
}
}
i([(0, a.EntityField)()], l.prototype, "parameters", void 0),
t.WindowFrame = l,
r.Entity.registerClass(HSConstants.ModelClass.NgParametricWindow, l)
}
