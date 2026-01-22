/**
 * Module: BeamRecordFace
 * Original ID: 68123
 * Exports: BeamRecordFace, SlabRecordFace, HoleRecordFace, StructureRecordFace, RecordFace
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BeamRecordFace = t.SlabRecordFace = t.HoleRecordFace = t.StructureRecordFace = t.getRecordFaceFinalKey = t.RecordFace = t.loadRecordFace = void 0;
const i = o(86866),
n = o(94828);
var r;
! function (e) {

    e[e.Structure = 0] = "Structure",
    e[e.Hole = 1] = "Hole",
    e[e.Slab = 2] = "Slab",
    e[e.Beam = 3] = "Beam"
}(r  ||  (r = {
})),
t.loadRecordFace = function (e) {

    switch (e.rT) {

        case r.Beam:
        return h.load(e);
        case r.Hole:
        return c.load(e);
        case r.Slab:
        return d.load(e);
        case r.Structure:
        default:
        return l.load(e)
    }
};
class a {

    constructor(e) {

        this.masterId = e.masterId,
        this.originKey = e.originKey  ||  "",
        this._extraKey = e.extraKey,
        this.isAux = e.isAux
    }
get order() {

    return 0
}
isStructure() {

    return this.getRecordType()   == =  r.Structure
}
isHole() {

    return this.getRecordType()   == =  r.Hole
}
isBeam() {

    return this.getRecordType()   == =  r.Beam
}
isSlab() {

    return this.getRecordType()   == =  r.Slab
}
copyFrom(e) {

    this.masterId = e.masterId,
    this.originKey = e.originKey,
    this.isAux = e.isAux,
    this._extraKey = e._extraKey
}
set extraKey(e) {

    this._extraKey = e
}
get finalKey() {

    return s(this.originKey, this._extraKey)
}
dump() {

    const e = {

        mId: this.masterId,
        rT: this.getRecordType()
    };
return this.originKey  &&  (e.oK = this.originKey),
this._extraKey  &&  (e.eK = this._extraKey),
this.isAux  &&  (e.isA = this.isAux),
e
}
}

function s(e, t) {

    return t ? `${
        e
    }$${
    t
}` : e
}
t.RecordFace = a,
t.getRecordFaceFinalKey = s;
class l extends a {

    constructor() {

        super(...arguments),
        this.linkStructureInfos = []
    }
getRecordType() {

    return r.Structure
}
get order() {

    const e = parseInt(this._extraKey  ||  "");
    return isNaN(e) ? 0 : e
}
clone() {

    const e = new l({

        masterId: this.masterId
    });
return e.copyFrom(this),
e.linkStructureInfos = this.linkStructureInfos.map((e => ({

    id: e.id,
    type: e.type
}))),
e
}
dump() {

    const e = super.dump();
    return this.linkStructureInfos.length  &&  (e.sInfos = this.linkStructureInfos),
    e
}
static load(e) {

    const t = new l({

        masterId: e.mId,
        originKey: e.oK,
        extraKey: e.eK,
        isAux: e.isA
    });
return e.sInfos  &&  (t.linkStructureInfos = e.sInfos),
t
}
}
t.StructureRecordFace = l;
class c extends a {

    constructor() {

        super(...arguments),
        this.type = i.OpeningFaceType.side,
        this.observeCoEdgeTopoNameIds = []
    }
getRecordType() {

    return r.Hole
}
dump() {

    const e = super.dump();
    return this.isBottom  &&  (e.isB = this.isBottom),
    this.observeCoEdgeTopoNameIds.length  &&  (e.oCTopoIds = this.observeCoEdgeTopoNameIds),
    e.type = this.type,
    e
}
static load(e) {

    const t = new c({

        masterId: e.mId,
        originKey: e.oK,
        extraKey: e.eK,
        isAux: e.isA
    });
return t.isBottom = e.isB,
t.type = e.type,
e.oCTopoIds  &&  (t.observeCoEdgeTopoNameIds = e.oCTopoIds),
t
}
}
t.HoleRecordFace = c;
class d extends a {

    constructor() {

        super(...arguments),
        this.type = n.SlabFaceType.side
    }
getRecordType() {

    return r.Slab
}
clone() {

    const e = new d({

        masterId: this.masterId
    });
return e.copyFrom(this),
e.type = this.type,
e
}
dump() {

    const e = super.dump();
    return e.type = this.type,
    e
}
static load(e) {

    const t = new d({

        masterId: e.mId,
        originKey: e.oK,
        extraKey: e.eK,
        isAux: e.isA
    });
return t.type = e.type,
t
}
}
t.SlabRecordFace = d;
class h extends a {

    getRecordType() {

        return r.Beam
    }
get order() {

    const e = parseInt(this._extraKey  ||  "");
    return isNaN(e) ? 0 : e
}
static load(e) {

    return new h({

        masterId: e.mId,
        originKey: e.oK,
        extraKey: e.eK,
        isAux: e.isA
    })
}
clone() {

    const e = new h({

        masterId: this.masterId
    });
return e.copyFrom(this),
e
}
}
t.BeamRecordFace = h
}
