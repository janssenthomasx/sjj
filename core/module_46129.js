/**
 * Module: module_46129
 * Original ID: 46129
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        StateUtil: () => i
    }),
o(60537),
o(61227),
o(4968);
class i {

    static pathsToArrayStates(e) {

        const t = [];
        return e.forEach((e => {

            const o = new HSCore.State.ArrayState;
            e.forEach((e => {

                const t = new HSCore.State.PointState;
                ["x", "y", "z"].forEach((o => {

                    const i = new HSCore.State.State;
                    i.init({

                        value: e[o]
                    }), t["__" + o] = i
            })), o.addPoint(t)
    })), t.push(o)
})),
t
}
static collectStates(e, t, o) {

    Object.values(e).forEach((function (e) {

        e instanceof HSCore.State.ArrayState ? (e.children.forEach((e => {

            let i = ["x", "y", "z"];
            e instanceof HSCore.State.Point2DState  &&  (i = ["x", "y"]), e instanceof HSCore.State.Arc2DState  &&  (i = ["x", "y", "centerAngle"]), i.forEach((i => {

                const n = e["__" + i];
                t.call(o, n)
            })), t.call(o, e)
    })), t.call(e)) : e instanceof HSCore.State.PointState ? (["x", "y", "z"].forEach((i => {

    const n = e["__" + i];
    t.call(o, n)
})), t.call(o, state)) : e instanceof HSCore.State.Point2DState ? (["x", "y"].forEach((i => {

const n = e["__" + i];
t.call(o, n)
})), t.call(o, state)) : e instanceof HSCore.State.Arc2DState ? (["x", "y", "centerAngle"].forEach((i => {

const n = e["__" + i];
t.call(o, n)
})), t.call(o, state)) : e instanceof HSCore.State.State  &&  e.__persistable ? t.call(o, e) : Array.isArray(e)  &&  e.length > 0  &&  e.forEach((e => {

e instanceof HSCore.State.ArrayState  &&  (e.children.forEach((e => {

    let i = ["x", "y", "z"];
    e instanceof HSCore.State.Point2DState  &&  (i = ["x", "y"]), e instanceof HSCore.State.Arc2DState  &&  (i = ["x", "y", "centerAngle"]), i.forEach((i => {

        const n = e["__" + i];
        t.call(o, n)
    })), t.call(o, e)
})), t.call(o, e))
}))
})),
e.forEachChild((function (e) {

    i.collectStates.call(o, e, t)
})),
(e.instanceOf(HSConstants.ModelClass.NgPAssembly)  ||  e.instanceOf(HSConstants.ModelClass.NgPattern))  &&  e.forEachState((e => t.call(o, e)))
}
static forEachState(e, t) {

    const o = t  ||  HSCore.Doc.getDocManager().activeDocument;
    o.forEachContent((o => {

        i.collectStates.call(t, o, e)
    })),
o.forEachPattern((o => {

    i.collectStates.call(t, o, e)
}))
}
}
}
