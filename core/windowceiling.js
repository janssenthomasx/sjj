/**
 * Module: WindowCeiling
 * Original ID: 2264
 * Exports: WindowCeiling_IO, WindowCeiling
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WindowCeiling_IO = t.WindowCeiling = void 0;
const i = o(82060),
n = o(24567),
r = o(96736);
class a extends i.ExtrudedBody_IO {

    load(e, t, o) {

        super.load(e, t, o),
        e.onParametersChanged()
    }
}
t.WindowCeiling_IO = a;
class s extends i.ExtrudedBody {

    constructor(e = "", t) {

        super(e, t)
    }
initByParameters(e) {

    e.direction = new THREE.Vector3(0, 0, -1),
    super.initByParameters(e),
    this.addSnappingFaceKey("extrudedface"),
    this.parameters.materialData = r.MaterialData.create(HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL)
}
getIO() {

    return a.instance()
}
onParametersChanged() {

    super.onParametersChanged();
    const e = this.parameters;
    if (e  &&  e.innerMaterialData) this.setMaterial("extrudedface", e.innerMaterialData);
    else {

        const e = HSCore.Material.Manager.instance();
        this.setMaterial("extrudedface", e.getDefaultMaterialData("DEFAULT_WALL_WHITE_PAINT").clone())
    }
}
}
t.WindowCeiling = s,
n.Entity.registerClass(HSConstants.ModelClass.NgParametricWindowCeiling, s)
}
