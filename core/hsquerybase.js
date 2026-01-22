/**
 * Module: HSQueryBase
 * Original ID: 50159
 * Exports: HSIterableQuery, HSArrayQuery, HSQueryBase
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HSIterableQuery = t.HSArrayQuery = t.HSQueryBase = void 0;
class o {

    constructor() {

        this.finish = !1,
        this.innerBuffer = []
    }
includes(e) {

    return this.some((t => t   == =  e))
}
convert(e, t) {

    return this.finish  ||  this.traverseTheRest(void 0, !0),
    this.innerBuffer.reduce(e, t)
}
filter(e) {

    const t = this.innerBuffer.filter(e);
    return this.finish  ||  this.traverseTheRest((o => {

        e(o)  &&  t.push(o)
    }), !0),
t
}
find(e) {

    let t = this.innerBuffer.find(e);
    return t  ||  this.finish  ||  this.traverseTheRest((o => !!e(o)  &&  (t = o, !0)), !1),
    t
}
isEmpty() {

    let e = !1;
    return this.finish  ||  this.traverseTheRest((t => (e = !0, !0)), !1),
    e
}
toArray() {

    return this.finish  ||  this.traverseTheRest(void 0, !0),
    this.innerBuffer.slice()
}
some(e) {

    let t = this.innerBuffer.some(e);
    return t  ||  this.finish  ||  this.traverseTheRest((o => {

        e(o), t = !0
    }), !1),
t
}
forEach(e) {

    this.innerBuffer.forEach(e),
    this.finish  ||  this.traverseTheRest(e, !0)
}
}
t.HSQueryBase = o,
t.HSArrayQuery = class extends o {

    constructor(e) {

        super(),
        this.finish = !0,
        this.innerBuffer = e
    }
traverseTheRest(e, t) {

    return !1
}
},
t.HSIterableQuery = class extends o {

    constructor(e) {

        super(),
        this._iterator = e
    }
traverseTheRest(e, t) {

    if (e) {

        let o = this._iterator.next();
        for (; !o.done;) {

            const i = o.value;
            if (this.innerBuffer.push(i), e(i)) {

                if (t) continue;
                return
            }
        o = this._iterator.next()
    }
} else
for (const e of this._iterator) this.innerBuffer.push(e);
this.finish = !0
}
}
}
