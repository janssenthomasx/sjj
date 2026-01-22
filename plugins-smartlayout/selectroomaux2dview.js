/**
 * Module: SelectRoomAux2DView
 * Original ID: 968671
 * Exports: SelectRoomAux2DView
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SelectRoomAux2DView = void 0;
var o = n(304883);
n(413571);
t.SelectRoomAux2DView = function(e) {

    var t = (0, o.useRef)();
    (0, o.useEffect)((function() {

        e.handler.setSelectRoomAux2DContainer(t.current);
        var o = new ResizeObserver((function(e) {

            n()
        }));
    return o.observe(t.current),
    function() {

        o.disconnect(), e.handler.destroySelectRoomAux2DView()
    }
}), []);
var n = function() {

    t.current  &&  e.handler.resizeSelectRoomAux2DView()
};
return React.createElement(React.Fragment, null, React.createElement("div", {

    ref: t,
    className: "selectroom-aux2d"
}))
}
}
