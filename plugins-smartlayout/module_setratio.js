/**
 * Module: module_setRatio
 * Original ID: setRatio
 */

function(e) {

    var t;
    - 1  ==  e ? (this.ratio = e, t = $(window).width() / $(window).height()) : 1.5  ==  e ? this.ratio = t = $(window).width() / $(window).height() : (this.ratio = e, t = this.ratio);
    var n = this.getCroppingWindow(t);
    this.w = n[0],
    this.h = n[1],
    this.l = n[2],
    this.t = n[3],
    this.updateUIByData()
}
