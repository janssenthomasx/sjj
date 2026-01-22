/**
 * Module: module_519203
 * Original ID: 519203
 */

(A, t, e) => {

    ! function() {

        var A = function(A, t, e) {

            A[t]  ||  (Object.defineProperty  &&  Object.defineProperty(A, t, {

                value: e,
                configurable: !0,
                enumerable: !1,
                writable: !0
            }), A[t]  ||  (A[t] = e))
    };
"undefined"  ==  typeof window ? (void 0   == =  e.g  &&  (this.global = this), e.g.window = e.g) : window.global = window,
window.self = window,
void 0   == =  window.console  &&  (window.console = {

    log: function() {
    }
}),
A(console, "error", console.log),
A(console, "warn", console.log),
A(console, "info", console.log),
A(console, "dir", console.log),
A(console, "table", console.log),
A(console, "assert", (function(A, t) {

    A  ||  console.error(t)
})),
void 0   == =  window.alert  &&  (window.alert = console.log),
A(Array.prototype, "xRemove", (function(A) {

    var t = this.indexOf(A);
    if (-1  ! ==   t) return this.splice(t, 1)[0]
})),
A(Array.prototype, "xInsert", (function(A, t) {

    var e = Array.prototype.slice.call(arguments, 1);
    return e.splice(0, 0, A, 0), Array.prototype.splice.apply(this, e), this.length
})),
A(Array.prototype, "xPushCollection", (function(A) {

    return Array.prototype.push.apply(this, A)
})),
A(Array.prototype, "xInsertCollection", (function(A, t) {

    var e = t.slice(0);
    return e.splice(0, 0, A, 0), Array.prototype.splice.apply(this, e), this.length
})),
window.Element  &&  A(Element.prototype, "remove", (function() {

    this.parentElement.removeChild(this)
})),
window.Event  &&  (A(Event.prototype, "preventDefault", (function() {

    this.returnValue = !1
})), A(Event.prototype, "stopPropagation", (function() {

this.cancelBubble = !0
}))),
A(window, "performance", {
}),
A(window.performance, "now", Date.now),
A(window, "requestAnimationFrame", window.webkitRequestAnimationFrame  ||  window.mozRequestAnimationFrame  ||  window.oRequestAnimationFrame  ||  window.msRequestAnimationFrame  ||  function(A, t) {

    setTimeout(A, 100)
})
}()
}
