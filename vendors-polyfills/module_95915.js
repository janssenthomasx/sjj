/**
 * Module: module_95915
 * Original ID: 95915
 */

(e, n) => {

    "use strict";
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var t = function() {

    return {

        height: 0,
        opacity: 0
    }
},
r = function(e) {

    return {

        height: e.scrollHeight,
        opacity: 1
    }
},
a = function(e, n) {

    return "height"   == =  n.propertyName
},
o = {

    motionName: "ant-motion-collapse",
    onAppearStart: t,
    onEnterStart: t,
    onAppearActive: r,
    onEnterActive: r,
    onLeaveStart: function(e) {

        return {

            height: e.offsetHeight
        }
},
onLeaveActive: t,
onAppearEnd: a,
onEnterEnd: a,
onLeaveEnd: a,
motionDeadline: 500
};
n.default = o
}
