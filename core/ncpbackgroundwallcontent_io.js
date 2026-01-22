/**
 * Module: NCPBackgroundWallContent_IO
 * Original ID: 55391
 * Exports: NCPBackgroundWallContent, NCPBackgroundWallContent_IO
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCPBackgroundWallContent = t.NCPBackgroundWallContent_IO = void 0;
const i = o(24567),
n = o(72517),
r = o(53697);
class a extends r.ParametricModelContent_IO {

}
t.NCPBackgroundWallContent_IO = a;
class s extends r.ParametricModelContent {

    isContentInRoom(e, t = !1) {

        const o = n.NCustomizedFeatureModelUtil.getParentByEntityTypes(this, [HSConstants.ModelClass.NCPBackgroundWallUnit, HSConstants.ModelClass.NCustomizedParametricBackgroundWall]);
        return !!o  &&  o.isContentInRoom(e, t)
    }
getIO() {

    return a.instance()
}
}
t.NCPBackgroundWallContent = s,
i.Entity.registerClass(HSConstants.ModelClass.NCPBackgroundWallContent, s)
}
