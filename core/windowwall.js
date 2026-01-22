/**
 * Module: WindowWall
 * Original ID: 26643
 * Exports: WindowWall_IO, WindowWall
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
t.WindowWall_IO = t.WindowWall = void 0;
const n = o(82060),
r = o(24567),
a = o(97842),
s = o(47195);
class l extends n.ExtrudedBody_IO {

    load(e, t, o) {

        super.load(e, t, o);
        const i = e.parameters;
        if (i  &&  i.innerMaterialData) e.setMaterial("sideface0", i.innerMaterialData);
        else {

            const t = HSCore.Material.Manager.instance();
            e.setMaterial("sideface0", t.getDefaultMaterialData("DEFAULT_WALL_WHITE_PAINT").clone())
        }
}
}
t.WindowWall_IO = l;
class c extends n.ExtrudedBody {

    constructor(e = "", t) {

        super(e, t),
        this.parameters.innerFrom = new THREE.Vector3(0, 0, 0),
        this.parameters.innerTo = new THREE.Vector3(0, 0, 0),
        this.parameters.outerFrom = new THREE.Vector3(0, 0, 0),
        this.parameters.outerTo = new THREE.Vector3(0, 0, 0),
        this.parameters.elevation = 0,
        this.parameters.height = 0
    }
initByParameters(e) {

    e.direction = new THREE.Vector3(0, 0, 1),
    super.initByParameters(e),
    this.parameters.materialData = s.MaterialData.create(HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL),
    this.addSnappingFaceKey("sideface0")
}
onParametersChanged() {

    super.onParametersChanged();
    const e = this.parameters;
    if (e.innerMaterialData) this.setMaterial("sideface0", e.innerMaterialData);
    else {

        const e = HSCore.Material.Manager.instance();
        this.setMaterial("sideface0", e.getDefaultMaterialData("DEFAULT_WALL_WHITE_PAINT").clone())
    }
e.innerFrom  &&  e.innerTo  &&  e.outerTo  &&  e.outerFrom  &&  (this.parameters.points = [e.innerFrom, e.innerTo, e.outerTo, e.outerFrom])
}
getIO() {

    return l.instance()
}
}
i([(0, a.EntityField)()], c.prototype, "parameters", void 0),
t.WindowWall = c,
r.Entity.registerClass(HSConstants.ModelClass.NgParametricWall, c)
}
