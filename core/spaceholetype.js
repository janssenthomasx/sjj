/**
 * Module: SpaceHoleType
 * Original ID: 12573
 * Exports: SpaceHole, SpaceHoleType
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SpaceHole = t.SpaceHoleType = void 0;
const i = o(24567);
var n;
(n = t.SpaceHoleType  ||  (t.SpaceHoleType = {
}))[n.Hinge = 1] = "Hinge",
n[n.ThreeInOne = 2] = "ThreeInOne",
n[n.Groove = 3] = "Groove",
n[n.Shank = 4] = "Shank";
class r extends i.Entity {

    constructor() {

        super(...arguments),
        this._spaceHoles = []
    }
set spaceHoles(e) {

    this._spaceHoles = e,
    this.dirtyGeometry()
}
get spaceHoles() {

    return this._spaceHoles
}
clearSpaceHoles() {

    this._spaceHoles.length = 0,
    this.dirtyGeometry()
}
needDump() {

    return !1
}
canTransact() {

    return !1
}
}
t.SpaceHole = r,
i.Entity.registerClass(HSConstants.ModelClass.SpaceHole, r)
}
