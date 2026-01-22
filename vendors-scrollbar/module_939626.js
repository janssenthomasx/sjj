/**
 * Module: module_939626
 * Original ID: 939626
 */

(e, t, n) => {

    "use strict";
    var r = n(833588),
    a = n(194586),
    i = n(436476);
    e.exports = function(e) {

        var t = i.get(e);
        t  &&  (t.event.unbindAll(), a.remove(t.scrollbarX), a.remove(t.scrollbarY), a.remove(t.scrollbarXRail), a.remove(t.scrollbarYRail), r.removePsClasses(e), i.remove(e))
    }
}
