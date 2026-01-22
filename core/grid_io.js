/**
 * Module: Grid_IO
 * Original ID: 29884
 * Exports: Grid, Grid_IO
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Grid = t.Grid_IO = void 0;
const n = o(24567),
r = o(97842),
a = o(55995);
class s extends n.Entity_IO {

    static instance() {

        return s._Grid_IO_instance  ||  (s._Grid_IO_instance = new s),
        s._Grid_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

let n = super.dump(e, void 0, o, i);
const r = n[0],
a = Object.values(e.freePatterns);
return a  &&  a.length > 0  &&  (r.freePatterns = a.map((e => e.id)), a.forEach((e => {

    n = n.concat(e.dump(t, o, i))
}))),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
t.freePatterns  &&  t.freePatterns.forEach((t => {

    e.freePatterns[t] = n.Entity.loadFromDumpById(t, o)
})),
e._freePatternBlocks = Object.values(e.children).filter((e => e instanceof HSCore.Model.FreePatternBlock))
}
}
t.Grid_IO = s;
class l extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this._freePatterns = {
        },
    this._freePatternBlocks = [],
    this.signalFreePatternBlockAdded = new a.Signal(this),
    this.signalFreePatternBlockRemoved = new a.Signal(this),
    this.freePatternBlocks = []
}
_setFreePatternBlocks(e) {

    this.replaceChildren(this._freePatternBlocks, e),
    this._freePatternBlocks = e.slice()
}
get freePatterns() {

    return this._freePatterns = {
    },
this.freePatternBlocks.forEach((e => {

    this._freePatterns[e.pattern.id] = e.pattern
})),
this._freePatterns
}
addFreePatternBlock(e) {

    this.freePatternBlocks = this.freePatternBlocks.concat([e])
}
removeFreePatternBlock(e) {

    const t = this.freePatternBlocks.findIndex((t => t.id   == =  e.id));
    if (-1  ! ==   t) {

        const e = this.freePatternBlocks.slice();
        e.splice(t, 1),
        this.freePatternBlocks = e
    }
}
get gussetBlocks() {

    return this._freePatternBlocks.filter((e => e instanceof HSCore.Model.GussetBlock))
}
hasGussetBlocks() {

    return -1  ! ==   this._freePatternBlocks.findIndex((e => e instanceof HSCore.Model.GussetBlock))
}
getIO() {

    return s.instance()
}
isValid() {

    return !0
}
checkClonedResult(e) {

}
}
i([(0, r.EntityField)({

        get() {

            return this._freePatternBlocks.slice()
        },
    partialSet(e) {

        this._setFreePatternBlocks(e)
    }
})], l.prototype, "freePatternBlocks", void 0),
t.Grid = l
}
