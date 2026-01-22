/**
 * Module: W
 * Original ID: 50856
 * Exports: W
 */

(e, t, o) => {

    "use strict";
    t.W = void 0;
    const i = o(24567),
    n = o(67997);
    class r {

        static getEntityClassByType(e) {

            switch (e) {

                case n.PModelTypes.eExtrude:
                return r.PExtruding;
                case n.PModelTypes.eMolding:
                return r.PMolding;
                case n.PModelTypes.eContent:
                return r.PContent;
                case n.PModelTypes.eBox:
                return r.PBox;
                case n.PModelTypes.ePSegmentLoft:
                return r.PSegmentLoft;
                case n.PModelTypes.ePAssembly:
                return r.PAssembly;
                case n.PModelTypes.ePSlidingDoor:
                return r.PSlidingDoor;
                case n.PModelTypes.ePSlidingDoorLeaf:
                return r.PSlidingDoorLeaf;
                default:
                return null
            }
    }
static registerClass(e, t) {

    i.Entity.registerClass(e, t)
}
static getClass(e) {

    return i.Entity.getClass(e)
}
static get PExtruding() {

    return r.getClass(HSConstants.ModelClass.NgPExtruding)
}
static get PMolding() {

    return r.getClass(HSConstants.ModelClass.NgPMolding)
}
static get PContent() {

    return r.getClass(HSConstants.ModelClass.NgPContent)
}
static get PBox() {

    return r.getClass(HSConstants.ModelClass.NgPBox)
}
static get PSegmentLoft() {

    return r.getClass(HSConstants.ModelClass.NgPSegmentLoft)
}
static get PAssembly() {

    return r.getClass(HSConstants.ModelClass.NgPAssembly)
}
static get PSlidingDoor() {

    return r.getClass(HSConstants.ModelClass.NgPSlidingDoor)
}
static get PSlidingDoorLeaf() {

    return r.getClass(HSConstants.ModelClass.NgPSlidingDoorLeaf)
}
}
t.W = r
}
