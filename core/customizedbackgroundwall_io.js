/**
 * Module: CustomizedBackgroundWall_IO
 * Original ID: 86442
 * Exports: CustomizedBackgroundWall_IO, CustomizedBackgroundWall
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedBackgroundWall_IO = t.CustomizedBackgroundWall = void 0;
const i = o(10653),
n = o(24567);
class r extends i.CustomizedFeatureModel_IO {

    load(e, t, o = {
    }) {

    if (super.load(e, t, o), HSCore.Util.Version.isEarlierThan(o.version, "0.28")) {

        const t = e.sketch,
        o = t.bound.getSize().height,
        i = (new THREE.Matrix3).translate(0, o);
        t.transform(i);
        let n = (new THREE.Matrix4).getInverse(t.convert3dMatrix);
        n.premultiply((new THREE.Matrix4).makeTranslation(0, o, 0)),
        n = (new THREE.Matrix4).getInverse(n),
        t.convert3dMatrix = n
    }
}
}
t.CustomizedBackgroundWall_IO = r;
class a extends i.CustomizedFeatureModel {

    constructor(e = "", t = void 0) {

        super(e, t)
    }
getIO() {

    return r.instance()
}
_getZOffsetScale() {

    return .5
}
}
t.CustomizedBackgroundWall = a,
n.Entity.registerClass(HSConstants.ModelClass.CustomizedBackgroundWall, a)
}
