/**
 * Module: Rect
 * Original ID: 36369
 * Exports: Size, Coordinate, Rect, Box
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Size = t.Coordinate = t.Rect = t.Box = void 0;
const i = o(59145);
class n {

    constructor(e, t, o, i) {

        this.top = e,
        this.right = t,
        this.bottom = o,
        this.left = i
    }
static boundingBox(e) {

    const t = new n(arguments[0].y, arguments[0].x, arguments[0].y, arguments[0].x);
    for (let e = 1; e < arguments.length; e++) t.expandToIncludeCoordinate(arguments[e]);
    return t
}
getWidth() {

    return this.right - this.left
}
getHeight() {

    return this.bottom - this.top
}
clone() {

    return new n(this.top, this.right, this.bottom, this.left)
}
contains(e) {

    return n.contains(this, e)
}
expand(e, t, o, n) {

    return (0, i.isNumber)(e) ? (this.top  -=  e, this.right  +=  Number(t), this.bottom  +=  Number(o), this.left  -=  Number(n)) : (this.top  -=  e.top, this.right  +=  e.right, this.bottom  +=  e.bottom, this.left  -=  e.left),
    this
}
expandToInclude(e) {

    this.left = Math.min(this.left, e.left),
    this.top = Math.min(this.top, e.top),
    this.right = Math.max(this.right, e.right),
    this.bottom = Math.max(this.bottom, e.bottom)
}
expandToIncludeCoordinate(e) {

    this.top = Math.min(this.top, e.y),
    this.right = Math.max(this.right, e.x),
    this.bottom = Math.max(this.bottom, e.y),
    this.left = Math.min(this.left, e.x)
}
static equals(e, t) {

    return e  ==  t  ||  !(!e  ||  !t)  &&  e.top  ==  t.top  &&  e.right  ==  t.right  &&  e.bottom  ==  t.bottom  &&  e.left  ==  t.left
}
static contains(e, t) {

    return !(!e  ||  !t)  &&  (t instanceof n ? t.left  >=  e.left  &&  t.right  <=  e.right  &&  t.top  >=  e.top  &&  t.bottom  <=  e.bottom : t.x  >=  e.left  &&  t.x  <=  e.right  &&  t.y  >=  e.top  &&  t.y  <=  e.bottom)
}
static relativePositionX(e, t) {

    return t.x < e.left ? t.x - e.left : t.x > e.right ? t.x - e.right : 0
}
static relativePositionY(e, t) {

    return t.y < e.top ? t.y - e.top : t.y > e.bottom ? t.y - e.bottom : 0
}
static distance(e, t) {

    const o = n.relativePositionX(e, t),
    i = n.relativePositionY(e, t);
    return Math.sqrt(o * o + i * i)
}
static intersects(e, t) {

    return e.left  <=  t.right  &&  t.left  <=  e.right  &&  e.top  <=  t.bottom  &&  t.top  <=  e.bottom
}
static intersectsWithPadding(e, t, o) {

    return e.left  <=  t.right + o  &&  t.left  <=  e.right + o  &&  e.top  <=  t.bottom + o  &&  t.top  <=  e.bottom + o
}
ceil() {

    return this.top = Math.ceil(this.top),
    this.right = Math.ceil(this.right),
    this.bottom = Math.ceil(this.bottom),
    this.left = Math.ceil(this.left),
    this
}
floor() {

    return this.top = Math.floor(this.top),
    this.right = Math.floor(this.right),
    this.bottom = Math.floor(this.bottom),
    this.left = Math.floor(this.left),
    this
}
round() {

    return this.top = Math.round(this.top),
    this.right = Math.round(this.right),
    this.bottom = Math.round(this.bottom),
    this.left = Math.round(this.left),
    this
}
translate(e, t) {

    return e instanceof s ? (this.left  +=  e.x, this.right  +=  e.x, this.top  +=  e.y, this.bottom  +=  e.y) : (this.left  +=  e, this.right  +=  e, (0, i.isNumber)(t)  &&  (this.top  +=  t, this.bottom  +=  t)),
    this
}
scale(e, t) {

    const o = (0, i.isNumber)(t) ? t : e;
    return this.left  *=  e,
    this.right  *=  e,
    this.top  *=  o,
    this.bottom  *=  o,
    this
}
}
t.Box = n;
class r {

    constructor(e, t, o, i) {

        this.left = e,
        this.top = t,
        this.width = o,
        this.height = i
    }
clone() {

    return new r(this.left, this.top, this.width, this.height)
}
toBox() {

    const e = this.left + this.width,
    t = this.top + this.height;
    return new n(this.top, e, t, this.left)
}
static createFromPositionAndSize(e, t) {

    return new r(e.x, e.y, t.width, t.height)
}
static createFromBox(e) {

    return new r(e.left, e.top, e.right - e.left, e.bottom - e.top)
}
static equals(e, t) {

    return e  ==  t  ||  !(!e  ||  !t)  &&  e.left  ==  t.left  &&  e.width  ==  t.width  &&  e.top  ==  t.top  &&  e.height  ==  t.height
}
intersection(e) {

    const t = Math.max(this.left, e.left),
    o = Math.min(this.left + this.width, e.left + e.width);
    if (t  <=  o) {

        const i = Math.max(this.top, e.top),
        n = Math.min(this.top + this.height, e.top + e.height);
        if (i  <=  n) return this.left = t,
        this.top = i,
        this.width = o - t,
        this.height = n - i,
        !0
    }
return !1
}
static intersection(e, t) {

    const o = Math.max(e.left, t.left),
    i = Math.min(e.left + e.width, t.left + t.width);
    if (o  <=  i) {

        const n = Math.max(e.top, t.top),
        a = Math.min(e.top + e.height, t.top + t.height);
        if (n  <=  a) return new r(o, n, i - o, a - n)
    }
return null
}
static intersects(e, t) {

    return e.left  <=  t.left + t.width  &&  t.left  <=  e.left + e.width  &&  e.top  <=  t.top + t.height  &&  t.top  <=  e.top + e.height
}
intersects(e) {

    return r.intersects(this, e)
}
static difference(e, t) {

    const o = r.intersection(e, t);
    if (!o  ||  !o.height  ||  !o.width) return [e.clone()];
    const i = [];
    let n = e.top,
    a = e.height;
    const s = e.left + e.width,
    l = e.top + e.height,
    c = t.left + t.width,
    d = t.top + t.height;
    return t.top > e.top  &&  (i.push(new r(e.left, e.top, e.width, t.top - e.top)), n = t.top, a  -=  t.top - e.top),
    d < l  &&  (i.push(new r(e.left, d, e.width, l - d)), a = d - n),
    t.left > e.left  &&  i.push(new r(e.left, n, t.left - e.left, a)),
    c < s  &&  i.push(new r(c, n, s - c, a)),
    i
}
difference(e) {

    return r.difference(this, e)
}
boundingRect(e) {

    const t = Math.max(this.left + this.width, e.left + e.width),
    o = Math.max(this.top + this.height, e.top + e.height);
    this.left = Math.min(this.left, e.left),
    this.top = Math.min(this.top, e.top),
    this.width = t - this.left,
    this.height = o - this.top
}
static boundingRect(e, t) {

    if (!e  ||  !t) return null;
    const o = new r(e.left, e.top, e.width, e.height);
    return o.boundingRect(t),
    o
}
contains(e) {

    return e instanceof s ? e.x  >=  this.left  &&  e.x  <=  this.left + this.width  &&  e.y  >=  this.top  &&  e.y  <=  this.top + this.height : this.left  <=  e.left  &&  this.left + this.width  >=  e.left + e.width  &&  this.top  <=  e.top  &&  this.top + this.height  >=  e.top + e.height
}
squaredDistance(e) {

    const t = e.x < this.left ? this.left - e.x : Math.max(e.x - (this.left + this.width), 0),
    o = e.y < this.top ? this.top - e.y : Math.max(e.y - (this.top + this.height), 0);
    return t * t + o * o
}
distance(e) {

    return Math.sqrt(this.squaredDistance(e))
}
getSize() {

    return new a(this.width, this.height)
}
getTopLeft() {

    return new s(this.left, this.top)
}
getCenter() {

    return new s(this.left + this.width / 2, this.top + this.height / 2)
}
getBottomRight() {

    return new s(this.left + this.width, this.top + this.height)
}
ceil() {

    return this.left = Math.ceil(this.left),
    this.top = Math.ceil(this.top),
    this.width = Math.ceil(this.width),
    this.height = Math.ceil(this.height),
    this
}
floor() {

    return this.left = Math.floor(this.left),
    this.top = Math.floor(this.top),
    this.width = Math.floor(this.width),
    this.height = Math.floor(this.height),
    this
}
round() {

    return this.left = Math.round(this.left),
    this.top = Math.round(this.top),
    this.width = Math.round(this.width),
    this.height = Math.round(this.height),
    this
}
translate(e, t) {

    return e instanceof s ? (this.left  +=  e.x, this.top  +=  e.y) : (this.left  +=  e, (0, i.isNumber)(t)  &&  (this.top  +=  t)),
    this
}
scale(e, t) {

    const o = (0, i.isNumber)(t) ? t : e;
    return this.left  *=  e,
    this.width  *=  e,
    this.top  *=  o,
    this.height  *=  o,
    this
}
}
t.Rect = r;
class a {

    constructor(e, t) {

        this.width = e,
        this.height = t
    }
static equals(e, t) {

    return e  ==  t  ||  !(!e  ||  !t)  &&  e.width  ==  t.width  &&  e.height  ==  t.height
}
clone() {

    return new a(this.width, this.height)
}
getLongest() {

    return Math.max(this.width, this.height)
}
getShortest() {

    return Math.min(this.width, this.height)
}
area() {

    return this.width * this.height
}
perimeter() {

    return 2 * (this.width + this.height)
}
aspectRatio() {

    return this.width / this.height
}
isEmpty() {

    return !this.area()
}
ceil() {

    return this.width = Math.ceil(this.width),
    this.height = Math.ceil(this.height),
    this
}
fitsInside(e) {

    return this.width  <=  e.width  &&  this.height  <=  e.height
}
floor() {

    return this.width = Math.floor(this.width),
    this.height = Math.floor(this.height),
    this
}
round() {

    return this.width = Math.round(this.width),
    this.height = Math.round(this.height),
    this
}
scale(e, t) {

    const o = (0, i.isNumber)(t) ? t : e;
    return this.width  *=  e,
    this.height  *=  o,
    this
}
scaleToCover(e) {

    const t = this.aspectRatio()  <=  e.aspectRatio() ? e.width / this.width : e.height / this.height;
    return this.scale(t)
}
scaleToFit(e) {

    const t = this.aspectRatio() > e.aspectRatio() ? e.width / this.width : e.height / this.height;
    return this.scale(t)
}
}
t.Size = a;
class s {

    constructor(e, t) {

        this.x = (0, i.isDef)(e) ? e : 0,
        this.y = (0, i.isDef)(t) ? t : 0
    }
clone() {

    return new s(this.x, this.y)
}
equals(e) {

    return e instanceof s  &&  s.equals(this, e)
}
static equals(e, t) {

    return e  ==  t  ||  !(!e  ||  !t)  &&  e.x  ==  t.x  &&  e.y  ==  t.y
}
static distance(e, t) {

    const o = e.x - t.x,
    i = e.y - t.y;
    return Math.sqrt(o * o + i * i)
}
static magnitude(e) {

    return Math.sqrt(e.x * e.x + e.y * e.y)
}
static squaredDistance(e, t) {

    const o = e.x - t.x,
    i = e.y - t.y;
    return o * o + i * i
}
static difference(e, t) {

    return new s(e.x - t.x, e.y - t.y)
}
static sum(e, t) {

    return new s(e.x + t.x, e.y + t.y)
}
ceil() {

    return this.x = Math.ceil(this.x),
    this.y = Math.ceil(this.y),
    this
}
floor() {

    return this.x = Math.floor(this.x),
    this.y = Math.floor(this.y),
    this
}
round() {

    return this.x = Math.round(this.x),
    this.y = Math.round(this.y),
    this
}
translate(e, t) {

    return e instanceof s ? (this.x  +=  e.x, this.y  +=  e.y) : (this.x  +=  Number(e), (0, i.isNumber)(t)  &&  (this.y  +=  t)),
    this
}
scale(e, t) {

    const o = (0, i.isNumber)(t) ? t : e;
    return this.x  *=  e,
    this.y  *=  o,
    this
}
rotateRadians(e, t) {

    const o = t  ||  new s(0, 0),
    i = this.x,
    n = this.y,
    r = Math.cos(e),
    a = Math.sin(e);
    this.x = (i - o.x) * r - (n - o.y) * a + o.x,
    this.y = (i - o.x) * a + (n - o.y) * r + o.y
}
rotateDegrees(e, t) {

    this.rotateRadians((0, i.toRadians)(e), t)
}
}
t.Coordinate = s
}
