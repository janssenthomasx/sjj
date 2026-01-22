/**
 * Module: module_windowResizeHandler
 * Original ID: windowResizeHandler
 */

function(e) {

    var t = l,
    n = e.data.target;
    if ($.isWindow(n)) {

        var o = $(n).width(),
        a = $(n).height();
        t.w + t.l < o  ||  (t.w + t.l  >=  o  &&  t.w < o ? t.l = o - t.w : t.w  >=  o  &&  (t.l = 0, t.w = o, -1  !=  t.ratio  &&  (t.h = t.w / t.ratio))),
        t.h + t.t < a  ||  (t.h + t.t  >=  a  &&  t.h < a ? t.t = a - t.h : t.h  >=  a  &&  (t.t = 0, t.h = a, -1  !=  t.ratio  &&  (t.w = t.h * t.ratio)))
    }
t.updateUIByData()
}
