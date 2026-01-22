/**
 * Module: a
 * Original ID: 28
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r = n(14)
,
i = n(4);
const a = {

    get isDragging() {

        var e = !1;
        return a._dragElements.forEach(t=>{

            "dragging"   == =  t.dragStatus  &&  (e = !0)
        }
),
e
},
justDragged: !1,
get node() {

    var e;
    return a._dragElements.forEach(t=>{

        e = t.node
    }
),
e
},
_dragElements: new Map,
_drag(e) {

    const t = [];
    a._dragElements.forEach((n, r)=>{

        const a = n["node"]
        , a = a.getStage();
        a.setPointersPositions(e),
        void 0   == =  n.pointerId  &&  (n.pointerId = i.Util._getFirstPointerId(e));
        var s = a._changedPointerPositions.find(e=>e.id   == =  n.pointerId);
        if (s) {

            if ("dragging"  ! ==   n.dragStatus) {

                var l = a.dragDistance();
                if (Math.max(Math.abs(s.x - n.startPointerPos.x), Math.abs(s.y - n.startPointerPos.y)) < l)
                return;
                if (a.startDrag({

                    evt: e
                }),
            !a.isDragging())
            return
        }
    a._setDragPosition(e, n),
    t.push(a)
}
}
),
t.forEach(t=>{

    t.fire("dragmove", {

        type: "dragmove",
        target: t,
        evt: e
    }, !0)
}
)
},
_endDragBefore(e) {

    a._dragElements.forEach(t=>{

        const n = t["node"]
        , i = n.getStage();
        if (e  &&  i.setPointersPositions(e),
        i._changedPointerPositions.find(e=>e.id   == =  t.pointerId)) {

            "dragging"  ! ==   t.dragStatus  &&  "stopped"  ! ==   t.dragStatus  ||  (a.justDragged = !0,
            r.a._mouseListenClick = !1,
            r.a._touchListenClick = !1,
            r.a._pointerListenClick = !1,
            t.dragStatus = "stopped");
            const e = t.node.getLayer()  ||  t.node instanceof r.a.Stage  &&  t.node;
            e  &&  e.batchDraw()
        }
}
)
},
_endDragAfter(e) {

    a._dragElements.forEach((t, n)=>{

        "stopped"   == =  t.dragStatus  &&  t.node.fire("dragend", {

            type: "dragend",
            target: t.node,
            evt: e
        }, !0),
    "dragging"  ! ==   t.dragStatus  &&  a._dragElements.delete(n)
}
)
}
};
r.a.isBrowser  &&  (window.addEventListener("mouseup", a._endDragBefore, !0),
window.addEventListener("touchend", a._endDragBefore, !0),
window.addEventListener("mousemove", a._drag),
window.addEventListener("touchmove", a._drag),
window.addEventListener("mouseup", a._endDragAfter, !1),
window.addEventListener("touchend", a._endDragAfter, !1))
}
