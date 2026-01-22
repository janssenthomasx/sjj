/**
 * Module: GenericNode
 * Original ID: 92589
 * Exports: GenericNode
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GenericNode = void 0;
class o {

    constructor(e) {

        this.childNodes = [],
        this.id = e
    }
clone() {

    const e = new o(this.id);
    return e.childNodes = this.childNodes.map((t => {

        const o = t.clone();
        return o.parentNode = e, o
    })),
e
}
dump() {

    return {

        id: this.id,
        c: this.childNodes.length ? this.childNodes.map((e => e.dump())) : void 0
    }
}
static load(e) {

    const t = new o(e.id);
    return e.c  &&  (t.childNodes = e.c.map((e => {

        const i = o.load(e);
        return i.parentNode = t, i
    }))),
t
}
addChildNode(e) {

    const t = this.childNodes.slice();
    (Array.isArray(e) ? e : [e]).forEach((e => {

        this.childNodes.find((t => t.id   == =  e.id))  ||  (e.parentNode = this, t.push(e))
    })),
this.childNodes = t
}
removeChildNode(e) {

    const t = [];
    (Array.isArray(e) ? e : [e]).forEach((e => {

        const i = e instanceof o ? e : this.getChildNode(e);
        i  &&  (i.parentNode = void 0, t.push(i))
    })),
this.childNodes = this.childNodes.filter((e => !t.includes(e)))
}
getChildNode(e) {

    return this.childNodes.find((t => t.id   == =  e))
}
find(e) {

    return this.findNode(this, e)
}
findNode(e, t) {

    if (t(e)) return e;
    {

        let o;
        const i = e.childNodes;
        return i  &&  i.length  &&  i.find((e => (o = this.findNode(e, t), o))),
        o
    }
}
_getPreOrder(e, t) {

    t.push(e);
    const o = e.childNodes;
    o.length  &&  o.forEach((e => this._getPreOrder(e, t)))
}
getPreOrderNodes() {

    const e = [];
    return this._getPreOrder(this, e),
    e
}
}
t.GenericNode = o
}
