/**
 * Module: CoEdge
 * Original ID: 30948
 * Exports: CoEdge
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CoEdge = t.getCoEdgeId = void 0;
const i = o(41861);

function n(e, t = "_") {

    return e instanceof r ? `${
        e.edgeId
    }${
    t
}${
e.isRev
}` : e ? `${
e.id
}${
t
}${
e.isRev
}` : (i.Logger.console.log("failed to get coEdge"), "")
}
t.getCoEdgeId = n;
class r {

    constructor(e) {

        this.edgeId = e.edgeId,
        this.isRev = e.isRev,
        this.topoName = e.topoName,
        this.curve = e.curve
    }
clone() {

    return new r({

        edgeId: this.edgeId,
        isRev: this.isRev,
        topoName: this.topoName.clone(),
        curve: this.curve.clone()
    })
}
get id() {

    return n(this)
}
}
t.CoEdge = r
}
