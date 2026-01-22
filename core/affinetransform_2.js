/**
 * Module: AffineTransform
 * Original ID: 29826
 * Exports: AffineTransform
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AffineTransform = void 0;
const i = o(97842);
class n {

    constructor(e, t, o, i, n, r) {

        if (this.m00_ = 1, this.m11_ = 1, this.m10_ = 0, this.m01_ = 0, this.m02_ = 0, this.m12_ = 0, 6  ==  arguments.length) this.setTransform(e  ||  0, t  ||  0, o  ||  0, i  ||  0, n  ||  0, r  ||  0);
        else if (0  !=  arguments.length) throw new Error("Insufficient matrix parameters")
    }
isIdentity() {

    return 1  ==  this.m00_  &&  0  ==  this.m10_  &&  0  ==  this.m01_  &&  1  ==  this.m11_  &&  0  ==  this.m02_  &&  0  ==  this.m12_
}
clone() {

    return new n(this.m00_, this.m10_, this.m01_, this.m11_, this.m02_, this.m12_)
}
setTransform(e, t, o, n, r, a) {

    if (!((0, i.isNumber)(e)  &&  (0, i.isNumber)(t)  &&  (0, i.isNumber)(o)  &&  (0, i.isNumber)(n)  &&  (0, i.isNumber)(r)  &&  (0, i.isNumber)(a))) throw new Error("Invalid transform parameters");
    return this.m00_ = e,
    this.m10_ = t,
    this.m01_ = o,
    this.m11_ = n,
    this.m02_ = r,
    this.m12_ = a,
    this
}
copyFrom(e) {

    return this.m00_ = e.m00_,
    this.m10_ = e.m10_,
    this.m01_ = e.m01_,
    this.m11_ = e.m11_,
    this.m02_ = e.m02_,
    this.m12_ = e.m12_,
    this
}
scale(e, t) {

    return this.m00_  *=  e,
    this.m10_  *=  e,
    this.m01_  *=  t,
    this.m11_  *=  t,
    this
}
preScale(e, t) {

    return this.m00_  *=  e,
    this.m01_  *=  e,
    this.m02_  *=  e,
    this.m10_  *=  t,
    this.m11_  *=  t,
    this.m12_  *=  t,
    this
}
translate(e, t) {

    return this.m02_  +=  e * this.m00_ + t * this.m01_,
    this.m12_  +=  e * this.m10_ + t * this.m11_,
    this
}
preTranslate(e, t) {

    return this.m02_  +=  e,
    this.m12_  +=  t,
    this
}
rotate(e, t, o) {

    return this.concatenate(n.getRotateInstance(e, t, o))
}
preRotate(e, t, o) {

    return this.preConcatenate(n.getRotateInstance(e, t, o))
}
shear(e, t) {

    const o = this.m00_,
    i = this.m10_;
    return this.m00_  +=  t * this.m01_,
    this.m10_  +=  t * this.m11_,
    this.m01_  +=  e * o,
    this.m11_  +=  e * i,
    this
}
preShear(e, t) {

    const o = this.m00_,
    i = this.m01_,
    n = this.m02_;
    return this.m00_  +=  e * this.m10_,
    this.m01_  +=  e * this.m11_,
    this.m02_  +=  e * this.m12_,
    this.m10_  +=  t * o,
    this.m11_  +=  t * i,
    this.m12_  +=  t * n,
    this
}
toString() {

    return "matrix(" + [this.m00_,
        this.m10_,
        this.m01_,
        this.m11_,
        this.m02_,
        this.m12_].join(", ") + ")"
}
getScaleX() {

    return this.m00_
}
getScaleY() {

    return this.m11_
}
getTranslateX() {

    return this.m02_
}
getTranslateY() {

    return this.m12_
}
getShearX() {

    return this.m01_
}
getShearY() {

    return this.m10_
}
concatenate(e) {

    let t = this.m00_,
    o = this.m01_;
    return this.m00_ = e.m00_ * t + e.m10_ * o,
    this.m01_ = e.m01_ * t + e.m11_ * o,
    this.m02_  +=  e.m02_ * t + e.m12_ * o,
    t = this.m10_,
    o = this.m11_,
    this.m10_ = e.m00_ * t + e.m10_ * o,
    this.m11_ = e.m01_ * t + e.m11_ * o,
    this.m12_  +=  e.m02_ * t + e.m12_ * o,
    this
}
preConcatenate(e) {

    let t = this.m00_,
    o = this.m10_;
    return this.m00_ = e.m00_ * t + e.m01_ * o,
    this.m10_ = e.m10_ * t + e.m11_ * o,
    t = this.m01_,
    o = this.m11_,
    this.m01_ = e.m00_ * t + e.m01_ * o,
    this.m11_ = e.m10_ * t + e.m11_ * o,
    t = this.m02_,
    o = this.m12_,
    this.m02_ = e.m00_ * t + e.m01_ * o + e.m02_,
    this.m12_ = e.m10_ * t + e.m11_ * o + e.m12_,
    this
}
transform(e, t, o, i, n) {

    let r = t,
    a = i;
    const s = t + 2 * n;
    for (; r < s;) {

        const t = e[r++],
        i = e[r++];
        o[a++] = t * this.m00_ + i * this.m01_ + this.m02_,
        o[a++] = t * this.m10_ + i * this.m11_ + this.m12_
    }
}
getDeterminant() {

    return this.m00_ * this.m11_ - this.m01_ * this.m10_
}
isInvertible() {

    const e = this.getDeterminant();
    return isFinite(e)  &&  isFinite(this.m02_)  &&  isFinite(this.m12_)  &&  0  !=  e
}
createInverse() {

    const e = this.getDeterminant();
    return new n(this.m11_ / e, -this.m10_ / e, -this.m01_ / e, this.m00_ / e, (this.m01_ * this.m12_ - this.m11_ * this.m02_) / e, (this.m10_ * this.m02_ - this.m00_ * this.m12_) / e)
}
static getScaleInstance(e, t) {

    return (new n).setToScale(e, t)
}
static getTranslateInstance(e, t) {

    return (new n).setToTranslation(e, t)
}
static getShearInstance(e, t) {

    return (new n).setToShear(e, t)
}
static getRotateInstance(e, t, o) {

    return (new n).setToRotation(e, t, o)
}
setToScale(e, t) {

    return this.setTransform(e, 0, 0, t, 0, 0)
}
setToTranslation(e, t) {

    return this.setTransform(1, 0, 0, 1, e, t)
}
setToShear(e, t) {

    return this.setTransform(1, t, e, 1, 0, 0)
}
setToRotation(e, t, o) {

    const i = Math.cos(e),
    n = Math.sin(e);
    return this.setTransform(i, n, -n, i, t - t * i + o * n, o - t * n - o * i)
}
equals(e) {

    return this  ==  e  ||  !!e  &&  this.m00_  ==  e.m00_  &&  this.m01_  ==  e.m01_  &&  this.m02_  ==  e.m02_  &&  this.m10_  ==  e.m10_  &&  this.m11_  ==  e.m11_  &&  this.m12_  ==  e.m12_
}
}
t.AffineTransform = n
}
