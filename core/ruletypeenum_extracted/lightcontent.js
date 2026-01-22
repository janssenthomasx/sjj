/**
 * Module: LightContent
 * Original ID: 3442
 * Exports: LightContentGroup, LightContent
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LightContentGroup = t.LightContent = void 0;
var o = HSCore.Logger;
class i {

    constructor(e, t) {

        this._contentType = t  ||  e.contentType,
        this._content = e,
        this._position = void 0,
        this._rotation = void 0,
        this._size = void 0,
        this._outline = void 0,
        e.metadata  &&  e.metadata.categories  &&  Array.isArray(e.metadata.categories)  &&  0  ! ==   e.metadata.categories.length  &&  (this._categories = e.metadata.categories.slice()),
        this._calculateOutline()
    }
contentType() {

    return this._contentType
}
getContents() {

    return [this._content]
}
getCategories() {

    return this._categories
}
getHost() {

    return this._content.getHost()
}
get frontForwardVec() {

    const e = new THREE.Vector2(0, -1),
    t = new THREE.Vector2(0, 0);
    return e.rotateAround(t, THREE.Math.degToRad(-this._rotation)).normalize()
}
get leftForwardVec() {

    const e = new THREE.Vector2(0, 0);
    return this.frontForwardVec.rotateAround(e, THREE.Math.degToRad(-90)).normalize()
}
get rightForwardVec() {

    const e = new THREE.Vector2(0, 0);
    return this.frontForwardVec.rotateAround(e, THREE.Math.degToRad(90)).normalize()
}
get backForwardVec() {

    const e = new THREE.Vector2(0, 0);
    return this.frontForwardVec.rotateAround(e, THREE.Math.degToRad(180)).normalize()
}
accept(e, t, i) {

    const n = e.length;
    let r;
    try {

        for (let o = 0; o < n  &&  !r; o++) r = e[o].visit(this, t, i)
    } catch (e) {

    o.console.log(e)
}
return r ? {

    content: this,
    lights: r
} : null
}
getPosition() {

    return this._position
}
getOutline() {

    return this._outline
}
getRotation() {

    return this._rotation
}
getSize() {

    return this._size
}
_calculateOutline() {

    const e = this._content;
    this._position = {

        x: e.x,
        y: e.y,
        z: e.z
    };
const t = {

    x: e.XSize,
    y: e.YSize,
    z: e.ZSize
};
this._rotation = e.rotation  ||  0,
this._size = t,
this._outline = HSCore.Util.Math.computeOutline(this._position, t.x, t.y, this._rotation)
}
}
t.LightContent = i,
t.LightContentGroup = class extends i {

    constructor(e, t, o) {

        super(e, o),
        this._children = t  ||  [],
        this._calculateOutlineForVirtualGroup()
    }
getContents() {

    return this._children.reduce(((e, t) => (e.push(...t.getContents()), e)), [this._content])
}
getChildren() {

    return this._children
}
_calculateOutlineForVirtualGroup() {

    if (this._content  &&  this._content instanceof HSCore.Model.Group) return;
    if (!this._children  ||  0   == =  this._children.length) return;
    const e = this._content,
    t = this._children.map((e => e.getOutline()));
    this._rotation = e.rotation  ||  0;
    const o = new THREE.Vector2(e.x, e.y),
    i = Math.abs(this._rotation % 180) > 2 ? THREE.Math.degToRad(this._rotation) : void 0,
    n = t.flat().map((e => {

        const t = new THREE.Vector2(e.x, e.y);
        return i  &&  t.rotateAround({

            x: o.x,
            y: o.y
        }, i), t
})),
r = new THREE.Box2;
r.setFromPoints(n);
const a = r.getSize();
this._size = a,
this._position = {

    x: o.x,
    y: o.y,
    z: e.z
},
this._outline = HSCore.Util.Math.computeOutline(o, a.x, a.y, this._rotation)
}
}
}
