/**
 * Module: module_run
 * Original ID: run
 */

function(t) {

    var r,
    e = rr.propHooks[this.prop];
    return this.options.duration ? this.pos = r = b.easing[this.easing](t, this.options.duration * t, 0, 1, this.options.duration) : this.pos = r = t,
    this.now = (this.end - this.start) * r + this.start,
    this.options.step  &&  this.options.step.call(this.elem, this.now, this),
    e  &&  e.set ? e.set(this) : rr.propHooks._default.set(this),
    this
}
