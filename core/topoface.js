/**
 * Module: TopoFace
 * Original ID: 74386
 * Exports: HoleTopoFace, WallTopoFace, SlabTopoFace, RoomTopoFace, TopoFace
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HoleTopoFace = t.WallTopoFace = t.SlabTopoFace = t.RoomTopoFace = t.TopoFace = void 0;
const i = o(93932),
n = o(41861);
class r {

    constructor(e, t) {

        this.brepFace = e,
        this.topoName = t
    }
get id() {

    return this.topoName.id
}
get path() {

    const {

        outerPath: e,
        innerPaths: t
    } = i.TgUtil.getFaceBaseInfo(this.brepFace);
return {

    outer: e,
    holes: t
}
}
clone() {

    return new r(this.brepFace.clone(), this.topoName.clone())
}
}
t.TopoFace = r;
class a extends r {

    constructor(e, t, o) {

        super(e, t),
        this.linkWallIds = [],
        this.linkWallIds = o
    }
get topoKey() {

    const {

        sourceId: e,
        type: t,
        index: o
    } = this.topoName;
return `${
    e
}_${
t
}_${
o
}`
}
clone() {

    return new a(this.brepFace.clone(), this.topoName.clone(), this.linkWallIds.slice())
}
}
t.RoomTopoFace = a,
t.SlabTopoFace = class extends r {

    constructor(e, t, o) {

        super(e, t),
        this.linkWallIds = [],
        this.linkWallIds = o
    }
get topoKey() {

    const {

        sourceId: e,
        type: t,
        index: o
    } = this.topoName;
return `${
    e
}_${
t
}_${
o
}`
}
},
t.WallTopoFace = class extends r {

    constructor(e, t, o) {

        super(e, t),
        this.isAux = !1,
        this.linkWallIds = [],
        this.linkWallIds = o
    }
get groupIndex() {

    return void 0   == =  this._groupIndex  &&  n.Logger.console.error("groupIndex error!"),
    void 0  ! ==   this._groupIndex ? this._groupIndex : 0
}
set groupIndex(e) {

    this._groupIndex = e
}
get topoKey() {

    const {

        sourceId: e,
        type: t,
        sourceIndex: o
    } = this.topoName;
let i = `${
    e
}_${
t
}_${
this.groupIndex
}_${
o
}_${
this.isAux
}`;
return this.isAux  &&  this.coEdge  &&  (void 0   == =  this.coEdge.topoName.isSameDirection  &&  n.Logger.console.error("coEdge topoName error, must fix!!!!"), i = `${
    i
}_${
this.coEdge.topoName.isSameDirection
}`),
i
}
};
class s extends r {

    constructor(e, t, o, i) {

        super(e, t),
        this.isBottom = o,
        this.mustExist = i
    }
isStrange() {

    return this.topoName.sourceIndex  >=  1e5
}
get holeId() {

    return this.topoName.sourceId.split("_")[0]
}
}
t.HoleTopoFace = s,
s.StrangeSourceIndex = 1e5
}
