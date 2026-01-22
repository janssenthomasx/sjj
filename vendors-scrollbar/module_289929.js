/**
 * Module: module_289929
 * Original ID: 289929
 */

(e, t, n) => {

    "use strict";
    var r = n(436476),
    a = function(e) {

        var t = document.createEvent("Event");
        return t.initEvent(e, !0, !0),
        t
    };
e.exports = function(e, t, n) {

    if (void 0   == =  e) throw "You must provide an element to the update-scroll function";
    if (void 0   == =  t) throw "You must provide an axis to the update-scroll function";
    if (void 0   == =  n) throw "You must provide a value to the update-scroll function";
    "top"   == =  t  &&  n  <=  0  &&  (e.scrollTop = n = 0, e.dispatchEvent(a("ps-y-reach-start"))),
    "left"   == =  t  &&  n  <=  0  &&  (e.scrollLeft = n = 0, e.dispatchEvent(a("ps-x-reach-start")));
    var i = r.get(e);
    "top"   == =  t  &&  n  >=  i.contentHeight - i.containerHeight  &&  ((n = i.contentHeight - i.containerHeight) - e.scrollTop  <=  2 ? n = e.scrollTop : e.scrollTop = n, e.dispatchEvent(a("ps-y-reach-end"))),
    "left"   == =  t  &&  n  >=  i.contentWidth - i.containerWidth  &&  ((n = i.contentWidth - i.containerWidth) - e.scrollLeft  <=  2 ? n = e.scrollLeft : e.scrollLeft = n, e.dispatchEvent(a("ps-x-reach-end"))),
    void 0   == =  i.lastTop  &&  (i.lastTop = e.scrollTop),
    void 0   == =  i.lastLeft  &&  (i.lastLeft = e.scrollLeft),
    "top"   == =  t  &&  n < i.lastTop  &&  e.dispatchEvent(a("ps-scroll-up")),
    "top"   == =  t  &&  n > i.lastTop  &&  e.dispatchEvent(a("ps-scroll-down")),
    "left"   == =  t  &&  n < i.lastLeft  &&  e.dispatchEvent(a("ps-scroll-left")),
    "left"   == =  t  &&  n > i.lastLeft  &&  e.dispatchEvent(a("ps-scroll-right")),
    "top"   == =  t  &&  n  ! ==   i.lastTop  &&  (e.scrollTop = i.lastTop = n, e.dispatchEvent(a("ps-scroll-y"))),
    "left"   == =  t  &&  n  ! ==   i.lastLeft  &&  (e.scrollLeft = i.lastLeft = n, e.dispatchEvent(a("ps-scroll-x")))
}
}
