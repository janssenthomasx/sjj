/**
 * Module: module_977546
 * Original ID: 977546
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = function(e) {

        return Uint8Array.of((15 & e[6]) << 4 | e[7] >> 4 & 15, (15 & e[7]) << 4 | (240 & e[4]) >> 4, (15 & e[4]) << 4 | (240 & e[5]) >> 4, (15 & e[5]) << 4 | (240 & e[0]) >> 4, (15 & e[0]) << 4 | (240 & e[1]) >> 4, (15 & e[1]) << 4 | (240 & e[2]) >> 4, 96 | 15 & e[2], e[3], e[8], e[9], e[10], e[11], e[12], e[13], e[14], e[15])
    }("string"  ==  typeof e ? (0, i.default)(e) : e);
return "string"  ==  typeof e ? (0, o.unsafeStringify)(t) : t
};
var r,
i = (r = n(567507))  &&  r.__esModule ? r : {

    default: r
},
o = n(549629)
}
